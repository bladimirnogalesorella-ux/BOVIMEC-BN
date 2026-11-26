# frontend/reparar_ventas.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../frontend/reparar_ventas.py)

54 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 4 | ` ruta = Path("src/pages/ventas/VentasPage.tsx") ` | Asigna ` Path('src/pages/ventas/VentasPage.tsx') ` a ` ruta `. |
| 6 | ` if not ruta.exists(): ` | Ejecuta esta rama si se cumple ` not ruta.exists() `. |
| 7 | ` raise SystemExit("ERROR: No se encontró VentasPage.tsx") ` | Lanza la excepción ` SystemExit('ERROR: No se encontró VentasPage.tsx') `. |
| 9 | ` original = ruta.read_text(encoding="utf-8") ` | Asigna ` ruta.read_text(encoding='utf-8') ` a ` original `. |
| 11 | ` # Crear respaldo. ` | Comentario que describe ` Crear respaldo. `. |
| 12 | ` respaldo = ruta.with_name("VentasPage.respaldo.txt") ` | Asigna ` ruta.with_name('VentasPage.respaldo.txt') ` a ` respaldo `. |
| 14 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 15 | ` respaldo.write_text(original, encoding="utf-8") ` | Invoca ` respaldo.write_text ` con los argumentos indicados. |
| 17 | ` # Detectar el fragmento incorrecto. ` | Comentario que describe ` Detectar el fragmento incorrecto. `. |
| 18 | ` inicio = original.find( ` | Asigna el resultado de ` original.find ` a ` inicio `. |
| 19 | ` " {/* FORMULARIO DE VENTA DESDE RESERVA */}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 22 | ` if inicio == -1: ` | Ejecuta esta rama si se cumple ` inicio == -1 `. |
| 23 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 24 | ` "ERROR: No se encontró el formulario. " ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró el formulario. " `. |
| 25 | ` "No se modificó el archivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 26 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 28 | ` # Extraer el componente que quedó fuera del return. ` | Comentario que describe ` Extraer el componente que quedó fuera del return. `. |
| 29 | ` fragmento = original[inicio:original.rfind("}")].rstrip() ` | Asigna ` original[inicio:original.rfind('}')].rstrip() ` a ` fragmento `. |
| 31 | ` # Comprobar que tiene el cierre esperado. ` | Comentario que describe ` Comprobar que tiene el cierre esperado. `. |
| 32 | ` if not fragmento.endswith(")}"): ` | Ejecuta esta rama si se cumple ` not fragmento.endswith(')}') `. |
| 33 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 34 | ` "ERROR: El cierre del formulario es diferente. " ` | Especifica el valor o tipo de ` ERROR ` mediante ` El cierre del formulario es diferente. " `. |
| 35 | ` "No se modificó el archivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 33. |
| 38 | ` # Eliminar el fragmento mal ubicado. ` | Comentario que describe ` Eliminar el fragmento mal ubicado. `. |
| 39 | ` codigo = original[:inicio].rstrip() ` | Asigna ` original[:inicio].rstrip() ` a ` codigo `. |
| 41 | ` # Localizar el cierre del return. ` | Comentario que describe ` Localizar el cierre del return. `. |
| 42 | ` cierre = """ </div> ` | Asigna un texto de varias líneas a ` cierre `. |
| 43 | ` );""" ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 45 | ` if codigo.count(cierre) < 1: ` | Ejecuta esta rama si se cumple ` codigo.count(cierre) < 1 `. |
| 46 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 47 | ` "ERROR: No se encontró el cierre del return." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró el cierre del return." `. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 50 | ` # Insertar el formulario ANTES del cierre del return. ` | Comentario que describe ` Insertar el formulario ANTES del cierre del return. `. |
| 51 | ` posicion = codigo.rfind(cierre) ` | Asigna ` codigo.rfind(cierre) ` a ` posicion `. |
| 53 | ` codigo = ( ` | Asigna ` codigo[:posicion] + fragmento + '\n\n' + codigo[posicion:] ` a ` codigo `. |
| 54 | ` codigo[:posicion] ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 55 | ` + fragmento ` | Continúa la expresión con ` + fragmento `. |
| 56 | ` + "\n\n" ` | Continúa la expresión con ` + "\n\n" `. |
| 57 | ` + codigo[posicion:] ` | Continúa la expresión con ` + codigo[posicion:] `. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 53. |
| 60 | ` # Verificar que la función termine correctamente. ` | Comentario que describe ` Verificar que la función termine correctamente. `. |
| 61 | ` if not codigo.rstrip().endswith(");"): ` | Ejecuta esta rama si se cumple ` not codigo.rstrip().endswith(');') `. |
| 62 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 63 | ` "ERROR: Estructura inesperada. " ` | Especifica el valor o tipo de ` ERROR ` mediante ` Estructura inesperada. " `. |
| 64 | ` "No se modificó el archivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 67 | ` codigo += "\n}\n" ` | Actualiza ` codigo ` usando su valor anterior y un texto de varias líneas. |
| 69 | ` ruta.write_text(codigo, encoding="utf-8") ` | Invoca ` ruta.write_text ` con los argumentos indicados. |
| 71 | ` print("FORMULARIO CORREGIDO") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 72 | ` print("VentaReservadaModal ahora está dentro del return.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 73 | ` print("Respaldo creado:", respaldo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
