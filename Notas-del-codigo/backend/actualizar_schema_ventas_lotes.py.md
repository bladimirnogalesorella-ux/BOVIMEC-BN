# backend/actualizar_schema_ventas_lotes.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/actualizar_schema_ventas_lotes.py)

161 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 3 | ` import ast ` | Importa ` ast `. |
| 5 | ` # ========================================== ` | Comentario o separador visual del código. |
| 6 | ` # BOVIMEC - INTEGRACION GRAPHQL VENTAS LOTES ` | Comentario que describe ` BOVIMEC - INTEGRACION GRAPHQL VENTAS LOTES `. |
| 7 | ` # ========================================== ` | Comentario o separador visual del código. |
| 9 | ` RUTA = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` RUTA `. |
| 11 | ` RESPALDO = Path( ` | Asigna el resultado de ` Path ` a ` RESPALDO `. |
| 12 | ` "config/schema_respaldo_ventas_lotes.txt" ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 13 | ` ) ` | Delimita la estructura de la instrucción de la línea 11. |
| 16 | ` # ========================================== ` | Comentario o separador visual del código. |
| 17 | ` # NUEVA IMPORTACION ` | Comentario que describe ` NUEVA IMPORTACION `. |
| 18 | ` # ========================================== ` | Comentario o separador visual del código. |
| 20 | ` IMPORTACION = """from comercial.ventas_lotes_services import ( ` | Asigna un texto de varias líneas a ` IMPORTACION `. |
| 21 | ` registrar_venta_lote_pendiente as servicio_registrar_venta_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 22 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 24 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 27 | ` # ========================================== ` | Comentario o separador visual del código. |
| 28 | ` # NUEVO INPUT GRAPHQL ` | Comentario que describe ` NUEVO INPUT GRAPHQL `. |
| 29 | ` # ========================================== ` | Comentario o separador visual del código. |
| 31 | ` NUEVO_INPUT = """@strawberry.input ` | Asigna un texto de varias líneas a ` NUEVO_INPUT `. |
| 32 | ` class RegistrarVentaLoteInput: ` | Declara una clase con el nombre ` RegistrarVentaLoteInput `. |
| 33 | ` lote_id: int ` | Especifica el valor o tipo de ` lote_id ` mediante ` int `. |
| 34 | ` comprador_id: int ` | Especifica el valor o tipo de ` comprador_id ` mediante ` int `. |
| 35 | ` ganado_ids: List[int] \| None = None ` | Especifica el valor o tipo de ` ganado_ids ` mediante ` List[int] \| None = None `. |
| 36 | ` precio_total_negociado: str \| None = None ` | Especifica el valor o tipo de ` precio_total_negociado ` mediante ` str \| None = None `. |
| 37 | ` observacion: str = "" ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 40 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 31. |
| 43 | ` # ========================================== ` | Comentario o separador visual del código. |
| 44 | ` # NUEVA MUTACION ` | Comentario que describe ` NUEVA MUTACION `. |
| 45 | ` # ========================================== ` | Comentario o separador visual del código. |
| 47 | ` NUEVA_MUTACION = """ # ====================================== ` | Asigna un texto de varias líneas a ` NUEVA_MUTACION `. |
| 48 | ` # REGISTRAR VENTA POR LOTE ` | Comentario que describe ` REGISTRAR VENTA POR LOTE `. |
| 49 | ` # ====================================== ` | Comentario o separador visual del código. |
| 51 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 52 | ` def registrar_venta_lote_pendiente( ` | Define la función ` registrar_venta_lote_pendiente `. |
| 53 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 54 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 55 | ` datos: RegistrarVentaLoteInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistrarVentaLoteInput `. |
| 56 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 58 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 60 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 61 | ` venta = servicio_registrar_venta_lote( ` | Asigna o pasa ` servicio_registrar_venta_lote( ` al nombre ` venta `. |
| 62 | ` lote_id=datos.lote_id, ` | Asigna o pasa ` datos.lote_id ` al nombre ` lote_id `. |
| 63 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 64 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 65 | ` ganado_ids=datos.ganado_ids, ` | Asigna o pasa ` datos.ganado_ids ` al nombre ` ganado_ids `. |
| 66 | ` precio_total_negociado=( ` | Asigna o pasa ` ( ` al nombre ` precio_total_negociado `. |
| 67 | ` datos.precio_total_negociado ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 68 | ` ), ` | Delimita la estructura de la instrucción de la línea 47. |
| 69 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 72 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 73 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 74 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 75 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 76 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 79 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 80 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 81 | ` mensaje="Venta por lote registrada correctamente.", ` | Asigna o pasa ` "Venta por lote registrada correctamente." ` al nombre ` mensaje `. |
| 82 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 83 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 85 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 88 | ` # ========================================== ` | Comentario o separador visual del código. |
| 89 | ` # INSERTAR EN POSICION SEGURA ` | Comentario que describe ` INSERTAR EN POSICION SEGURA `. |
| 90 | ` # ========================================== ` | Comentario o separador visual del código. |
| 92 | ` def insertar_unico(codigo, marcador, contenido): ` | Define la función ` insertar_unico ` con los parámetros ` codigo, marcador, contenido `. |
| 93 | ` cantidad = codigo.count(marcador) ` | Asigna ` codigo.count(marcador) ` a ` cantidad `. |
| 95 | ` if cantidad != 1: ` | Ejecuta esta rama si se cumple ` cantidad != 1 `. |
| 96 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 97 | ` "No se encontró una posición única " ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 98 | ` f"para insertar código. Coincidencias: {cantidad}\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 99 | ` f"Marcador: {marcador}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 100 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 102 | ` return codigo.replace( ` | Devuelve el resultado de ` codigo.replace ` al llamador. |
| 103 | ` marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 104 | ` contenido + marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 105 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 109 | ` # ========================================== ` | Comentario o separador visual del código. |
| 110 | ` # ACTUALIZAR ESQUEMA ` | Comentario que describe ` ACTUALIZAR ESQUEMA `. |
| 111 | ` # ========================================== ` | Comentario o separador visual del código. |
| 113 | ` def actualizar(): ` | Define la función ` actualizar `. |
| 115 | ` if not RUTA.exists(): ` | Ejecuta esta rama si se cumple ` not RUTA.exists() `. |
| 116 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 117 | ` "No existe config/schema.py." ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 116. |
| 120 | ` original = RUTA.read_text( ` | Asigna el resultado de ` RUTA.read_text ` a ` original `. |
| 121 | ` encoding="utf-8" ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 124 | ` codigo = original.replace( ` | Asigna el resultado de ` original.replace ` a ` codigo `. |
| 125 | ` "\r\n", ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 126 | ` "\n", ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 129 | ` # Evitar duplicar la operación. ` | Comentario que describe ` Evitar duplicar la operación. `. |
| 131 | ` if ( ` | Ejecuta esta rama si se cumple ` 'def registrar_venta_lote_pendiente(' in codigo `. |
| 132 | ` "def registrar_venta_lote_pendiente(" ` | Invoca ` registrar_venta_lote_pendiente ` con los argumentos indicados. |
| 133 | ` in codigo ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 134 | ` ): ` | Delimita la estructura de la instrucción de la línea 131. |
| 135 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 136 | ` "La operación de ventas por lotes " ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` "ya existe. No se modificó el archivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 139 | ` return ` | Termina la función sin devolver un valor explícito. |
| 141 | ` if RESPALDO.exists(): ` | Ejecuta esta rama si se cumple ` RESPALDO.exists() `. |
| 142 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 143 | ` "Ya existe un respaldo con ese nombre. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 144 | ` "No se sobrescribirá." ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 147 | ` # 1. Agregar importación. ` | Comentario que describe ` 1. Agregar importación. `. |
| 149 | ` codigo = insertar_unico( ` | Asigna el resultado de ` insertar_unico ` a ` codigo `. |
| 150 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 149. |
| 151 | ` "from comercial.ventas_services import (", ` | Aporta un valor o parte de la instrucción iniciada en la línea 149. |
| 152 | ` IMPORTACION, ` | Aporta un valor o parte de la instrucción iniciada en la línea 149. |
| 153 | ` ) ` | Delimita la estructura de la instrucción de la línea 149. |
| 155 | ` # 2. Agregar entrada GraphQL. ` | Comentario que describe ` 2. Agregar entrada GraphQL. `. |
| 157 | ` codigo = insertar_unico( ` | Asigna el resultado de ` insertar_unico ` a ` codigo `. |
| 158 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 159 | ` "@strawberry.input\nclass CancelarVentaInput:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 160 | ` NUEVO_INPUT, ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 161 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 163 | ` # 3. Agregar mutación. ` | Comentario que describe ` 3. Agregar mutación. `. |
| 165 | ` codigo = insertar_unico( ` | Asigna el resultado de ` insertar_unico ` a ` codigo `. |
| 166 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 167 | ` ( ` | Delimita la estructura de la instrucción de la línea 165. |
| 168 | ` " @strawberry.mutation\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 169 | ` " def confirmar_venta_administrativa(" ` | Invoca ` confirmar_venta_administrativa ` con los argumentos indicados. |
| 170 | ` ), ` | Delimita la estructura de la instrucción de la línea 165. |
| 171 | ` NUEVA_MUTACION, ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 165. |
| 174 | ` # 4. Comprobar sintaxis antes de guardar. ` | Comentario que describe ` 4. Comprobar sintaxis antes de guardar. `. |
| 176 | ` ast.parse( ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 177 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 178 | ` filename=str(RUTA), ` | Asigna o pasa ` str(RUTA) ` al nombre ` filename `. |
| 179 | ` ) ` | Delimita la estructura de la instrucción de la línea 176. |
| 181 | ` compile( ` | Invoca ` compile ` con los argumentos indicados. |
| 182 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 183 | ` str(RUTA), ` | Invoca ` str ` con los argumentos indicados. |
| 184 | ` "exec", ` | Aporta un valor o parte de la instrucción iniciada en la línea 181. |
| 185 | ` ) ` | Delimita la estructura de la instrucción de la línea 181. |
| 187 | ` # 5. Crear respaldo. ` | Comentario que describe ` 5. Crear respaldo. `. |
| 189 | ` RESPALDO.write_text( ` | Invoca ` RESPALDO.write_text ` con los argumentos indicados. |
| 190 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 189. |
| 191 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 192 | ` ) ` | Delimita la estructura de la instrucción de la línea 189. |
| 194 | ` # 6. Guardar esquema actualizado. ` | Comentario que describe ` 6. Guardar esquema actualizado. `. |
| 196 | ` RUTA.write_text( ` | Invoca ` RUTA.write_text ` con los argumentos indicados. |
| 197 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 196. |
| 198 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 199 | ` ) ` | Delimita la estructura de la instrucción de la línea 196. |
| 201 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 202 | ` "VENTAS POR LOTES INCORPORADAS A GRAPHQL" ` | Aporta un valor o parte de la instrucción iniciada en la línea 201. |
| 203 | ` ) ` | Delimita la estructura de la instrucción de la línea 201. |
| 204 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 205 | ` "Respaldo creado correctamente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 206 | ` ) ` | Delimita la estructura de la instrucción de la línea 204. |
| 207 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 208 | ` "Operaciones anteriores conservadas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 207. |
| 209 | ` ) ` | Delimita la estructura de la instrucción de la línea 207. |
| 212 | ` if __name__ == "__main__": ` | Ejecuta esta rama si se cumple ` __name__ == '__main__' `. |
| 213 | ` actualizar() ` | Invoca ` actualizar ` con los argumentos indicados. |
