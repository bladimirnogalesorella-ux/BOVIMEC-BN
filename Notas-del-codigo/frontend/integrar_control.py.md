# frontend/integrar_control.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../frontend/integrar_control.py)

98 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 4 | ` # ============================================ ` | Comentario o separador visual del código. |
| 5 | ` # BOVIMEC V2 - INTEGRAR REPORTE DE ALIMENTACIÓN ` | Comentario que describe ` BOVIMEC V2 - INTEGRAR REPORTE DE ALIMENTACIÓN `. |
| 6 | ` # ============================================ ` | Comentario o separador visual del código. |
| 8 | ` archivo = Path("src/App.tsx") ` | Asigna ` Path('src/App.tsx') ` a ` archivo `. |
| 10 | ` reporte = Path( ` | Asigna el resultado de ` Path ` a ` reporte `. |
| 11 | ` "src/components/alimentacion/ReporteAlimentacionLote.tsx" ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 12 | ` ) ` | Delimita la estructura de la instrucción de la línea 10. |
| 14 | ` if not archivo.exists(): ` | Ejecuta esta rama si se cumple ` not archivo.exists() `. |
| 15 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 16 | ` "ERROR: No se encontró src/App.tsx" ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró src/App.tsx" `. |
| 17 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 19 | ` if not reporte.exists(): ` | Ejecuta esta rama si se cumple ` not reporte.exists() `. |
| 20 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 21 | ` "ERROR: Falta ReporteAlimentacionLote.tsx. " ` | Especifica el valor o tipo de ` ERROR ` mediante ` Falta ReporteAlimentacionLote.tsx. " `. |
| 22 | ` "Primero guarda el código del componente " ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 23 | ` "en src/components/alimentacion/" ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 24 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 26 | ` contenido = archivo.read_text(encoding="utf-8-sig") ` | Asigna ` archivo.read_text(encoding='utf-8-sig') ` a ` contenido `. |
| 28 | ` importacion = ( ` | Asigna ` 'import ReporteAlimentacionLote from "./components/alimentacion/ReporteAlimentacionLote";' ` a ` importacion `. |
| 29 | ` 'import ReporteAlimentacionLote from ' ` | Aporta un valor o parte de la instrucción iniciada en la línea 28. |
| 30 | ` '"./components/alimentacion/ReporteAlimentacionLote";' ` | Aporta un valor o parte de la instrucción iniciada en la línea 28. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 33 | ` if importacion not in contenido: ` | Ejecuta esta rama si se cumple ` importacion not in contenido `. |
| 34 | ` contenido = importacion + "\n" + contenido ` | Asigna ` importacion + '\n' + contenido ` a ` contenido `. |
| 36 | ` inicio = '{subControl === "pesos" ? (' ` | Asigna ` '{subControl === "pesos" ? (' ` a ` inicio `. |
| 37 | ` final = ' {/* GESTIÓN */}' ` | Asigna ` ' {/* GESTIÓN */}' ` a ` final `. |
| 39 | ` if contenido.count(inicio) != 1: ` | Ejecuta esta rama si se cumple ` contenido.count(inicio) != 1 `. |
| 40 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 41 | ` "ERROR: No se encontró un único bloque de Control." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró un único bloque de Control." `. |
| 42 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 44 | ` if contenido.count(final) != 1: ` | Ejecuta esta rama si se cumple ` contenido.count(final) != 1 `. |
| 45 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 46 | ` "ERROR: No se encontró el inicio de Gestión." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró el inicio de Gestión." `. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 49 | ` if ( ` | Ejecuta esta rama si se cumple ` '<ReporteAlimentacionLote loteId={String(lote.id)} />' in contenido `. |
| 50 | ` '<ReporteAlimentacionLote loteId={String(lote.id)} />' ` | Invoca ` String ` con los argumentos indicados. |
| 51 | ` in contenido ` | Aporta un valor o parte de la instrucción iniciada en la línea 49. |
| 52 | ` ): ` | Delimita la estructura de la instrucción de la línea 49. |
| 53 | ` print("El reporte ya está integrado.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 54 | ` raise SystemExit(0) ` | Lanza la excepción ` SystemExit(0) `. |
| 56 | ` # Conserva ControlPesosV2 y ControlAlimentacionV2 ` | Comentario que describe ` Conserva ControlPesosV2 y ControlAlimentacionV2 `. |
| 57 | ` # y elimina el bloque duplicado que estaba al final. ` | Comentario que describe ` y elimina el bloque duplicado que estaba al final. `. |
| 59 | ` nuevo_control = '''{subControl === "pesos" ? ( ` | Asigna un texto de varias líneas a ` nuevo_control `. |
| 60 | ` <ControlPesosV2 loteId={Number(lote.id)} /> ` | Renderiza el componente ` ControlPesosV2 `. |
| 61 | ` ) : subControl === "alimentacion" ? ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 62 | ` <> ` | Delimita la estructura de la instrucción de la línea 59. |
| 63 | ` <ControlAlimentacionV2 ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 64 | ` loteId={Number(lote.id)} ` | Asigna o pasa ` {Number(lote.id)} ` al nombre ` loteId `. |
| 65 | ` /> ` | Delimita la estructura de la instrucción de la línea 59. |
| 67 | ` <div className="px-5 pb-6"> ` | Agrupa elementos en un contenedor. |
| 68 | ` <ReporteAlimentacionLote ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 69 | ` loteId={String(lote.id)} ` | Asigna o pasa ` {String(lote.id)} ` al nombre ` loteId `. |
| 70 | ` /> ` | Delimita la estructura de la instrucción de la línea 59. |
| 71 | ` </div> ` | Cierra el elemento ` div `. |
| 72 | ` </> ` | Delimita la estructura de la instrucción de la línea 59. |
| 73 | ` ) : ( ` | Delimita la estructura de la instrucción de la línea 59. |
| 74 | ` <div className="p-5"> ` | Agrupa elementos en un contenedor. |
| 75 | ` <Vacio ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 76 | ` icono={Package} ` | Asigna o pasa ` {Package} ` al nombre ` icono `. |
| 77 | `` texto={`Registros de ${subControl} pendientes de integrar`} `` | Asigna o pasa `` {`Registros de ${subControl} pendientes de integrar`} `` al nombre ` texto `. |
| 78 | ` /> ` | Delimita la estructura de la instrucción de la línea 59. |
| 79 | ` </div> ` | Cierra el elemento ` div `. |
| 80 | ` )} ` | Delimita la estructura de la instrucción de la línea 59. |
| 81 | ` </> ` | Delimita la estructura de la instrucción de la línea 59. |
| 82 | ` )} ` | Delimita la estructura de la instrucción de la línea 59. |
| 84 | ` ''' ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 86 | ` antes, resto = contenido.split(inicio, 1) ` | Asigna ` contenido.split(inicio, 1) ` a ` (antes, resto) `. |
| 87 | ` _, despues = resto.split(final, 1) ` | Asigna ` resto.split(final, 1) ` a ` (_, despues) `. |
| 89 | ` contenido_nuevo = ( ` | Asigna ` antes + nuevo_control + final + despues ` a ` contenido_nuevo `. |
| 90 | ` antes + ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 91 | ` nuevo_control + ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 92 | ` final + ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 93 | ` despues ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 94 | ` ) ` | Delimita la estructura de la instrucción de la línea 89. |
| 96 | ` # ============================================ ` | Comentario o separador visual del código. |
| 97 | ` # CREAR RESPALDO ` | Comentario que describe ` CREAR RESPALDO `. |
| 98 | ` # ============================================ ` | Comentario o separador visual del código. |
| 100 | ` respaldo = archivo.with_name("App.tsx.bak_control") ` | Asigna ` archivo.with_name('App.tsx.bak_control') ` a ` respaldo `. |
| 102 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 103 | ` respaldo.write_bytes(archivo.read_bytes()) ` | Invoca ` respaldo.write_bytes ` con los argumentos indicados. |
| 105 | ` # ============================================ ` | Comentario o separador visual del código. |
| 106 | ` # GUARDAR INTEGRACIÓN ` | Comentario que describe ` GUARDAR INTEGRACIÓN `. |
| 107 | ` # ============================================ ` | Comentario o separador visual del código. |
| 109 | ` archivo.write_text( ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 110 | ` contenido_nuevo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 111 | ` encoding="utf-8" ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 112 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 114 | ` print("=" * 50) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 115 | ` print("BOVIMEC V2") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 116 | ` print("Integración realizada correctamente.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 117 | ` print("Pesos: conservado") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 118 | ` print("Alimentación: conservada") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 119 | ` print("Reporte por lote: integrado") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 120 | ` print("Bloque duplicado: corregido") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 121 | ` print("Ventas, Gastos, Ingresos y Gestión: conservados") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 122 | ` print("Respaldo:", respaldo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 123 | ` print("=" * 50) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
