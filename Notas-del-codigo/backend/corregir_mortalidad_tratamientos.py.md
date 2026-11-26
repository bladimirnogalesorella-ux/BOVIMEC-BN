# backend/corregir_mortalidad_tratamientos.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/corregir_mortalidad_tratamientos.py)

112 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 3 | ` import re ` | Importa ` re `. |
| 5 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 8 | ` # ============================================ ` | Comentario o separador visual del código. |
| 9 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 10 | ` # CORREGIR MORTALIDAD Y TRATAMIENTOS ` | Comentario que describe ` CORREGIR MORTALIDAD Y TRATAMIENTOS `. |
| 11 | ` # ============================================ ` | Comentario o separador visual del código. |
| 13 | ` ARCHIVOS = [ ` | Asigna ` [Path('ganado/mortalidad_graphql_v2.py'), Path('ganado/tratamientos_graphql_v2.py')] ` a ` ARCHIVOS `. |
| 14 | ` Path("ganado/mortalidad_graphql_v2.py"), ` | Invoca ` Path ` con los argumentos indicados. |
| 15 | ` Path("ganado/tratamientos_graphql_v2.py"), ` | Invoca ` Path ` con los argumentos indicados. |
| 16 | ` ] ` | Delimita la estructura de la instrucción de la línea 13. |
| 18 | ` PATRON = re.compile( ` | Asigna el resultado de ` re.compile ` a ` PATRON `. |
| 19 | ` r"\bGanado\.Estado\.([A-Z][A-Z0-9_]*)\b" ` | Invoca ` . ` con los argumentos indicados. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 22 | ` # Leer los estados directamente del modelo. ` | Comentario que describe ` Leer los estados directamente del modelo. `. |
| 23 | ` estados_validos = { ` | Asigna ` {valor for valor, descripcion in Ganado._meta.get_field('estado').choices} ` a ` estados_validos `. |
| 24 | ` valor ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` for valor, descripcion in ( ` | Recorre los elementos según ` valor, descripcion in ( `. |
| 26 | ` Ganado._meta.get_field("estado").choices ` | Invoca ` Ganado._meta.get_field ` con los argumentos indicados. |
| 27 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 28 | ` } ` | Delimita la estructura de la instrucción de la línea 23. |
| 30 | ` print("=" * 55) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 31 | ` print("BOVIMEC-V2 - REPARAR ESTADOS DEL GANADO") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 32 | ` print("=" * 55) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 34 | ` print("Estados válidos:", estados_validos) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 36 | ` cambios = [] ` | Asigna ` [] ` a ` cambios `. |
| 37 | ` errores = [] ` | Asigna ` [] ` a ` errores `. |
| 39 | ` for archivo in ARCHIVOS: ` | Recorre ` ARCHIVOS ` y asigna cada elemento a ` archivo `. |
| 41 | ` if not archivo.exists(): ` | Ejecuta esta rama si se cumple ` not archivo.exists() `. |
| 42 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 43 | ` f"No existe: {archivo}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 44 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 45 | ` continue ` | Salta a la siguiente iteración. |
| 47 | ` original = archivo.read_text( ` | Asigna el resultado de ` archivo.read_text ` a ` original `. |
| 48 | ` encoding="utf-8-sig" ` | Asigna o pasa ` "utf-8-sig" ` al nombre ` encoding `. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 51 | ` coincidencias = list( ` | Asigna el resultado de ` list ` a ` coincidencias `. |
| 52 | ` PATRON.finditer(original) ` | Invoca ` PATRON.finditer ` con los argumentos indicados. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 55 | ` print("\nARCHIVO:", archivo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 56 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 57 | ` "Referencias encontradas:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 58 | ` len(coincidencias), ` | Invoca ` len ` con los argumentos indicados. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 61 | ` for coincidencia in coincidencias: ` | Recorre ` coincidencias ` y asigna cada elemento a ` coincidencia `. |
| 62 | ` estado = coincidencia.group(1) ` | Asigna ` coincidencia.group(1) ` a ` estado `. |
| 64 | ` if estado not in estados_validos: ` | Ejecuta esta rama si se cumple ` estado not in estados_validos `. |
| 65 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 66 | ` f"{archivo}: estado desconocido {estado}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 65. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 65. |
| 69 | ` def reemplazar(coincidencia): ` | Define la función ` reemplazar ` con los parámetros ` coincidencia `. |
| 70 | ` estado = coincidencia.group(1) ` | Asigna ` coincidencia.group(1) ` a ` estado `. |
| 71 | ` return f'"{estado}"' ` | Devuelve ` f'"{estado}"' ` al llamador. |
| 73 | ` corregido = PATRON.sub( ` | Asigna el resultado de ` PATRON.sub ` a ` corregido `. |
| 74 | ` reemplazar, ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 75 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 76 | ` ) ` | Delimita la estructura de la instrucción de la línea 73. |
| 78 | ` # No guardar código con errores de sintaxis. ` | Comentario que describe ` No guardar código con errores de sintaxis. `. |
| 79 | ` compile( ` | Invoca ` compile ` con los argumentos indicados. |
| 80 | ` corregido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 81 | ` str(archivo), ` | Invoca ` str ` con los argumentos indicados. |
| 82 | ` "exec", ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 83 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 85 | ` if corregido != original: ` | Ejecuta esta rama si se cumple ` corregido != original `. |
| 86 | ` cambios.append( ` | Añade el elemento indicado al final de la colección. |
| 87 | ` (archivo, original, corregido) ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 90 | ` # Detenerse si aparecen estados no reconocidos. ` | Comentario que describe ` Detenerse si aparecen estados no reconocidos. `. |
| 91 | ` if errores: ` | Ejecuta esta rama si se cumple ` errores `. |
| 93 | ` print("\nERRORES DETECTADOS:") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 95 | ` for error in errores: ` | Recorre ` errores ` y asigna cada elemento a ` error `. |
| 96 | ` print(" -", error) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 98 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 99 | ` "No se modificaron archivos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` ) ` | Delimita la estructura de la instrucción de la línea 98. |
| 102 | ` # Crear respaldos antes de modificar. ` | Comentario que describe ` Crear respaldos antes de modificar. `. |
| 103 | ` for archivo, original, corregido in cambios: ` | Recorre ` cambios ` y asigna cada elemento a ` (archivo, original, corregido) `. |
| 105 | ` respaldo = archivo.with_name( ` | Asigna el resultado de ` archivo.with_name ` a ` respaldo `. |
| 106 | ` archivo.name + ".bak_corregido" ` | Aporta un valor o parte de la instrucción iniciada en la línea 105. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 105. |
| 109 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 110 | ` respaldo.write_text( ` | Invoca ` respaldo.write_text ` con los argumentos indicados. |
| 111 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 110. |
| 112 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 113 | ` ) ` | Delimita la estructura de la instrucción de la línea 110. |
| 115 | ` archivo.write_text( ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 116 | ` corregido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 117 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 120 | ` print("\nCORREGIDO:", archivo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 121 | ` print("RESPALDO:", respaldo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 123 | ` print("\n===================================") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 124 | ` print("ARCHIVOS MODIFICADOS:", len(cambios)) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 126 | ` for archivo in ARCHIVOS: ` | Recorre ` ARCHIVOS ` y asigna cada elemento a ` archivo `. |
| 128 | ` contenido = archivo.read_text( ` | Asigna el resultado de ` archivo.read_text ` a ` contenido `. |
| 129 | ` encoding="utf-8" ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 128. |
| 132 | ` restantes = [ ` | Asigna ` [(numero, linea.strip()) for numero, linea in enumerate(contenido.splitlines(), start=1) if 'Ganado.Estado' in linea] ` a ` restantes `. |
| 133 | ` (numero, linea.strip()) ` | Invoca ` linea.strip ` con los argumentos indicados. |
| 134 | ` for numero, linea in enumerate( ` | Recorre los elementos según ` numero, linea in enumerate( `. |
| 135 | ` contenido.splitlines(), ` | Invoca ` contenido.splitlines ` con los argumentos indicados. |
| 136 | ` start=1, ` | Asigna o pasa ` 1 ` al nombre ` start `. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 132. |
| 138 | ` if "Ganado.Estado" in linea ` | Decide si ejecuta la rama según ` "Ganado.Estado" in linea `. |
| 139 | ` ] ` | Delimita la estructura de la instrucción de la línea 132. |
| 141 | ` if restantes: ` | Ejecuta esta rama si se cumple ` restantes `. |
| 142 | ` print("\nREVISAR REFERENCIAS EN:", archivo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 144 | ` for numero, linea in restantes: ` | Recorre ` restantes ` y asigna cada elemento a ` (numero, linea) `. |
| 145 | ` print(numero, linea) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 146 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 147 | ` print("OK SIN REFERENCIAS:", archivo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 149 | ` print("\nREPARACION FINALIZADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
