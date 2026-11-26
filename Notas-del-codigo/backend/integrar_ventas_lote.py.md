# backend/integrar_ventas_lote.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/integrar_ventas_lote.py)

149 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import ast ` | Importa ` ast `. |
| 3 | ` import re ` | Importa ` re `. |
| 4 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 6 | ` # ========================================== ` | Comentario o separador visual del código. |
| 7 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 8 | ` # REPARAR CONSULTA DE VENTAS POR LOTE ` | Comentario que describe ` REPARAR CONSULTA DE VENTAS POR LOTE `. |
| 9 | ` # ========================================== ` | Comentario o separador visual del código. |
| 11 | ` archivo = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` archivo `. |
| 12 | ` modulo = Path( ` | Asigna el resultado de ` Path ` a ` modulo `. |
| 13 | ` "comercial/ventas_lote_graphql_v2.py" ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 12. |
| 16 | ` nombre_modulo = "comercial.ventas_lote_graphql_v2" ` | Asigna ` 'comercial.ventas_lote_graphql_v2' ` a ` nombre_modulo `. |
| 17 | ` nombre_clase = "ConsultasVentasLoteV2" ` | Asigna ` 'ConsultasVentasLoteV2' ` a ` nombre_clase `. |
| 19 | ` if not archivo.is_file(): ` | Ejecuta esta rama si se cumple ` not archivo.is_file() `. |
| 20 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 21 | ` "ERROR: No existe config/schema.py" ` | Especifica el valor o tipo de ` ERROR ` mediante ` No existe config/schema.py" `. |
| 22 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 24 | ` if not modulo.is_file(): ` | Ejecuta esta rama si se cumple ` not modulo.is_file() `. |
| 25 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 26 | ` "ERROR: No existe " ` | Especifica el valor o tipo de ` ERROR ` mediante ` No existe " `. |
| 27 | ` "comercial/ventas_lote_graphql_v2.py" ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 30 | ` original = archivo.read_text( ` | Asigna el resultado de ` archivo.read_text ` a ` original `. |
| 31 | ` encoding="utf-8-sig" ` | Asigna o pasa ` "utf-8-sig" ` al nombre ` encoding `. |
| 32 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 34 | ` contenido = original ` | Asigna ` original ` a ` contenido `. |
| 36 | ` arbol = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol `. |
| 38 | ` queries = [ ` | Asigna ` [nodo for nodo in arbol.body if isinstance(nodo, ast.ClassDef) and nodo.name == 'Query'] ` a ` queries `. |
| 39 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 40 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 41 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 42 | ` and nodo.name == "Query" ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 43 | ` ] ` | Delimita la estructura de la instrucción de la línea 38. |
| 45 | ` if len(queries) != 1: ` | Ejecuta esta rama si se cumple ` len(queries) != 1 `. |
| 46 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 47 | ` "ERROR: No se encontró una única clase Query." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró una única clase Query." `. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 50 | ` query = queries[0] ` | Asigna ` queries[0] ` a ` query `. |
| 52 | ` # ========================================== ` | Comentario o separador visual del código. |
| 53 | ` # 1. REVISAR HERENCIA DE QUERY ` | Comentario que describe ` 1. REVISAR HERENCIA DE QUERY `. |
| 54 | ` # ========================================== ` | Comentario o separador visual del código. |
| 56 | ` heredado = any( ` | Asigna el resultado de ` any ` a ` heredado `. |
| 57 | ` isinstance(base, ast.Name) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 58 | ` and base.id == nombre_clase ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 59 | ` for base in query.bases ` | Recorre los elementos según ` base in query.bases `. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 62 | ` if not heredado: ` | Ejecuta esta rama si se cumple ` not heredado `. |
| 64 | ` patron = re.compile( ` | Asigna el resultado de ` re.compile ` a ` patron `. |
| 65 | ` r"(?m)^class[ \t]+Query[ \t]*\(" ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 66 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 68 | ` coincidencia = patron.search(contenido) ` | Asigna ` patron.search(contenido) ` a ` coincidencia `. |
| 70 | ` if coincidencia: ` | Ejecuta esta rama si se cumple ` coincidencia `. |
| 72 | ` posicion = coincidencia.end() ` | Asigna ` coincidencia.end() ` a ` posicion `. |
| 74 | ` contenido = ( ` | Asigna ` contenido[:posicion] + f'\n {nombre_clase},' + contenido[posicion:] ` a ` contenido `. |
| 75 | ` contenido[:posicion] ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 76 | ` + f"\n {nombre_clase}," ` | Continúa la expresión con ` + f"\n {nombre_clase}," `. |
| 77 | ` + contenido[posicion:] ` | Continúa la expresión con ` + contenido[posicion:] `. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 74. |
| 80 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 82 | ` contenido, cantidad = re.subn( ` | Asigna el resultado de ` re.subn ` a ` (contenido, cantidad) `. |
| 83 | ` r"(?m)^class[ \t]+Query[ \t]*:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 84 | ` f"class Query({nombre_clase}):", ` | Invoca ` Query ` con los argumentos indicados. |
| 85 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 86 | ` count=1, ` | Asigna o pasa ` 1 ` al nombre ` count `. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 89 | ` if cantidad != 1: ` | Ejecuta esta rama si se cumple ` cantidad != 1 `. |
| 90 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 91 | ` "ERROR: No se pudo modificar Query." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se pudo modificar Query." `. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 94 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 95 | ` "AGREGADA HERENCIA:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 96 | ` nombre_clase, ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 97 | ` ) ` | Delimita la estructura de la instrucción de la línea 94. |
| 99 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 100 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 101 | ` "OK: Query ya incluye", ` | Especifica el valor o tipo de ` OK ` mediante ` Query ya incluye" `. |
| 102 | ` nombre_clase, ` | Aporta un valor o parte de la instrucción iniciada en la línea 100. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 100. |
| 105 | ` # ========================================== ` | Comentario o separador visual del código. |
| 106 | ` # 2. REVISAR IMPORT ` | Comentario que describe ` 2. REVISAR IMPORT `. |
| 107 | ` # ========================================== ` | Comentario o separador visual del código. |
| 109 | ` arbol = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol `. |
| 111 | ` importado = any( ` | Asigna el resultado de ` any ` a ` importado `. |
| 112 | ` isinstance(nodo, ast.ImportFrom) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 113 | ` and nodo.module == nombre_modulo ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 114 | ` and any( ` | Invoca ` any ` con los argumentos indicados. |
| 115 | ` alias.name == nombre_clase ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 116 | ` and alias.asname in (None, nombre_clase) ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 117 | ` for alias in nodo.names ` | Recorre los elementos según ` alias in nodo.names `. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 119 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 122 | ` if not importado: ` | Ejecuta esta rama si se cumple ` not importado `. |
| 124 | ` query = next( ` | Asigna el resultado de ` next ` a ` query `. |
| 125 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 126 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 127 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 128 | ` and nodo.name == "Query" ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 131 | ` linea = min( ` | Asigna el resultado de ` min ` a ` linea `. |
| 132 | ` [query.lineno] ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` + [ ` | Continúa la expresión con ` + [ `. |
| 134 | ` decorador.lineno ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 135 | ` for decorador in query.decorator_list ` | Recorre los elementos según ` decorador in query.decorator_list `. |
| 136 | ` ] ` | Delimita la estructura de la instrucción de la línea 131. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 139 | ` lineas = contenido.splitlines( ` | Asigna el resultado de ` contenido.splitlines ` a ` lineas `. |
| 140 | ` keepends=True ` | Asigna o pasa ` True ` al nombre ` keepends `. |
| 141 | ` ) ` | Delimita la estructura de la instrucción de la línea 139. |
| 143 | ` lineas.insert( ` | Invoca ` lineas.insert ` con los argumentos indicados. |
| 144 | ` linea - 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 145 | ` ( ` | Delimita la estructura de la instrucción de la línea 143. |
| 146 | ` f"from {nombre_modulo} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 147 | ` f"import {nombre_clase}\n\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 148 | ` ), ` | Delimita la estructura de la instrucción de la línea 143. |
| 149 | ` ) ` | Delimita la estructura de la instrucción de la línea 143. |
| 151 | ` contenido = "".join(lineas) ` | Asigna ` ''.join(lineas) ` a ` contenido `. |
| 153 | ` print("AGREGADO IMPORT DE VENTAS") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 155 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 156 | ` print("OK: El import ya existe.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 158 | ` # ========================================== ` | Comentario o separador visual del código. |
| 159 | ` # 3. VALIDAR SINTAXIS ` | Comentario que describe ` 3. VALIDAR SINTAXIS `. |
| 160 | ` # ========================================== ` | Comentario o separador visual del código. |
| 162 | ` ast.parse(contenido) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 164 | ` compile( ` | Invoca ` compile ` con los argumentos indicados. |
| 165 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 164. |
| 166 | ` str(archivo), ` | Invoca ` str ` con los argumentos indicados. |
| 167 | ` "exec", ` | Aporta un valor o parte de la instrucción iniciada en la línea 164. |
| 168 | ` ) ` | Delimita la estructura de la instrucción de la línea 164. |
| 170 | ` # ========================================== ` | Comentario o separador visual del código. |
| 171 | ` # 4. RESPALDAR Y GUARDAR ` | Comentario que describe ` 4. RESPALDAR Y GUARDAR `. |
| 172 | ` # ========================================== ` | Comentario o separador visual del código. |
| 174 | ` if contenido != original: ` | Ejecuta esta rama si se cumple ` contenido != original `. |
| 176 | ` respaldo = Path( ` | Asigna el resultado de ` Path ` a ` respaldo `. |
| 177 | ` "config/schema.py.bak_antes_ventas_lote" ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 178 | ` ) ` | Delimita la estructura de la instrucción de la línea 176. |
| 180 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 181 | ` respaldo.write_bytes( ` | Invoca ` respaldo.write_bytes ` con los argumentos indicados. |
| 182 | ` archivo.read_bytes() ` | Invoca ` archivo.read_bytes ` con los argumentos indicados. |
| 183 | ` ) ` | Delimita la estructura de la instrucción de la línea 181. |
| 185 | ` archivo.write_text( ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 186 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 187 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 185. |
| 190 | ` print("RESPALDO:", respaldo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 191 | ` print("OK: schema.py guardado correctamente.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 193 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 194 | ` print("OK: No había cambios pendientes.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 196 | ` print("INTEGRACION DE VENTAS FINALIZADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
