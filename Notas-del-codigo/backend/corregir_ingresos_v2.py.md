# backend/corregir_ingresos_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/corregir_ingresos_v2.py)

37 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 4 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 5 | ` # Corregir el estado de Venta en el módulo de cobros. ` | Comentario que describe ` Corregir el estado de Venta en el módulo de cobros. `. |
| 7 | ` archivo = Path("comercial/cobros_lote_graphql_v2.py") ` | Asigna ` Path('comercial/cobros_lote_graphql_v2.py') ` a ` archivo `. |
| 9 | ` if not archivo.is_file(): ` | Ejecuta esta rama si se cumple ` not archivo.is_file() `. |
| 10 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 11 | ` "ERROR: No existe cobros_lote_graphql_v2.py" ` | Especifica el valor o tipo de ` ERROR ` mediante ` No existe cobros_lote_graphql_v2.py" `. |
| 12 | ` ) ` | Delimita la estructura de la instrucción de la línea 10. |
| 14 | ` original = archivo.read_text(encoding="utf-8-sig") ` | Asigna ` archivo.read_text(encoding='utf-8-sig') ` a ` original `. |
| 16 | ` buscar = "Venta.Estado.CONFIRMADA" ` | Asigna ` 'Venta.Estado.CONFIRMADA' ` a ` buscar `. |
| 17 | ` reemplazar = '"CONFIRMADA"' ` | Asigna ` '"CONFIRMADA"' ` a ` reemplazar `. |
| 19 | ` cantidad = original.count(buscar) ` | Asigna ` original.count(buscar) ` a ` cantidad `. |
| 21 | ` print("Referencias incorrectas encontradas:", cantidad) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 23 | ` if cantidad > 0: ` | Ejecuta esta rama si se cumple ` cantidad > 0 `. |
| 24 | ` corregido = original.replace(buscar, reemplazar) ` | Asigna ` original.replace(buscar, reemplazar) ` a ` corregido `. |
| 26 | ` # Comprobar sintaxis antes de guardar. ` | Comentario que describe ` Comprobar sintaxis antes de guardar. `. |
| 27 | ` compile(corregido, str(archivo), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 29 | ` respaldo = archivo.with_name( ` | Asigna el resultado de ` archivo.with_name ` a ` respaldo `. |
| 30 | ` archivo.name + ".bak_estado" ` | Aporta un valor o parte de la instrucción iniciada en la línea 29. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 29. |
| 33 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 34 | ` respaldo.write_text( ` | Invoca ` respaldo.write_text ` con los argumentos indicados. |
| 35 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 39 | ` archivo.write_text( ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 40 | ` corregido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 41 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 42 | ` ) ` | Delimita la estructura de la instrucción de la línea 39. |
| 44 | ` print("OK: Referencias corregidas:", cantidad) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 45 | ` print("Respaldo:", respaldo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 46 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 47 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 48 | ` "No se encontraron referencias incorrectas " ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 49 | ` "en este archivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 50 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 52 | ` print("VERIFICACIÓN TERMINADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
