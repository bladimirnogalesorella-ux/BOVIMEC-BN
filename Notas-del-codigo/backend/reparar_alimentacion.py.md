# backend/reparar_alimentacion.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/reparar_alimentacion.py)

226 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 3 | ` import ast ` | Importa ` ast `. |
| 4 | ` import re ` | Importa ` re `. |
| 5 | ` import shutil ` | Importa ` shutil `. |
| 7 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 8 | ` # BOVIMEC V2 - REPARACION COMPLETA DE ALIMENTACION ` | Comentario que describe ` BOVIMEC V2 - REPARACION COMPLETA DE ALIMENTACION `. |
| 9 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 11 | ` raiz = Path(__file__).resolve().parent ` | Asigna ` Path(__file__).resolve().parent ` a ` raiz `. |
| 13 | ` archivo_schema = raiz / "config" / "schema.py" ` | Asigna ` raiz / 'config' / 'schema.py' ` a ` archivo_schema `. |
| 14 | ` archivo_alimentos = raiz / "alimentacion" / "graphql_v2.py" ` | Asigna ` raiz / 'alimentacion' / 'graphql_v2.py' ` a ` archivo_alimentos `. |
| 16 | ` # Verificar que existan ambos archivos. ` | Comentario que describe ` Verificar que existan ambos archivos. `. |
| 18 | ` for archivo in (archivo_schema, archivo_alimentos): ` | Recorre ` (archivo_schema, archivo_alimentos) ` y asigna cada elemento a ` archivo `. |
| 19 | ` if not archivo.is_file(): ` | Ejecuta esta rama si se cumple ` not archivo.is_file() `. |
| 20 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 21 | ` f"ERROR: No se encontró el archivo: {archivo}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 22 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 24 | ` schema = archivo_schema.read_text(encoding="utf-8-sig") ` | Asigna ` archivo_schema.read_text(encoding='utf-8-sig') ` a ` schema `. |
| 25 | ` alimentos = archivo_alimentos.read_text(encoding="utf-8-sig") ` | Asigna ` archivo_alimentos.read_text(encoding='utf-8-sig') ` a ` alimentos `. |
| 28 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 29 | ` # 1. CORREGIR QUERY Y MUTATION ` | Comentario que describe ` 1. CORREGIR QUERY Y MUTATION `. |
| 30 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 32 | ` importacion = ( ` | Asigna un texto de varias líneas a ` importacion `. |
| 33 | ` "from alimentacion.graphql_v2 import (\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 34 | ` " ConsultasAlimentacionV2,\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 35 | ` " MutacionesAlimentacionV2,\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 36 | ` ")\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 39 | ` if "from alimentacion.graphql_v2 import" not in schema: ` | Ejecuta esta rama si se cumple ` 'from alimentacion.graphql_v2 import' not in schema `. |
| 40 | ` schema = importacion + "\n" + schema ` | Asigna ` importacion + '\n' + schema ` a ` schema `. |
| 43 | ` for clase, dependencia in ( ` | Recorre ` (('Query', 'ConsultasAlimentacionV2'), ('Mutation', 'MutacionesAlimentacionV2')) ` y asigna cada elemento a ` (clase, dependencia) `. |
| 44 | ` ("Query", "ConsultasAlimentacionV2"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` ("Mutation", "MutacionesAlimentacionV2"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 46 | ` ): ` | Delimita la estructura de la instrucción de la línea 43. |
| 47 | ` patron = re.compile( ` | Asigna el resultado de ` re.compile ` a ` patron `. |
| 48 | ` rf"(?m)^(class {clase}\(\n)(.*?)(^\):)", ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 49 | ` re.DOTALL, ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 50 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 52 | ` coincidencias = list(patron.finditer(schema)) ` | Asigna ` list(patron.finditer(schema)) ` a ` coincidencias `. |
| 54 | ` if len(coincidencias) != 1: ` | Ejecuta esta rama si se cumple ` len(coincidencias) != 1 `. |
| 55 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 56 | ` f"ERROR: Se esperaba una clase {clase}. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 57 | ` f"Se encontraron {len(coincidencias)}." ` | Invoca ` len ` con los argumentos indicados. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 55. |
| 60 | ` def agregar_herencia(coincidencia, nombre=dependencia): ` | Define la función ` agregar_herencia ` con los parámetros ` coincidencia, nombre `. |
| 61 | ` bases = coincidencia.group(2) ` | Asigna ` coincidencia.group(2) ` a ` bases `. |
| 63 | ` if not re.search( ` | Ejecuta esta rama si se cumple ` not re.search(f'(?m)^\\s*{nombre}\\s*,?\\s*$', bases) `. |
| 64 | ` rf"(?m)^\s*{nombre}\s*,?\s*$", ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` bases, ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 66 | ` ): ` | Delimita la estructura de la instrucción de la línea 63. |
| 67 | ` bases += f" {nombre},\n" ` | Actualiza ` bases ` usando su valor anterior y ` f' {nombre},\n' `. |
| 69 | ` return ( ` | Devuelve ` coincidencia.group(1) + bases + coincidencia.group(3) ` al llamador. |
| 70 | ` coincidencia.group(1) ` | Invoca ` coincidencia.group ` con los argumentos indicados. |
| 71 | ` + bases ` | Continúa la expresión con ` + bases `. |
| 72 | ` + coincidencia.group(3) ` | Invoca ` coincidencia.group ` con los argumentos indicados. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 75 | ` schema = patron.sub( ` | Asigna el resultado de ` patron.sub ` a ` schema `. |
| 76 | ` agregar_herencia, ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 77 | ` schema, ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 78 | ` count=1, ` | Asigna o pasa ` 1 ` al nombre ` count `. |
| 79 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 82 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 83 | ` # 2. CORREGIR ARGUMENTOS DE RESULTADOALIMENTACIONV2 ` | Comentario que describe ` 2. CORREGIR ARGUMENTOS DE RESULTADOALIMENTACIONV2 `. |
| 84 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 86 | ` arbol = ast.parse(alimentos) ` | Asigna ` ast.parse(alimentos) ` a ` arbol `. |
| 87 | ` lineas = alimentos.splitlines(keepends=True) ` | Asigna ` alimentos.splitlines(keepends=True) ` a ` lineas `. |
| 89 | ` inicios = [0] ` | Asigna ` [0] ` a ` inicios `. |
| 91 | ` for linea in lineas: ` | Recorre ` lineas ` y asigna cada elemento a ` linea `. |
| 92 | ` inicios.append(inicios[-1] + len(linea)) ` | Añade el elemento indicado al final de la colección. |
| 95 | ` def posicion(nodo): ` | Define la función ` posicion ` con los parámetros ` nodo `. |
| 96 | ` return inicios[nodo.lineno - 1] + nodo.col_offset ` | Devuelve ` inicios[nodo.lineno - 1] + nodo.col_offset ` al llamador. |
| 99 | ` inserciones = [] ` | Asigna ` [] ` a ` inserciones `. |
| 101 | ` for nodo in ast.walk(arbol): ` | Recorre ` ast.walk(arbol) ` y asigna cada elemento a ` nodo `. |
| 102 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(nodo, ast.Call) and isinstance(nodo.func, ast.Name) and (nodo.func.id == 'ResultadoAlimentacionV2') and (len(nodo.args) == … `. |
| 103 | ` isinstance(nodo, ast.Call) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 104 | ` and isinstance(nodo.func, ast.Name) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 105 | ` and nodo.func.id == "ResultadoAlimentacionV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 106 | ` and len(nodo.args) == 2 ` | Invoca ` len ` con los argumentos indicados. |
| 107 | ` and not nodo.keywords ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 108 | ` ): ` | Delimita la estructura de la instrucción de la línea 102. |
| 109 | ` inserciones.extend([ ` | Invoca ` inserciones.extend ` con los argumentos indicados. |
| 110 | ` (posicion(nodo.args[0]), "exito="), ` | Invoca ` posicion ` con los argumentos indicados. |
| 111 | ` (posicion(nodo.args[1]), "mensaje="), ` | Invoca ` posicion ` con los argumentos indicados. |
| 112 | ` ]) ` | Delimita la estructura de la instrucción de la línea 109. |
| 114 | ` for indice, prefijo in sorted(inserciones, reverse=True): ` | Recorre ` sorted(inserciones, reverse=True) ` y asigna cada elemento a ` (indice, prefijo) `. |
| 115 | ` alimentos = ( ` | Asigna ` alimentos[:indice] + prefijo + alimentos[indice:] ` a ` alimentos `. |
| 116 | ` alimentos[:indice] ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 117 | ` + prefijo ` | Continúa la expresión con ` + prefijo `. |
| 118 | ` + alimentos[indice:] ` | Continúa la expresión con ` + alimentos[indice:] `. |
| 119 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 122 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 123 | ` # 3. VALIDAR ALIMENTOS DUPLICADOS ` | Comentario que describe ` 3. VALIDAR ALIMENTOS DUPLICADOS `. |
| 124 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 126 | ` arbol = ast.parse(alimentos) ` | Asigna ` ast.parse(alimentos) ` a ` arbol `. |
| 128 | ` clases = [ ` | Asigna ` [nodo for nodo in arbol.body if isinstance(nodo, ast.ClassDef) and nodo.name == 'MutacionesAlimentacionV2'] ` a ` clases `. |
| 129 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 130 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 131 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 132 | ` isinstance(nodo, ast.ClassDef) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 133 | ` and nodo.name == "MutacionesAlimentacionV2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 128. |
| 135 | ` ] ` | Delimita la estructura de la instrucción de la línea 128. |
| 137 | ` if len(clases) != 1: ` | Ejecuta esta rama si se cumple ` len(clases) != 1 `. |
| 138 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 139 | ` "ERROR: No se encontró MutacionesAlimentacionV2." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró MutacionesAlimentacionV2." `. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 142 | ` crear = next( ` | Asigna el resultado de ` next ` a ` crear `. |
| 143 | ` ( ` | Delimita la estructura de la instrucción de la línea 142. |
| 144 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 145 | ` for nodo in clases[0].body ` | Recorre los elementos según ` nodo in clases[0].body `. |
| 146 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 147 | ` isinstance(nodo, ast.FunctionDef) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 148 | ` and nodo.name == "crear_alimento_v2" ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 149 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 150 | ` ), ` | Delimita la estructura de la instrucción de la línea 142. |
| 151 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 152 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 154 | ` if crear is None: ` | Ejecuta esta rama si se cumple ` crear is None `. |
| 155 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 156 | ` "ERROR: No se encontró crear_alimento_v2." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró crear_alimento_v2." `. |
| 157 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 159 | ` segmento = ast.get_source_segment(alimentos, crear) or "" ` | Asigna ` ast.get_source_segment(alimentos, crear) or '' ` a ` segmento `. |
| 161 | ` if "nombre__iexact=nombre" not in segmento: ` | Ejecuta esta rama si se cumple ` 'nombre__iexact=nombre' not in segmento `. |
| 162 | ` bloque = ( ` | Asigna un texto de varias líneas a ` bloque `. |
| 163 | ` " if Alimento.objects.filter(" ` | Filtra los resultados con los criterios indicados. |
| 164 | ` "nombre__iexact=nombre).exists():\n" ` | Comprueba si existe alguna coincidencia. |
| 165 | ` " return ResultadoAlimentacionV2(\n" ` | Invoca ` ResultadoAlimentacionV2 ` con los argumentos indicados. |
| 166 | ` " exito=False,\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 167 | ` " mensaje='Ese alimento ya existe. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 168 | ` "Selecciónalo para registrar una entrada.',\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 169 | ` " )\n\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 170 | ` ) ` | Delimita la estructura de la instrucción de la línea 162. |
| 172 | ` intento = next( ` | Asigna el resultado de ` next ` a ` intento `. |
| 173 | ` ( ` | Delimita la estructura de la instrucción de la línea 172. |
| 174 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 172. |
| 175 | ` for nodo in crear.body ` | Recorre los elementos según ` nodo in crear.body `. |
| 176 | ` if isinstance(nodo, ast.Try) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.Try) `. |
| 177 | ` ), ` | Delimita la estructura de la instrucción de la línea 172. |
| 178 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 172. |
| 179 | ` ) ` | Delimita la estructura de la instrucción de la línea 172. |
| 181 | ` if intento is None: ` | Ejecuta esta rama si se cumple ` intento is None `. |
| 182 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 183 | ` "ERROR: No se encontró el bloque de registro." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró el bloque de registro." `. |
| 184 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 186 | ` lineas = alimentos.splitlines(keepends=True) ` | Asigna ` alimentos.splitlines(keepends=True) ` a ` lineas `. |
| 187 | ` lineas.insert(intento.lineno - 1, bloque) ` | Invoca ` lineas.insert ` con los argumentos indicados. |
| 189 | ` alimentos = "".join(lineas) ` | Asigna ` ''.join(lineas) ` a ` alimentos `. |
| 192 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 193 | ` # 4. MOSTRAR MENSAJE AMIGABLE AL DETECTAR DUPLICADOS ` | Comentario que describe ` 4. MOSTRAR MENSAJE AMIGABLE AL DETECTAR DUPLICADOS `. |
| 194 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 196 | ` arbol = ast.parse(alimentos) ` | Asigna ` ast.parse(alimentos) ` a ` arbol `. |
| 198 | ` auxiliar = next( ` | Asigna el resultado de ` next ` a ` auxiliar `. |
| 199 | ` ( ` | Delimita la estructura de la instrucción de la línea 198. |
| 200 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 198. |
| 201 | ` for nodo in arbol.body ` | Recorre los elementos según ` nodo in arbol.body `. |
| 202 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 203 | ` isinstance(nodo, ast.FunctionDef) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 204 | ` and nodo.name == "_resultado_error" ` | Aporta un valor o parte de la instrucción iniciada en la línea 198. |
| 205 | ` ) ` | Delimita la estructura de la instrucción de la línea 198. |
| 206 | ` ), ` | Delimita la estructura de la instrucción de la línea 198. |
| 207 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 198. |
| 208 | ` ) ` | Delimita la estructura de la instrucción de la línea 198. |
| 210 | ` if auxiliar is None: ` | Ejecuta esta rama si se cumple ` auxiliar is None `. |
| 211 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 212 | ` "ERROR: No se encontró _resultado_error." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró _resultado_error." `. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 211. |
| 215 | ` segmento = ast.get_source_segment(alimentos, auxiliar) or "" ` | Asigna ` ast.get_source_segment(alimentos, auxiliar) or '' ` a ` segmento `. |
| 217 | ` if "alimento_nombre_ci_unico" not in segmento: ` | Ejecuta esta rama si se cumple ` 'alimento_nombre_ci_unico' not in segmento `. |
| 218 | ` bloque = ( ` | Asigna un texto de varias líneas a ` bloque `. |
| 219 | ` " if any('alimento_nombre_ci_unico' in str(m) " ` | Invoca ` any ` con los argumentos indicados. |
| 220 | ` "for m in error.messages):\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 218. |
| 221 | ` " return ResultadoAlimentacionV2(\n" ` | Invoca ` ResultadoAlimentacionV2 ` con los argumentos indicados. |
| 222 | ` " exito=False,\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 218. |
| 223 | ` " mensaje='Ese alimento ya existe. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 218. |
| 224 | ` "Selecciónalo en Bodega.',\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 218. |
| 225 | ` " )\n\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 218. |
| 226 | ` ) ` | Delimita la estructura de la instrucción de la línea 218. |
| 228 | ` retorno = next( ` | Asigna el resultado de ` next ` a ` retorno `. |
| 229 | ` ( ` | Delimita la estructura de la instrucción de la línea 228. |
| 230 | ` nodo ` | Aporta un valor o parte de la instrucción iniciada en la línea 228. |
| 231 | ` for nodo in auxiliar.body ` | Recorre los elementos según ` nodo in auxiliar.body `. |
| 232 | ` if isinstance(nodo, ast.Return) ` | Decide si ejecuta la rama según ` isinstance(nodo, ast.Return) `. |
| 233 | ` ), ` | Delimita la estructura de la instrucción de la línea 228. |
| 234 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 228. |
| 235 | ` ) ` | Delimita la estructura de la instrucción de la línea 228. |
| 237 | ` if retorno is None: ` | Ejecuta esta rama si se cumple ` retorno is None `. |
| 238 | ` raise SystemExit( ` | Lanza la excepción el resultado de ` SystemExit `. |
| 239 | ` "ERROR: No se encontró el resultado de error." ` | Especifica el valor o tipo de ` ERROR ` mediante ` No se encontró el resultado de error." `. |
| 240 | ` ) ` | Delimita la estructura de la instrucción de la línea 238. |
| 242 | ` lineas = alimentos.splitlines(keepends=True) ` | Asigna ` alimentos.splitlines(keepends=True) ` a ` lineas `. |
| 243 | ` lineas.insert(retorno.lineno - 1, bloque) ` | Invoca ` lineas.insert ` con los argumentos indicados. |
| 245 | ` alimentos = "".join(lineas) ` | Asigna ` ''.join(lineas) ` a ` alimentos `. |
| 248 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 249 | ` # 5. VALIDAR SINTAXIS ANTES DE MODIFICAR LOS ARCHIVOS ` | Comentario que describe ` 5. VALIDAR SINTAXIS ANTES DE MODIFICAR LOS ARCHIVOS `. |
| 250 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 252 | ` compile(schema, str(archivo_schema), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 253 | ` compile(alimentos, str(archivo_alimentos), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 256 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 257 | ` # 6. HACER RESPALDOS AUTOMATICOS ` | Comentario que describe ` 6. HACER RESPALDOS AUTOMATICOS `. |
| 258 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 260 | ` for archivo in (archivo_schema, archivo_alimentos): ` | Recorre ` (archivo_schema, archivo_alimentos) ` y asigna cada elemento a ` archivo `. |
| 261 | ` respaldo = archivo.with_name( ` | Asigna el resultado de ` archivo.with_name ` a ` respaldo `. |
| 262 | ` archivo.name + ".bak_alimentacion" ` | Aporta un valor o parte de la instrucción iniciada en la línea 261. |
| 263 | ` ) ` | Delimita la estructura de la instrucción de la línea 261. |
| 265 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 266 | ` shutil.copy2(archivo, respaldo) ` | Invoca ` shutil.copy2 ` con los argumentos indicados. |
| 269 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 270 | ` # 7. APLICAR CORRECCIONES ` | Comentario que describe ` 7. APLICAR CORRECCIONES `. |
| 271 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 273 | ` archivo_schema.write_text( ` | Invoca ` archivo_schema.write_text ` con los argumentos indicados. |
| 274 | ` schema, ` | Aporta un valor o parte de la instrucción iniciada en la línea 273. |
| 275 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 276 | ` ) ` | Delimita la estructura de la instrucción de la línea 273. |
| 278 | ` archivo_alimentos.write_text( ` | Invoca ` archivo_alimentos.write_text ` con los argumentos indicados. |
| 279 | ` alimentos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 278. |
| 280 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 281 | ` ) ` | Delimita la estructura de la instrucción de la línea 278. |
| 284 | ` print("=" * 55) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 285 | ` print("BOVIMEC V2 - CORRECCION FINALIZADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 286 | ` print("=" * 55) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 287 | ` print("OK - Query incluye consultas de Alimentacion.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 288 | ` print("OK - Mutation incluye operaciones de Alimentacion.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 289 | ` print("OK - Resultados Strawberry corregidos.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 290 | ` print("OK - Validacion de alimentos duplicados corregida.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 291 | ` print("OK - Respaldos creados.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 292 | ` print("No se modifico ninguna tabla de PostgreSQL.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 293 | ` print("=" * 55) ` | Solicita la impresión del documento cuando el receptor es la ventana. |
