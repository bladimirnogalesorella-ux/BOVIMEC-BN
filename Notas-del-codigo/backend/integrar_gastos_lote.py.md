# backend/integrar_gastos_lote.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/integrar_gastos_lote.py)

155 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import ast ` | Importa ` ast `. |
| 3 | ` import re ` | Importa ` re `. |
| 4 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 6 | ` # ================================================== ` | Comentario o separador visual del código. |
| 7 | ` # BOVIMEC V2 - INTEGRACIÓN SEGURA DE GASTOS POR LOTE ` | Comentario que describe ` BOVIMEC V2 - INTEGRACIÓN SEGURA DE GASTOS POR LOTE `. |
| 8 | ` # ================================================== ` | Comentario o separador visual del código. |
| 10 | ` archivo = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` archivo `. |
| 11 | ` modulo = Path("finanzas/gastos_lote_graphql_v2.py") ` | Asigna ` Path('finanzas/gastos_lote_graphql_v2.py') ` a ` modulo `. |
| 13 | ` nombre_modulo = "finanzas.gastos_lote_graphql_v2" ` | Asigna ` 'finanzas.gastos_lote_graphql_v2' ` a ` nombre_modulo `. |
| 15 | ` integraciones = { ` | Asigna ` {'Query': 'ConsultasGastosLoteV2', 'Mutation': 'MutacionesGastosLoteV2'} ` a ` integraciones `. |
| 16 | ` "Query": "ConsultasGastosLoteV2", ` | Especifica el valor o tipo de ` Query ` mediante ` "ConsultasGastosLoteV2" `. |
| 17 | ` "Mutation": "MutacionesGastosLoteV2", ` | Especifica el valor o tipo de ` Mutation ` mediante ` "MutacionesGastosLoteV2" `. |
| 18 | ` } ` | Delimita la estructura de la instrucción de la línea 15. |
| 20 | ` if not archivo.is_file(): ` | Ejecuta esta rama si se cumple ` not archivo.is_file() `. |
| 21 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 22 | ` "ERROR: No se encontró config/schema.py" ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró config/schema.py" `. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 21. |
| 25 | ` if not modulo.is_file(): ` | Ejecuta esta rama si se cumple ` not modulo.is_file() `. |
| 26 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 27 | ` "ERROR: Falta finanzas/gastos_lote_graphql_v2.py" ` | Especifica el valor o tipo de ` ERROR ` mediante ` Falta finanzas/gastos_lote_graphql_v2.py" `. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 26. |
| 30 | ` original = archivo.read_text(encoding="utf-8-sig") ` | Asigna ` archivo.read_text(encoding='utf-8-sig') ` a ` original `. |
| 31 | ` contenido = original ` | Asigna ` original ` a ` contenido `. |
| 33 | ` # Analizar estructura real, sin reemplazar ` | Comentario que describe ` Analizar estructura real, sin reemplazar `. |
| 34 | ` # otras clases ni operaciones GraphQL. ` | Comentario que describe ` otras clases ni operaciones GraphQL. `. |
| 36 | ` arbol = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol `. |
| 38 | ` for clase, mixin in integraciones.items(): ` | Recorre ` integraciones.items() ` y asigna cada elemento a ` (clase, mixin) `. |
| 40 | ` declaraciones = [ ` | Asigna ` [nodo for nodo in arbol.body if isinstance(nodo, ast.ClassDef) and nodo.name == clase] ` a ` declaraciones `. |
| 41 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 42 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 43 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 44 | ` and nodo.name == clase ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 45 | ` ] ` | Delimita la estructura de la instrucción de la línea 40. |
| 47 | ` if len(declaraciones) != 1: ` | Ejecuta esta rama si se cumple ` len(declaraciones) != 1 `. |
| 48 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 49 | ` f"ERROR: Se esperaba una clase {clase}. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 50 | ` f"Encontradas: {len(declaraciones)}" ` | Invoca ` len ` con los argumentos indicados. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 48. |
| 53 | ` # Agregar solo las herencias faltantes. ` | Comentario que describe ` Agregar solo las herencias faltantes. `. |
| 55 | ` for clase, mixin in integraciones.items(): ` | Recorre ` integraciones.items() ` y asigna cada elemento a ` (clase, mixin) `. |
| 57 | ` arbol_actual = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol_actual `. |
| 59 | ` declaracion = next( ` | Asigna el resultado de ` next ` a ` declaracion `. |
| 60 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 61 | ` for nodo in arbol_actual.body ` | Recorre los elementos según ` nodo in arbol_actual.body `. |
| 62 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 63 | ` and nodo.name == clase ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 59. |
| 66 | ` heredado = any( ` | Asigna el resultado de ` any ` a ` heredado `. |
| 67 | ` isinstance(base, ast.Name) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 68 | ` and base.id == mixin ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 69 | ` for base in declaracion.bases ` | Recorre los elementos según ` base in declaracion.bases `. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 66. |
| 72 | ` if heredado: ` | Ejecuta esta rama si se cumple ` heredado `. |
| 73 | ` print(f"OK: {clase} ya incluye {mixin}") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 74 | ` continue ` | Salta a la siguiente iteración. |
| 76 | ` patron = re.compile( ` | Asigna el resultado de ` re.compile ` a ` patron `. |
| 77 | ` rf"(?m)^class[ \t]+{clase}[ \t]*\(" ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 76. |
| 80 | ` coincidencia = patron.search(contenido) ` | Asigna ` patron.search(contenido) ` a ` coincidencia `. |
| 82 | ` if coincidencia: ` | Ejecuta esta rama si se cumple ` coincidencia `. |
| 83 | ` posicion = coincidencia.end() ` | Asigna ` coincidencia.end() ` a ` posicion `. |
| 85 | ` contenido = ( ` | Asigna ` contenido[:posicion] + f'\n {mixin},' + contenido[posicion:] ` a ` contenido `. |
| 86 | ` contenido[:posicion] ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` + f"\n {mixin}," ` | Continúa la expresión con ` + f"\n {mixin}," `. |
| 88 | ` + contenido[posicion:] ` | Continúa la expresión con ` + contenido[posicion:] `. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 91 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 92 | ` patron_simple = re.compile( ` | Asigna el resultado de ` re.compile ` a ` patron_simple `. |
| 93 | ` rf"(?m)^class[ \t]+{clase}[ \t]*:" ` | Aporta un valor o parte de la instrucción iniciada en la línea 92. |
| 94 | ` ) ` | Delimita la estructura de la instrucción de la línea 92. |
| 96 | ` if not patron_simple.search(contenido): ` | Ejecuta esta rama si se cumple ` not patron_simple.search(contenido) `. |
| 97 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 98 | ` f"ERROR: No se pudo modificar {clase}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 97. |
| 101 | ` contenido = patron_simple.sub( ` | Asigna el resultado de ` patron_simple.sub ` a ` contenido `. |
| 102 | ` f"class {clase}({mixin}):", ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 103 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 104 | ` count=1, ` | Asigna o pasa ` 1 ` al nombre ` count `. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 107 | ` print(f"AGREGADO: {clase} -> {mixin}") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 109 | ` # Revisar imports sin duplicarlos. ` | Comentario que describe ` Revisar imports sin duplicarlos. `. |
| 111 | ` arbol_actual = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol_actual `. |
| 113 | ` faltantes = [] ` | Asigna ` [] ` a ` faltantes `. |
| 115 | ` for mixin in integraciones.values(): ` | Recorre ` integraciones.values() ` y asigna cada elemento a ` mixin `. |
| 117 | ` importado = any( ` | Asigna el resultado de ` any ` a ` importado `. |
| 118 | ` isinstance(nodo, ast.ImportFrom) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 119 | ` and nodo.module == nombre_modulo ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 120 | ` and any( ` | Invoca ` any ` con los argumentos indicados. |
| 121 | ` alias.name == mixin ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 122 | ` and alias.asname in (None, mixin) ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 123 | ` for alias in nodo.names ` | Recorre los elementos según ` alias in nodo.names `. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 125 | ` for nodo in arbol_actual.body ` | Recorre los elementos según ` nodo in arbol_actual.body `. |
| 126 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 128 | ` if not importado: ` | Ejecuta esta rama si se cumple ` not importado `. |
| 129 | ` faltantes.append(mixin) ` | Añade el elemento indicado al final de la colección. |
| 131 | ` if faltantes: ` | Ejecuta esta rama si se cumple ` faltantes `. |
| 133 | ` nuevo_import = ( ` | Asigna ` 'from finanzas.gastos_lote_graphql_v2 import (\n' + ''.join((f' {nombre},\n' for nombre in faltantes)) + ')\n' ` a ` nuevo_import `. |
| 134 | ` "from finanzas.gastos_lote_graphql_v2 import (\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 133. |
| 135 | ` + "".join( ` | Invoca ` .join ` con los argumentos indicados. |
| 136 | ` f" {nombre},\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 133. |
| 137 | ` for nombre in faltantes ` | Recorre los elementos según ` nombre in faltantes `. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 139 | ` + ")\n" ` | Continúa la expresión con ` + ")\n" `. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 142 | ` # Mantener al principio las importaciones __future__ ` | Comentario que describe ` Mantener al principio las importaciones __future__ `. |
| 143 | ` # y el posible encabezado del archivo. ` | Comentario que describe ` y el posible encabezado del archivo. `. |
| 145 | ` arbol_actual = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol_actual `. |
| 146 | ` insertar_despues = 0 ` | Asigna ` 0 ` a ` insertar_despues `. |
| 148 | ` if ( ` | Ejecuta esta rama si se cumple ` arbol_actual.body and isinstance(arbol_actual.body[0], ast.Expr) and isinstance(arbol_actual.body[0].value, ast.Constant) and isinstan… `. |
| 149 | ` arbol_actual.body ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 150 | ` and isinstance(arbol_actual.body[0], ast.Expr) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 151 | ` and isinstance( ` | Invoca ` isinstance ` con los argumentos indicados. |
| 152 | ` arbol_actual.body[0].value, ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 153 | ` ast.Constant, ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 154 | ` ) ` | Delimita la estructura de la instrucción de la línea 148. |
| 155 | ` and isinstance( ` | Invoca ` isinstance ` con los argumentos indicados. |
| 156 | ` arbol_actual.body[0].value.value, ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 157 | ` str, ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 158 | ` ) ` | Delimita la estructura de la instrucción de la línea 148. |
| 159 | ` ): ` | Delimita la estructura de la instrucción de la línea 148. |
| 160 | ` insertar_despues = ( ` | Asigna ` arbol_actual.body[0].end_lineno ` a ` insertar_despues `. |
| 161 | ` arbol_actual.body[0].end_lineno ` | Aporta un valor o parte de la instrucción iniciada en la línea 160. |
| 162 | ` ) ` | Delimita la estructura de la instrucción de la línea 160. |
| 164 | ` for nodo in arbol_actual.body: ` | Recorre ` arbol_actual.body ` y asigna cada elemento a ` nodo `. |
| 165 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(nodo, ast.ImportFrom) and nodo.module == '__future__' `. |
| 166 | ` isinstance(nodo, ast.ImportFrom) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 167 | ` and nodo.module == "__future__" ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 168 | ` ): ` | Delimita la estructura de la instrucción de la línea 165. |
| 169 | ` insertar_despues = max( ` | Asigna el resultado de ` max ` a ` insertar_despues `. |
| 170 | ` insertar_despues, ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 171 | ` nodo.end_lineno, ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 169. |
| 174 | ` lineas = contenido.splitlines(keepends=True) ` | Asigna ` contenido.splitlines(keepends=True) ` a ` lineas `. |
| 175 | ` lineas.insert(insertar_despues, nuevo_import) ` | Invoca ` lineas.insert ` con los argumentos indicados. |
| 177 | ` contenido = "".join(lineas) ` | Asigna ` ''.join(lineas) ` a ` contenido `. |
| 179 | ` print("AGREGADOS IMPORTS:", ", ".join(faltantes)) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 181 | ` # Comprobar sintaxis antes de modificar el archivo. ` | Comentario que describe ` Comprobar sintaxis antes de modificar el archivo. `. |
| 183 | ` ast.parse(contenido) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 184 | ` compile(contenido, str(archivo), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 186 | ` if contenido != original: ` | Ejecuta esta rama si se cumple ` contenido != original `. |
| 188 | ` respaldo = Path( ` | Asigna el resultado de ` Path ` a ` respaldo `. |
| 189 | ` "config/schema.py.bak_gastos_lote" ` | Aporta un valor o parte de la instrucción iniciada en la línea 188. |
| 190 | ` ) ` | Delimita la estructura de la instrucción de la línea 188. |
| 192 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 193 | ` respaldo.write_bytes(archivo.read_bytes()) ` | Invoca ` respaldo.write_bytes ` con los argumentos indicados. |
| 195 | ` archivo.write_text( ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 196 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 195. |
| 197 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 195. |
| 200 | ` print("Respaldo:", respaldo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 201 | ` print("OK: Esquema actualizado.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 203 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 204 | ` print("OK: El esquema ya estaba integrado.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 206 | ` print("INTEGRACIÓN TERMINADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
