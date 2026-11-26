# backend/actualizar_schema_aprobacion.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/actualizar_schema_aprobacion.py)

119 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 3 | ` import ast ` | Importa ` ast `. |
| 5 | ` RUTA = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` RUTA `. |
| 6 | ` RESPALDO = Path("config/schema_respaldo_aprobacion.txt") ` | Asigna ` Path('config/schema_respaldo_aprobacion.txt') ` a ` RESPALDO `. |
| 9 | ` def insertar_antes(texto, marcador, contenido): ` | Define la función ` insertar_antes ` con los parámetros ` texto, marcador, contenido `. |
| 10 | ` if texto.count(marcador) != 1: ` | Ejecuta esta rama si se cumple ` texto.count(marcador) != 1 `. |
| 11 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 12 | ` f"No se encontro un marcador unico:\n{marcador}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 13 | ` ) ` | Delimita la estructura de la instrucción de la línea 11. |
| 15 | ` return texto.replace( ` | Devuelve el resultado de ` texto.replace ` al llamador. |
| 16 | ` marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` contenido + marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 18 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 22 | ` def actualizar(): ` | Define la función ` actualizar `. |
| 23 | ` if not RUTA.exists(): ` | Ejecuta esta rama si se cumple ` not RUTA.exists() `. |
| 24 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 25 | ` "No existe config/schema.py." ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 26 | ` ) ` | Delimita la estructura de la instrucción de la línea 24. |
| 28 | ` original = RUTA.read_text(encoding="utf-8") ` | Asigna ` RUTA.read_text(encoding='utf-8') ` a ` original `. |
| 30 | ` if "def aprobar_solicitud_compra(" in original: ` | Ejecuta esta rama si se cumple ` 'def aprobar_solicitud_compra(' in original `. |
| 31 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 32 | ` "La aprobacion ya esta incorporada en GraphQL." ` | Aporta un valor o parte de la instrucción iniciada en la línea 31. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 35 | ` if RESPALDO.exists(): ` | Ejecuta esta rama si se cumple ` RESPALDO.exists() `. |
| 36 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 37 | ` "El archivo de respaldo ya existe. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 38 | ` "No se sobrescribira." ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 39 | ` ) ` | Delimita la estructura de la instrucción de la línea 36. |
| 41 | ` codigo = original ` | Asigna ` original ` a ` codigo `. |
| 43 | ` # ====================================== ` | Comentario o separador visual del código. |
| 44 | ` # 1. IMPORTAR SERVICIO ` | Comentario que describe ` 1. IMPORTAR SERVICIO `. |
| 45 | ` # ====================================== ` | Comentario o separador visual del código. |
| 47 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 48 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 49 | ` "from compradores.models import Comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 50 | ` """from comercial.aprobacion_services import ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 51 | ` aprobar_solicitud_compra as servicio_aprobar_solicitud, ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 52 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 54 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 57 | ` # ====================================== ` | Comentario o separador visual del código. |
| 58 | ` # 2. AGREGAR INPUT ` | Comentario que describe ` 2. AGREGAR INPUT `. |
| 59 | ` # ====================================== ` | Comentario o separador visual del código. |
| 61 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 62 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 63 | ` "@strawberry.input\nclass RegistroGanadoInput:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 64 | ` """# ========================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 65 | ` # APROBACION DE SOLICITUDES ` | Comentario que describe ` APROBACION DE SOLICITUDES `. |
| 66 | ` # ========================================== ` | Comentario o separador visual del código. |
| 68 | ` @strawberry.input ` | Aplica ` @strawberry.input ` como decorador a la siguiente declaración. |
| 69 | ` class AprobarSolicitudCompraInput: ` | Declara una clase con el nombre ` AprobarSolicitudCompraInput `. |
| 70 | ` solicitud_id: int ` | Especifica el valor o tipo de ` solicitud_id ` mediante ` int `. |
| 71 | ` fecha_vencimiento: datetime ` | Especifica el valor o tipo de ` fecha_vencimiento ` mediante ` datetime `. |
| 72 | ` observacion: str = "" ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 75 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 76 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 78 | ` # ====================================== ` | Comentario o separador visual del código. |
| 79 | ` # 3. AGREGAR MUTACION ` | Comentario que describe ` 3. AGREGAR MUTACION `. |
| 80 | ` # ====================================== ` | Comentario o separador visual del código. |
| 82 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 83 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 84 | ` " @strawberry.mutation\n def crear_comprador(", ` | Invoca ` crear_comprador ` con los argumentos indicados. |
| 85 | ` """ # ====================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 86 | ` # APROBAR SOLICITUD Y GENERAR RESERVA ` | Comentario que describe ` APROBAR SOLICITUD Y GENERAR RESERVA `. |
| 87 | ` # ====================================== ` | Comentario o separador visual del código. |
| 89 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 90 | ` def aprobar_solicitud_compra( ` | Define la función ` aprobar_solicitud_compra `. |
| 91 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 92 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 93 | ` datos: AprobarSolicitudCompraInput, ` | Especifica el valor o tipo de ` datos ` mediante ` AprobarSolicitudCompraInput `. |
| 94 | ` ) -> GestionReservaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 96 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 98 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 99 | ` reserva = servicio_aprobar_solicitud( ` | Asigna o pasa ` servicio_aprobar_solicitud( ` al nombre ` reserva `. |
| 100 | ` solicitud_id=datos.solicitud_id, ` | Asigna o pasa ` datos.solicitud_id ` al nombre ` solicitud_id `. |
| 101 | ` fecha_vencimiento=datos.fecha_vencimiento, ` | Asigna o pasa ` datos.fecha_vencimiento ` al nombre ` fecha_vencimiento `. |
| 102 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 103 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 106 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 107 | ` return GestionReservaResultado( ` | Devuelve ` GestionReservaResultado( ` al llamador. |
| 108 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 109 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 110 | ` reserva_id=None, ` | Asigna o pasa ` None ` al nombre ` reserva_id `. |
| 111 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 113 | ` return GestionReservaResultado( ` | Devuelve ` GestionReservaResultado( ` al llamador. |
| 114 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 115 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 116 | ` "Solicitud aprobada y reserva " ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 117 | ` "generada correctamente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 118 | ` ), ` | Delimita la estructura de la instrucción de la línea 82. |
| 119 | ` reserva_id=reserva.pk, ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 122 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 123 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 125 | ` # ====================================== ` | Comentario o separador visual del código. |
| 126 | ` # 4. VALIDAR ANTES DE GUARDAR ` | Comentario que describe ` 4. VALIDAR ANTES DE GUARDAR `. |
| 127 | ` # ====================================== ` | Comentario o separador visual del código. |
| 129 | ` ast.parse(codigo, filename=str(RUTA)) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 131 | ` compile( ` | Invoca ` compile ` con los argumentos indicados. |
| 132 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` str(RUTA), ` | Invoca ` str ` con los argumentos indicados. |
| 134 | ` "exec", ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 137 | ` # Crear respaldo solo despues de validar ` | Comentario que describe ` Crear respaldo solo despues de validar `. |
| 138 | ` RESPALDO.write_text( ` | Invoca ` RESPALDO.write_text ` con los argumentos indicados. |
| 139 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 140 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 141 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 143 | ` RUTA.write_text( ` | Invoca ` RUTA.write_text ` con los argumentos indicados. |
| 144 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 145 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 143. |
| 148 | ` print("APROBACION GRAPHQL INCORPORADA") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 149 | ` print("Respaldo creado correctamente.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 150 | ` print("Modulos anteriores conservados.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 153 | ` if __name__ == "__main__": ` | Ejecuta esta rama si se cumple ` __name__ == '__main__' `. |
| 154 | ` actualizar() ` | Invoca ` actualizar ` con los argumentos indicados. |
