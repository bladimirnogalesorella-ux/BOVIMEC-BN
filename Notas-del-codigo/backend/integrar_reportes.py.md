# backend/integrar_reportes.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/integrar_reportes.py)

98 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import ast ` | Importa ` ast `. |
| 3 | ` import re ` | Importa ` re `. |
| 4 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 6 | ` # ============================================ ` | Comentario o separador visual del código. |
| 7 | ` # BOVIMEC V2 - INTEGRAR REPORTES GRAPHQL ` | Comentario que describe ` BOVIMEC V2 - INTEGRAR REPORTES GRAPHQL `. |
| 8 | ` # ============================================ ` | Comentario o separador visual del código. |
| 10 | ` archivo = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` archivo `. |
| 11 | ` modulo = Path("ganado/reportes_graphql_v2.py") ` | Asigna ` Path('ganado/reportes_graphql_v2.py') ` a ` modulo `. |
| 13 | ` nombre_clase = "ConsultasReportesV2" ` | Asigna ` 'ConsultasReportesV2' ` a ` nombre_clase `. |
| 14 | ` nombre_modulo = "ganado.reportes_graphql_v2" ` | Asigna ` 'ganado.reportes_graphql_v2' ` a ` nombre_modulo `. |
| 16 | ` if not archivo.exists(): ` | Ejecuta esta rama si se cumple ` not archivo.exists() `. |
| 17 | ` raise SystemExit("ERROR: No existe config/schema.py") ` | Lanza la excepción ` SystemExit('ERROR: No existe config/schema.py') `. |
| 19 | ` if not modulo.exists(): ` | Ejecuta esta rama si se cumple ` not modulo.exists() `. |
| 20 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 21 | ` "ERROR: No existe ganado/reportes_graphql_v2.py" ` | Especifica el valor o tipo de ` ERROR ` mediante ` No existe ganado/reportes_graphql_v2.py" `. |
| 22 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 24 | ` contenido = archivo.read_text(encoding="utf-8-sig") ` | Asigna ` archivo.read_text(encoding='utf-8-sig') ` a ` contenido `. |
| 25 | ` arbol = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol `. |
| 27 | ` query = [ ` | Asigna ` [nodo for nodo in arbol.body if isinstance(nodo, ast.ClassDef) and nodo.name == 'Query'] ` a ` query `. |
| 28 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 29 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 30 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 31 | ` and nodo.name == "Query" ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 32 | ` ] ` | Delimita la estructura de la instrucción de la línea 27. |
| 34 | ` if len(query) != 1: ` | Ejecuta esta rama si se cumple ` len(query) != 1 `. |
| 35 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 36 | ` "ERROR: No se encontró una única clase Query." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró una única clase Query." `. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 39 | ` # 1. Comprobar import existente ` | Comentario que describe ` 1. Comprobar import existente `. |
| 41 | ` importado = any( ` | Asigna el resultado de ` any ` a ` importado `. |
| 42 | ` isinstance(nodo, ast.ImportFrom) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 43 | ` and nodo.module == nombre_modulo ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 44 | ` and any( ` | Invoca ` any ` con los argumentos indicados. |
| 45 | ` alias.name == nombre_clase ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 46 | ` for alias in nodo.names ` | Recorre los elementos según ` alias in nodo.names `. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 48 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 51 | ` # 2. Comprobar herencia existente ` | Comentario que describe ` 2. Comprobar herencia existente `. |
| 53 | ` heredado = any( ` | Asigna el resultado de ` any ` a ` heredado `. |
| 54 | ` isinstance(base, ast.Name) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 55 | ` and base.id == nombre_clase ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 56 | ` for base in query[0].bases ` | Recorre los elementos según ` base in query[0].bases `. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 53. |
| 59 | ` if importado and heredado: ` | Ejecuta esta rama si se cumple ` importado and heredado `. |
| 60 | ` print("OK: Reportes ya figura en Query.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 61 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 62 | ` if not heredado: ` | Ejecuta esta rama si se cumple ` not heredado `. |
| 63 | ` patron = re.compile( ` | Asigna el resultado de ` re.compile ` a ` patron `. |
| 64 | ` r"(?m)^class[ \t]+Query[ \t]*\(" ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 63. |
| 67 | ` coincidencia = patron.search(contenido) ` | Asigna ` patron.search(contenido) ` a ` coincidencia `. |
| 69 | ` if coincidencia: ` | Ejecuta esta rama si se cumple ` coincidencia `. |
| 70 | ` posicion = coincidencia.end() ` | Asigna ` coincidencia.end() ` a ` posicion `. |
| 72 | ` contenido = ( ` | Asigna ` contenido[:posicion] + '\n ConsultasReportesV2,\n' + contenido[posicion:] ` a ` contenido `. |
| 73 | ` contenido[:posicion] ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 74 | ` + "\n ConsultasReportesV2,\n" ` | Continúa la expresión con ` + "\n ConsultasReportesV2,\n" `. |
| 75 | ` + contenido[posicion:] ` | Continúa la expresión con ` + contenido[posicion:] `. |
| 76 | ` ) ` | Delimita la estructura de la instrucción de la línea 72. |
| 77 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 78 | ` patron_simple = re.compile( ` | Asigna el resultado de ` re.compile ` a ` patron_simple `. |
| 79 | ` r"(?m)^class[ \t]+Query[ \t]*:" ` | Aporta un valor o parte de la instrucción iniciada en la línea 78. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 78. |
| 82 | ` if not patron_simple.search(contenido): ` | Ejecuta esta rama si se cumple ` not patron_simple.search(contenido) `. |
| 83 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 84 | ` "ERROR: No se pudo localizar Query." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se pudo localizar Query." `. |
| 85 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 87 | ` contenido = patron_simple.sub( ` | Asigna el resultado de ` patron_simple.sub ` a ` contenido `. |
| 88 | ` "class Query(ConsultasReportesV2):", ` | Invoca ` Query ` con los argumentos indicados. |
| 89 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 90 | ` count=1, ` | Asigna o pasa ` 1 ` al nombre ` count `. |
| 91 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 93 | ` if not importado: ` | Ejecuta esta rama si se cumple ` not importado `. |
| 94 | ` arbol_actual = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol_actual `. |
| 96 | ` lineas = contenido.splitlines(keepends=True) ` | Asigna ` contenido.splitlines(keepends=True) ` a ` lineas `. |
| 98 | ` imports = [ ` | Asigna ` [nodo.end_lineno for nodo in arbol_actual.body if isinstance(nodo, (ast.Import, ast.ImportFrom))] ` a ` imports `. |
| 99 | ` nodo.end_lineno ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` for nodo in arbol_actual.body ` | Recorre los elementos según ` nodo in arbol_actual.body `. |
| 101 | ` if isinstance(nodo, (ast.Import, ast.ImportFrom)) ` | Decide si ejecuta la rama según ` isinstance(nodo, (ast.Import, ast.ImportFrom)) `. |
| 102 | ` ] ` | Delimita la estructura de la instrucción de la línea 98. |
| 104 | ` posicion = max(imports, default=0) ` | Asigna ` max(imports, default=0) ` a ` posicion `. |
| 106 | ` lineas.insert( ` | Invoca ` lineas.insert ` con los argumentos indicados. |
| 107 | ` posicion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 108 | ` f"from {nombre_modulo} import {nombre_clase}\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 106. |
| 111 | ` contenido = "".join(lineas) ` | Asigna ` ''.join(lineas) ` a ` contenido `. |
| 113 | ` # Validar sintaxis antes de escribir ` | Comentario que describe ` Validar sintaxis antes de escribir `. |
| 114 | ` ast.parse(contenido) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 116 | ` respaldo = Path("config/schema.py.bak_reportes") ` | Asigna ` Path('config/schema.py.bak_reportes') ` a ` respaldo `. |
| 118 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 119 | ` respaldo.write_bytes(archivo.read_bytes()) ` | Invoca ` respaldo.write_bytes ` con los argumentos indicados. |
| 121 | ` archivo.write_text( ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 122 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 121. |
| 123 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 121. |
| 126 | ` print("OK: Import y herencia de Query revisados.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 127 | ` print("Respaldo:", respaldo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 129 | ` print("Verificación terminada.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
