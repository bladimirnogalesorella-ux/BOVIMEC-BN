# backend/integrar_balance.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/integrar_balance.py)

106 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import ast ` | Importa ` ast `. |
| 3 | ` import re ` | Importa ` re `. |
| 4 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 6 | ` archivo = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` archivo `. |
| 8 | ` if not archivo.exists(): ` | Ejecuta esta rama si se cumple ` not archivo.exists() `. |
| 9 | ` raise SystemExit("ERROR: No existe schema.py") ` | Lanza la excepción ` SystemExit('ERROR: No existe schema.py') `. |
| 11 | ` original = archivo.read_text(encoding="utf-8-sig") ` | Asigna ` archivo.read_text(encoding='utf-8-sig') ` a ` original `. |
| 12 | ` contenido = original ` | Asigna ` original ` a ` contenido `. |
| 14 | ` modulo = "finanzas.balance_lote_graphql_v2" ` | Asigna ` 'finanzas.balance_lote_graphql_v2' ` a ` modulo `. |
| 15 | ` clase = "ConsultasBalanceLoteV2" ` | Asigna ` 'ConsultasBalanceLoteV2' ` a ` clase `. |
| 17 | ` arbol = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol `. |
| 19 | ` queries = [ ` | Asigna ` [nodo for nodo in arbol.body if isinstance(nodo, ast.ClassDef) and nodo.name == 'Query'] ` a ` queries `. |
| 20 | ` nodo for nodo in arbol.body ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 21 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 22 | ` and nodo.name == "Query" ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 23 | ` ] ` | Delimita la estructura de la instrucción de la línea 19. |
| 25 | ` if len(queries) != 1: ` | Ejecuta esta rama si se cumple ` len(queries) != 1 `. |
| 26 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 27 | ` "ERROR: No se encontró una única clase Query." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró una única clase Query." `. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 26. |
| 30 | ` # 1. Revisar si Query ya hereda del balance. ` | Comentario que describe ` 1. Revisar si Query ya hereda del balance. `. |
| 31 | ` query = queries[0] ` | Asigna ` queries[0] ` a ` query `. |
| 33 | ` heredado = any( ` | Asigna el resultado de ` any ` a ` heredado `. |
| 34 | ` isinstance(base, ast.Name) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 35 | ` and base.id == clase ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 36 | ` for base in query.bases ` | Recorre los elementos según ` base in query.bases `. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 33. |
| 39 | ` if not heredado: ` | Ejecuta esta rama si se cumple ` not heredado `. |
| 40 | ` patron = re.compile( ` | Asigna el resultado de ` re.compile ` a ` patron `. |
| 41 | ` r"(?m)^class[ \t]+Query[ \t]*\(" ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 42 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 44 | ` coincidencia = patron.search(contenido) ` | Asigna ` patron.search(contenido) ` a ` coincidencia `. |
| 46 | ` if coincidencia: ` | Ejecuta esta rama si se cumple ` coincidencia `. |
| 47 | ` posicion = coincidencia.end() ` | Asigna ` coincidencia.end() ` a ` posicion `. |
| 49 | ` contenido = ( ` | Asigna ` contenido[:posicion] + f'\n {clase},' + contenido[posicion:] ` a ` contenido `. |
| 50 | ` contenido[:posicion] ` | Aporta un valor o parte de la instrucción iniciada en la línea 49. |
| 51 | ` + f"\n {clase}," ` | Continúa la expresión con ` + f"\n {clase}," `. |
| 52 | ` + contenido[posicion:] ` | Continúa la expresión con ` + contenido[posicion:] `. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 49. |
| 54 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 55 | ` contenido, cambios = re.subn( ` | Asigna el resultado de ` re.subn ` a ` (contenido, cambios) `. |
| 56 | ` r"(?m)^class[ \t]+Query[ \t]*:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 57 | ` f"class Query({clase}):", ` | Invoca ` Query ` con los argumentos indicados. |
| 58 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 59 | ` count=1, ` | Asigna o pasa ` 1 ` al nombre ` count `. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 55. |
| 62 | ` if cambios != 1: ` | Ejecuta esta rama si se cumple ` cambios != 1 `. |
| 63 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 64 | ` "ERROR: No se pudo modificar Query." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se pudo modificar Query." `. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 63. |
| 67 | ` print("OK: Herencia del balance agregada.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 68 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 69 | ` print("OK: La herencia ya estaba presente.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 71 | ` # 2. Comprobar el import. ` | Comentario que describe ` 2. Comprobar el import. `. |
| 72 | ` arbol = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol `. |
| 74 | ` importado = any( ` | Asigna el resultado de ` any ` a ` importado `. |
| 75 | ` isinstance(nodo, ast.ImportFrom) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 76 | ` and nodo.module == modulo ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 77 | ` and any( ` | Invoca ` any ` con los argumentos indicados. |
| 78 | ` alias.name == clase ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 79 | ` and alias.asname in (None, clase) ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 80 | ` for alias in nodo.names ` | Recorre los elementos según ` alias in nodo.names `. |
| 81 | ` ) ` | Delimita la estructura de la instrucción de la línea 74. |
| 82 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 83 | ` ) ` | Delimita la estructura de la instrucción de la línea 74. |
| 85 | ` if not importado: ` | Ejecuta esta rama si se cumple ` not importado `. |
| 87 | ` query = next( ` | Asigna el resultado de ` next ` a ` query `. |
| 88 | ` nodo for nodo in arbol.body ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 90 | ` and nodo.name == "Query" ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 91 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 93 | ` linea = min( ` | Asigna el resultado de ` min ` a ` linea `. |
| 94 | ` [query.lineno] ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` + [ ` | Continúa la expresión con ` + [ `. |
| 96 | ` decorador.lineno ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 97 | ` for decorador in query.decorator_list ` | Recorre los elementos según ` decorador in query.decorator_list `. |
| 98 | ` ] ` | Delimita la estructura de la instrucción de la línea 93. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 101 | ` lineas = contenido.splitlines(keepends=True) ` | Asigna ` contenido.splitlines(keepends=True) ` a ` lineas `. |
| 103 | ` lineas.insert( ` | Invoca ` lineas.insert ` con los argumentos indicados. |
| 104 | ` linea - 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 105 | ` f"from {modulo} import {clase}\n\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 108 | ` contenido = "".join(lineas) ` | Asigna ` ''.join(lineas) ` a ` contenido `. |
| 110 | ` print("OK: Import del balance agregado.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 111 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 112 | ` print("OK: El import ya estaba presente.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 114 | ` # 3. Validar sintaxis antes de guardar. ` | Comentario que describe ` 3. Validar sintaxis antes de guardar. `. |
| 115 | ` ast.parse(contenido) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 116 | ` compile(contenido, str(archivo), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 118 | ` # 4. Crear respaldo y guardar realmente en disco. ` | Comentario que describe ` 4. Crear respaldo y guardar realmente en disco. `. |
| 119 | ` if contenido != original: ` | Ejecuta esta rama si se cumple ` contenido != original `. |
| 120 | ` respaldo = Path( ` | Asigna el resultado de ` Path ` a ` respaldo `. |
| 121 | ` "config/schema.py.bak_antes_balance" ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 124 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 125 | ` respaldo.write_bytes(archivo.read_bytes()) ` | Invoca ` respaldo.write_bytes ` con los argumentos indicados. |
| 127 | ` archivo.write_text( ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 128 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 127. |
| 129 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 132 | ` print("Respaldo:", respaldo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 133 | ` print("OK: Cambios guardados en disco.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 134 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 135 | ` print("OK: No había cambios pendientes.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 137 | ` print("INTEGRACIÓN DEL BALANCE FINALIZADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
