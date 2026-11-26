# backend/integrar_cobros.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/integrar_cobros.py)

124 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import ast ` | Importa ` ast `. |
| 3 | ` import re ` | Importa ` re `. |
| 4 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 6 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 7 | ` # Integrar consultas y mutaciones de cobros. ` | Comentario que describe ` Integrar consultas y mutaciones de cobros. `. |
| 9 | ` archivo = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` archivo `. |
| 10 | ` modulo = Path("comercial/cobros_lote_graphql_v2.py") ` | Asigna ` Path('comercial/cobros_lote_graphql_v2.py') ` a ` modulo `. |
| 12 | ` if not archivo.exists() or not modulo.exists(): ` | Ejecuta esta rama si se cumple ` not archivo.exists() or not modulo.exists() `. |
| 13 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 14 | ` "ERROR: Falta schema.py o cobros_lote_graphql_v2.py" ` | Especifica el valor o tipo de ` ERROR ` mediante ` Falta schema.py o cobros_lote_graphql_v2.py" `. |
| 15 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 17 | ` original = archivo.read_text(encoding="utf-8-sig") ` | Asigna ` archivo.read_text(encoding='utf-8-sig') ` a ` original `. |
| 18 | ` contenido = original ` | Asigna ` original ` a ` contenido `. |
| 20 | ` clases = { ` | Asigna ` {'Query': 'ConsultasCobrosLoteV2', 'Mutation': 'MutacionesCobrosLoteV2'} ` a ` clases `. |
| 21 | ` "Query": "ConsultasCobrosLoteV2", ` | Especifica el valor o tipo de ` Query ` mediante ` "ConsultasCobrosLoteV2" `. |
| 22 | ` "Mutation": "MutacionesCobrosLoteV2", ` | Especifica el valor o tipo de ` Mutation ` mediante ` "MutacionesCobrosLoteV2" `. |
| 23 | ` } ` | Delimita la estructura de la instrucción de la línea 20. |
| 25 | ` # Verificar las clases principales. ` | Comentario que describe ` Verificar las clases principales. `. |
| 26 | ` arbol = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol `. |
| 28 | ` for nombre in clases: ` | Recorre ` clases ` y asigna cada elemento a ` nombre `. |
| 29 | ` encontradas = [ ` | Asigna ` [nodo for nodo in arbol.body if isinstance(nodo, ast.ClassDef) and nodo.name == nombre] ` a ` encontradas `. |
| 30 | ` nodo for nodo in arbol.body ` | Aporta un valor o parte de la instrucción iniciada en la línea 29. |
| 31 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 32 | ` and nodo.name == nombre ` | Aporta un valor o parte de la instrucción iniciada en la línea 29. |
| 33 | ` ] ` | Delimita la estructura de la instrucción de la línea 29. |
| 35 | ` if len(encontradas) != 1: ` | Ejecuta esta rama si se cumple ` len(encontradas) != 1 `. |
| 36 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 37 | ` f"ERROR: No se encontró una única clase {nombre}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 36. |
| 40 | ` # Agregar las herencias faltantes. ` | Comentario que describe ` Agregar las herencias faltantes. `. |
| 41 | ` for nombre, mixin in clases.items(): ` | Recorre ` clases.items() ` y asigna cada elemento a ` (nombre, mixin) `. |
| 43 | ` arbol = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol `. |
| 45 | ` clase = next( ` | Asigna el resultado de ` next ` a ` clase `. |
| 46 | ` nodo for nodo in arbol.body ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 48 | ` and nodo.name == nombre ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 51 | ` existe = any( ` | Asigna el resultado de ` any ` a ` existe `. |
| 52 | ` isinstance(base, ast.Name) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 53 | ` and base.id == mixin ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 54 | ` for base in clase.bases ` | Recorre los elementos según ` base in clase.bases `. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 57 | ` if existe: ` | Ejecuta esta rama si se cumple ` existe `. |
| 58 | ` print(f"OK: {nombre} ya contiene {mixin}") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 59 | ` continue ` | Salta a la siguiente iteración. |
| 61 | ` patron = rf"(?m)^class\s+{nombre}\s*\(" ` | Asigna ` f'(?m)^class\\s+{nombre}\\s*\\(' ` a ` patron `. |
| 62 | ` coincidencia = re.search(patron, contenido) ` | Asigna ` re.search(patron, contenido) ` a ` coincidencia `. |
| 64 | ` if coincidencia: ` | Ejecuta esta rama si se cumple ` coincidencia `. |
| 65 | ` posicion = coincidencia.end() ` | Asigna ` coincidencia.end() ` a ` posicion `. |
| 67 | ` contenido = ( ` | Asigna ` contenido[:posicion] + f'\n {mixin},' + contenido[posicion:] ` a ` contenido `. |
| 68 | ` contenido[:posicion] ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 69 | ` + f"\n {mixin}," ` | Continúa la expresión con ` + f"\n {mixin}," `. |
| 70 | ` + contenido[posicion:] ` | Continúa la expresión con ` + contenido[posicion:] `. |
| 71 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 72 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 73 | ` patron = rf"(?m)^class\s+{nombre}\s*:" ` | Asigna ` f'(?m)^class\\s+{nombre}\\s*:' ` a ` patron `. |
| 75 | ` contenido, cantidad = re.subn( ` | Asigna el resultado de ` re.subn ` a ` (contenido, cantidad) `. |
| 76 | ` patron, ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 77 | ` f"class {nombre}({mixin}):", ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 78 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 79 | ` count=1, ` | Asigna o pasa ` 1 ` al nombre ` count `. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 82 | ` if cantidad != 1: ` | Ejecuta esta rama si se cumple ` cantidad != 1 `. |
| 83 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 84 | ` f"ERROR: No se pudo integrar {nombre}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 85 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 87 | ` print(f"AGREGADO: {nombre} -> {mixin}") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 89 | ` # Revisar los imports. ` | Comentario que describe ` Revisar los imports. `. |
| 90 | ` arbol = ast.parse(contenido) ` | Asigna ` ast.parse(contenido) ` a ` arbol `. |
| 92 | ` faltantes = [] ` | Asigna ` [] ` a ` faltantes `. |
| 94 | ` for mixin in clases.values(): ` | Recorre ` clases.values() ` y asigna cada elemento a ` mixin `. |
| 95 | ` existe = any( ` | Asigna el resultado de ` any ` a ` existe `. |
| 96 | ` isinstance(nodo, ast.ImportFrom) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 97 | ` and nodo.module == "comercial.cobros_lote_graphql_v2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 98 | ` and any( ` | Invoca ` any ` con los argumentos indicados. |
| 99 | ` alias.name == mixin ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 100 | ` and alias.asname in (None, mixin) ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 101 | ` for alias in nodo.names ` | Recorre los elementos según ` alias in nodo.names `. |
| 102 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 103 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 106 | ` if not existe: ` | Ejecuta esta rama si se cumple ` not existe `. |
| 107 | ` faltantes.append(mixin) ` | Añade el elemento indicado al final de la colección. |
| 109 | ` if faltantes: ` | Ejecuta esta rama si se cumple ` faltantes `. |
| 111 | ` importacion = ( ` | Asigna ` 'from comercial.cobros_lote_graphql_v2 import (\n' + ''.join((f' {nombre},\n' for nombre in faltantes)) + ')\n\n' ` a ` importacion `. |
| 112 | ` "from comercial.cobros_lote_graphql_v2 import (\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 113 | ` + "".join( ` | Invoca ` .join ` con los argumentos indicados. |
| 114 | ` f" {nombre},\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 115 | ` for nombre in faltantes ` | Recorre los elementos según ` nombre in faltantes `. |
| 116 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 117 | ` + ")\n\n" ` | Continúa la expresión con ` + ")\n\n" `. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 120 | ` clase_query = next( ` | Asigna el resultado de ` next ` a ` clase_query `. |
| 121 | ` nodo for nodo in arbol.body ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 122 | ` if isinstance(nodo, ast.ClassDef) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.ClassDef) `. |
| 123 | ` and nodo.name == "Query" ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 126 | ` primera_linea = min( ` | Asigna el resultado de ` min ` a ` primera_linea `. |
| 127 | ` [clase_query.lineno] ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 128 | ` + [ ` | Continúa la expresión con ` + [ `. |
| 129 | ` decorador.lineno ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 130 | ` for decorador in clase_query.decorator_list ` | Recorre los elementos según ` decorador in clase_query.decorator_list `. |
| 131 | ` ] ` | Delimita la estructura de la instrucción de la línea 126. |
| 132 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 134 | ` lineas = contenido.splitlines(keepends=True) ` | Asigna ` contenido.splitlines(keepends=True) ` a ` lineas `. |
| 135 | ` lineas.insert(primera_linea - 1, importacion) ` | Invoca ` lineas.insert ` con los argumentos indicados. |
| 137 | ` contenido = "".join(lineas) ` | Asigna ` ''.join(lineas) ` a ` contenido `. |
| 139 | ` print("AGREGADO: import de Cobros") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 141 | ` # Comprobar que el código tenga sintaxis válida. ` | Comentario que describe ` Comprobar que el código tenga sintaxis válida. `. |
| 142 | ` ast.parse(contenido) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 143 | ` compile(contenido, str(archivo), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 145 | ` if contenido != original: ` | Ejecuta esta rama si se cumple ` contenido != original `. |
| 147 | ` respaldo = Path("config/schema.py.bak_antes_cobros") ` | Asigna ` Path('config/schema.py.bak_antes_cobros') ` a ` respaldo `. |
| 149 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 150 | ` respaldo.write_bytes(archivo.read_bytes()) ` | Invoca ` respaldo.write_bytes ` con los argumentos indicados. |
| 152 | ` archivo.write_text( ` | Invoca ` archivo.write_text ` con los argumentos indicados. |
| 153 | ` contenido, ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 154 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 155 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 157 | ` print("Respaldo creado:", respaldo) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 158 | ` print("OK: schema.py actualizado.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 159 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 160 | ` print("OK: Las conexiones ya estaban agregadas.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 162 | ` print("INTEGRACIÓN FINALIZADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
