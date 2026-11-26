# backend/reparar_estados_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/reparar_estados_v2.py)

102 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 3 | ` import ast ` | Importa ` ast `. |
| 4 | ` import re ` | Importa ` re `. |
| 6 | ` # ========================================== ` | Comentario o separador visual del código. |
| 7 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 8 | ` # REPARAR REFERENCIAS A ESTADOS INEXISTENTES ` | Comentario que describe ` REPARAR REFERENCIAS A ESTADOS INEXISTENTES `. |
| 9 | ` # ========================================== ` | Comentario o separador visual del código. |
| 11 | ` ARCHIVOS = [ ` | Asigna ` [Path('ganado/mortalidad_graphql_v2.py'), Path('ganado/tratamientos_graphql_v2.py'), Path('ganado/conversion_graphql_v2.py'), Path('ga… ` a ` ARCHIVOS `. |
| 12 | ` Path("ganado/mortalidad_graphql_v2.py"), ` | Invoca ` Path ` con los argumentos indicados. |
| 13 | ` Path("ganado/tratamientos_graphql_v2.py"), ` | Invoca ` Path ` con los argumentos indicados. |
| 14 | ` Path("ganado/conversion_graphql_v2.py"), ` | Invoca ` Path ` con los argumentos indicados. |
| 15 | ` Path("ganado/reportes_graphql_v2.py"), ` | Invoca ` Path ` con los argumentos indicados. |
| 16 | ` Path("comercial/cobros_lote_graphql_v2.py"), ` | Invoca ` Path ` con los argumentos indicados. |
| 17 | ` Path("comercial/ventas_lote_graphql_v2.py"), ` | Invoca ` Path ` con los argumentos indicados. |
| 18 | ` Path("finanzas/balance_lote_graphql_v2.py"), ` | Invoca ` Path ` con los argumentos indicados. |
| 19 | ` ] ` | Delimita la estructura de la instrucción de la línea 11. |
| 21 | ` ESTADOS_VALIDOS = { ` | Asigna ` {'Ganado': {'DISPONIBLE', 'RESERVADO', 'VENDIDO'}, 'Venta': {'PENDIENTE', 'CONFIRMADA', 'CANCELADA'}} ` a ` ESTADOS_VALIDOS `. |
| 22 | ` "Ganado": { ` | Especifica el valor o tipo de ` Ganado ` mediante ` { `. |
| 23 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 24 | ` "RESERVADO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 25 | ` "VENDIDO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 26 | ` }, ` | Delimita la estructura de la instrucción de la línea 21. |
| 27 | ` "Venta": { ` | Especifica el valor o tipo de ` Venta ` mediante ` { `. |
| 28 | ` "PENDIENTE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 29 | ` "CONFIRMADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 30 | ` "CANCELADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 31 | ` }, ` | Delimita la estructura de la instrucción de la línea 21. |
| 32 | ` } ` | Delimita la estructura de la instrucción de la línea 21. |
| 34 | ` PATRON = re.compile( ` | Asigna el resultado de ` re.compile ` a ` PATRON `. |
| 35 | ` r"\b(Ganado\|Venta)\.Estado\.([A-Za-z_][A-Za-z_0-9]*)\b" ` | Invoca ` b ` con los argumentos indicados. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 38 | ` cambios = [] ` | Asigna ` [] ` a ` cambios `. |
| 39 | ` desconocidos = [] ` | Asigna ` [] ` a ` desconocidos `. |
| 41 | ` print("=" * 55) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 42 | ` print("BOVIMEC-V2 - REPARACION DE ESTADOS") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 43 | ` print("=" * 55) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 45 | ` for archivo in ARCHIVOS: ` | Recorre ` ARCHIVOS ` y asigna cada elemento a ` archivo `. |
| 47 | ` if not archivo.is_file(): ` | Ejecuta esta rama si se cumple ` not archivo.is_file() `. |
| 48 | ` print("OMITIDO:", archivo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 49 | ` continue ` | Salta a la siguiente iteración. |
| 51 | ` original = archivo.read_text( ` | Asigna el resultado de ` archivo.read_text ` a ` original `. |
| 52 | ` encoding="utf-8-sig" ` | Asigna o pasa ` "utf-8-sig" ` al nombre ` encoding `. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 55 | ` coincidencias = list( ` | Asigna el resultado de ` list ` a ` coincidencias `. |
| 56 | ` PATRON.finditer(original) ` | Invoca ` PATRON.finditer ` con los argumentos indicados. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 55. |
| 59 | ` if not coincidencias: ` | Ejecuta esta rama si se cumple ` not coincidencias `. |
| 60 | ` print("SIN CAMBIOS:", archivo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 61 | ` continue ` | Salta a la siguiente iteración. |
| 63 | ` def reemplazar(coincidencia): ` | Define la función ` reemplazar ` con los parámetros ` coincidencia `. |
| 64 | ` modelo = coincidencia.group(1) ` | Asigna ` coincidencia.group(1) ` a ` modelo `. |
| 65 | ` estado = coincidencia.group(2) ` | Asigna ` coincidencia.group(2) ` a ` estado `. |
| 67 | ` if estado not in ESTADOS_VALIDOS[modelo]: ` | Ejecuta esta rama si se cumple ` estado not in ESTADOS_VALIDOS[modelo] `. |
| 68 | ` desconocidos.append( ` | Añade el elemento indicado al final de la colección. |
| 69 | ` f"{archivo}: {modelo}.Estado.{estado}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 71 | ` return coincidencia.group(0) ` | Devuelve ` coincidencia.group(0) ` al llamador. |
| 73 | ` return f'"{estado}"' ` | Devuelve ` f'"{estado}"' ` al llamador. |
| 75 | ` corregido = PATRON.sub( ` | Asigna el resultado de ` PATRON.sub ` a ` corregido `. |
| 76 | ` reemplazar, ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 77 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 80 | ` # Comprobar sintaxis antes de guardar. ` | Comentario que describe ` Comprobar sintaxis antes de guardar. `. |
| 81 | ` ast.parse(corregido) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 83 | ` if corregido != original: ` | Ejecuta esta rama si se cumple ` corregido != original `. |
| 84 | ` cambios.append( ` | Añade el elemento indicado al final de la colección. |
| 85 | ` (archivo, original, corregido) ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 88 | ` # No modificar ningún archivo cuando ` | Comentario que describe ` No modificar ningún archivo cuando `. |
| 89 | ` # hay estados desconocidos que requieren revisión. ` | Comentario que describe ` hay estados desconocidos que requieren revisión. `. |
| 91 | ` if desconocidos: ` | Ejecuta esta rama si se cumple ` desconocidos `. |
| 93 | ` print("\nESTADOS NO RECONOCIDOS:") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 95 | ` for elemento in desconocidos: ` | Recorre ` desconocidos ` y asigna cada elemento a ` elemento `. |
| 96 | ` print(" -", elemento) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 98 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 99 | ` "\nNo se realizaron cambios. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` "Revisa los estados indicados." ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 98. |
| 103 | ` # Guardar respaldos y aplicar los cambios. ` | Comentario que describe ` Guardar respaldos y aplicar los cambios. `. |
| 105 | ` for archivo, original, corregido in cambios: ` | Recorre ` cambios ` y asigna cada elemento a ` (archivo, original, corregido) `. |
| 107 | ` respaldo = archivo.with_name( ` | Asigna el resultado de ` archivo.with_name ` a ` respaldo `. |
| 108 | ` archivo.name + ".bak_estados_v2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 107. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 111 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 112 | ` respaldo.write_text( ` | Invoca ` respaldo.write_text ` con los argumentos indicados. |
| 113 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 114 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 112. |
| 117 | ` archivo.write_text( ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 118 | ` corregido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 119 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 122 | ` print("\nCORREGIDO:", archivo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 124 | ` for coincidencia in PATRON.finditer(original): ` | Recorre ` PATRON.finditer(original) ` y asigna cada elemento a ` coincidencia `. |
| 125 | ` modelo = coincidencia.group(1) ` | Asigna ` coincidencia.group(1) ` a ` modelo `. |
| 126 | ` estado = coincidencia.group(2) ` | Asigna ` coincidencia.group(2) ` a ` estado `. |
| 128 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 129 | ` f' {modelo}.Estado.{estado}' ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 130 | ` f' -> "{estado}"' ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 131 | ` ) ` | Delimita la estructura de la instrucción de la línea 128. |
| 133 | ` print("\nARCHIVOS MODIFICADOS:", len(cambios)) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 134 | ` print("REPARACION FINALIZADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
