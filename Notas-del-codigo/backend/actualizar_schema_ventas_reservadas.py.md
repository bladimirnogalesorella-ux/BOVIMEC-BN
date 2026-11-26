# backend/actualizar_schema_ventas_reservadas.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/actualizar_schema_ventas_reservadas.py)

127 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 3 | ` import ast ` | Importa ` ast `. |
| 5 | ` RUTA = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` RUTA `. |
| 6 | ` RESPALDO = Path("config/schema_respaldo_ventas_reservadas.txt") ` | Asigna ` Path('config/schema_respaldo_ventas_reservadas.txt') ` a ` RESPALDO `. |
| 8 | ` MARCADOR = ( ` | Asigna un texto de varias líneas a ` MARCADOR `. |
| 9 | ` " @strawberry.mutation\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 10 | ` " def confirmar_venta_administrativa(" ` | Invoca ` confirmar_venta_administrativa ` con los argumentos indicados. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 8. |
| 13 | ` IMPORTACION_EXISTENTE = ( ` | Asigna ` ' registrar_venta_pendiente as servicio_registrar_venta,' ` a ` IMPORTACION_EXISTENTE `. |
| 14 | ` " registrar_venta_pendiente as servicio_registrar_venta," ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 17 | ` INPUT_EXISTENTE = ( ` | Asigna un texto de varias líneas a ` INPUT_EXISTENTE `. |
| 18 | ` "@strawberry.input\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 19 | ` "class RegistrarVentaInput:" ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 17. |
| 22 | ` NUEVO_INPUT = """@strawberry.input ` | Asigna un texto de varias líneas a ` NUEVO_INPUT `. |
| 23 | ` class RegistrarVentaReservadaInput: ` | Declara una clase con el nombre ` RegistrarVentaReservadaInput `. |
| 24 | ` reserva_id: int ` | Especifica el valor o tipo de ` reserva_id ` mediante ` int `. |
| 25 | ` detalles: List[DetalleVentaInput] ` | Especifica el valor o tipo de ` detalles ` mediante ` List[DetalleVentaInput] `. |
| 26 | ` observacion: str = "" ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 29 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 31 | ` NUEVA_MUTACION = """ # ====================================== ` | Asigna un texto de varias líneas a ` NUEVA_MUTACION `. |
| 32 | ` # REGISTRAR VENTA DESDE RESERVA ` | Comentario que describe ` REGISTRAR VENTA DESDE RESERVA `. |
| 33 | ` # ====================================== ` | Comentario o separador visual del código. |
| 35 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 36 | ` def registrar_venta_reservada( ` | Define la función ` registrar_venta_reservada `. |
| 37 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 31. |
| 38 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 39 | ` datos: RegistrarVentaReservadaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistrarVentaReservadaInput `. |
| 40 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 31. |
| 42 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 44 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 45 | ` venta = servicio_registrar_venta_reservada( ` | Asigna o pasa ` servicio_registrar_venta_reservada( ` al nombre ` venta `. |
| 46 | ` reserva_id=datos.reserva_id, ` | Asigna o pasa ` datos.reserva_id ` al nombre ` reserva_id `. |
| 47 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 48 | ` { ` | Delimita la estructura de la instrucción de la línea 31. |
| 49 | ` "ganado_id": detalle.ganado_id, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` detalle.ganado_id `. |
| 50 | ` "precio_venta": detalle.precio_venta, ` | Especifica el valor o tipo de ` precio_venta ` mediante ` detalle.precio_venta `. |
| 51 | ` } ` | Delimita la estructura de la instrucción de la línea 31. |
| 52 | ` for detalle in datos.detalles ` | Recorre los elementos según ` detalle in datos.detalles `. |
| 53 | ` ], ` | Delimita la estructura de la instrucción de la línea 31. |
| 54 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 55 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 58 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 59 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 60 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 61 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 62 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 65 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 66 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 67 | ` mensaje="Venta reservada registrada correctamente.", ` | Asigna o pasa ` "Venta reservada registrada correctamente." ` al nombre ` mensaje `. |
| 68 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 71 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 31. |
| 74 | ` def insertar_unico(codigo, marcador, contenido): ` | Define la función ` insertar_unico ` con los parámetros ` codigo, marcador, contenido `. |
| 75 | ` cantidad = codigo.count(marcador) ` | Asigna ` codigo.count(marcador) ` a ` cantidad `. |
| 77 | ` if cantidad != 1: ` | Ejecuta esta rama si se cumple ` cantidad != 1 `. |
| 78 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 79 | ` f"Marcador encontrado {cantidad} veces: {marcador}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 78. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 78. |
| 82 | ` return codigo.replace( ` | Devuelve el resultado de ` codigo.replace ` al llamador. |
| 83 | ` marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 84 | ` contenido + marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 85 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 89 | ` def actualizar(): ` | Define la función ` actualizar `. |
| 90 | ` if not RUTA.exists(): ` | Ejecuta esta rama si se cumple ` not RUTA.exists() `. |
| 91 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 92 | ` "No existe config/schema.py." ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 93 | ` ) ` | Delimita la estructura de la instrucción de la línea 91. |
| 95 | ` original = RUTA.read_text(encoding="utf-8") ` | Asigna ` RUTA.read_text(encoding='utf-8') ` a ` original `. |
| 97 | ` if "def registrar_venta_reservada(" in original: ` | Ejecuta esta rama si se cumple ` 'def registrar_venta_reservada(' in original `. |
| 98 | ` print("La mutación ya existe. No se modificó el archivo.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 99 | ` return ` | Termina la función sin devolver un valor explícito. |
| 101 | ` if RESPALDO.exists(): ` | Ejecuta esta rama si se cumple ` RESPALDO.exists() `. |
| 102 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 103 | ` "Ya existe un respaldo con ese nombre. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 104 | ` "No se sobrescribirá." ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 107 | ` codigo = original.replace( ` | Asigna el resultado de ` original.replace ` a ` codigo `. |
| 108 | ` "\r\n", "\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 107. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 111 | ` # 1. Importar el nuevo servicio. ` | Comentario que describe ` 1. Importar el nuevo servicio. `. |
| 112 | ` codigo = insertar_unico( ` | Asigna el resultado de ` insertar_unico ` a ` codigo `. |
| 113 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 114 | ` IMPORTACION_EXISTENTE, ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 115 | ` ( ` | Delimita la estructura de la instrucción de la línea 112. |
| 116 | ` " registrar_venta_reservada " ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 117 | ` "as servicio_registrar_venta_reservada,\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 118 | ` ), ` | Delimita la estructura de la instrucción de la línea 112. |
| 119 | ` ) ` | Delimita la estructura de la instrucción de la línea 112. |
| 121 | ` # 2. Insertar el tipo de entrada. ` | Comentario que describe ` 2. Insertar el tipo de entrada. `. |
| 122 | ` # DetalleVentaInput debe estar definido antes. ` | Comentario que describe ` DetalleVentaInput debe estar definido antes. `. |
| 123 | ` marcador_input = ( ` | Asigna un texto de varias líneas a ` marcador_input `. |
| 124 | ` "@strawberry.input\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 125 | ` "class CancelarVentaInput:" ` | Aporta un valor o parte de la instrucción iniciada en la línea 123. |
| 126 | ` ) ` | Delimita la estructura de la instrucción de la línea 123. |
| 128 | ` codigo = insertar_unico( ` | Asigna el resultado de ` insertar_unico ` a ` codigo `. |
| 129 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 130 | ` marcador_input, ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 131 | ` NUEVO_INPUT, ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 132 | ` ) ` | Delimita la estructura de la instrucción de la línea 128. |
| 134 | ` # 3. Agregar la mutación. ` | Comentario que describe ` 3. Agregar la mutación. `. |
| 135 | ` codigo = insertar_unico( ` | Asigna el resultado de ` insertar_unico ` a ` codigo `. |
| 136 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` MARCADOR, ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 138 | ` NUEVA_MUTACION, ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 139 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 141 | ` # 4. Validar sintaxis. ` | Comentario que describe ` 4. Validar sintaxis. `. |
| 142 | ` ast.parse(codigo, filename=str(RUTA)) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 143 | ` compile(codigo, str(RUTA), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 145 | ` # 5. Respaldar y guardar. ` | Comentario que describe ` 5. Respaldar y guardar. `. |
| 146 | ` RESPALDO.write_text( ` | Invoca ` RESPALDO.write_text ` con los argumentos indicados. |
| 147 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 146. |
| 148 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 149 | ` ) ` | Delimita la estructura de la instrucción de la línea 146. |
| 151 | ` RUTA.write_text( ` | Invoca ` RUTA.write_text ` con los argumentos indicados. |
| 152 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 153 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 154 | ` ) ` | Delimita la estructura de la instrucción de la línea 151. |
| 156 | ` print("MUTACIÓN DE VENTAS RESERVADAS AGREGADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 157 | ` print("Respaldo creado correctamente.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 158 | ` print("Operaciones anteriores conservadas.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 161 | ` if __name__ == "__main__": ` | Ejecuta esta rama si se cumple ` __name__ == '__main__' `. |
| 162 | ` actualizar() ` | Invoca ` actualizar ` con los argumentos indicados. |
