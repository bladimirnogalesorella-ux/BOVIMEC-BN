# backend/compradores/services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/compradores/services.py)

208 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 3 | ` from django.core.validators import validate_email ` | Importa ` validate_email ` desde ` django.core.validators `. |
| 4 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 6 | ` from .models import Comprador ` | Importa ` Comprador ` desde ` .models `. |
| 9 | ` # ========================================== ` | Comentario o separador visual del código. |
| 10 | ` # VALIDACIONES DE COMPRADORES ` | Comentario que describe ` VALIDACIONES DE COMPRADORES `. |
| 11 | ` # ========================================== ` | Comentario o separador visual del código. |
| 13 | ` def limpiar_texto(valor): ` | Define la función ` limpiar_texto ` con los parámetros ` valor `. |
| 14 | ` return (valor or "").strip() ` | Devuelve ` (valor or '').strip() ` al llamador. |
| 17 | ` def validar_datos_comprador( ` | Define la función ` validar_datos_comprador ` con los parámetros ` nombres, apellidos, telefono, email, direccion, ci_nit, estado, comprador_id `. |
| 18 | ` nombres, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 19 | ` apellidos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 20 | ` telefono, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 21 | ` email="", ` | Asigna o pasa ` "" ` al nombre ` email `. |
| 22 | ` direccion="", ` | Asigna o pasa ` "" ` al nombre ` direccion `. |
| 23 | ` ci_nit=None, ` | Asigna o pasa ` None ` al nombre ` ci_nit `. |
| 24 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 25 | ` comprador_id=None, ` | Asigna o pasa ` None ` al nombre ` comprador_id `. |
| 26 | ` ): ` | Delimita la estructura de la instrucción de la línea 17. |
| 27 | ` nombres = limpiar_texto(nombres) ` | Asigna ` limpiar_texto(nombres) ` a ` nombres `. |
| 28 | ` apellidos = limpiar_texto(apellidos) ` | Asigna ` limpiar_texto(apellidos) ` a ` apellidos `. |
| 29 | ` telefono = limpiar_texto(telefono) ` | Asigna ` limpiar_texto(telefono) ` a ` telefono `. |
| 30 | ` email = limpiar_texto(email) ` | Asigna ` limpiar_texto(email) ` a ` email `. |
| 31 | ` direccion = limpiar_texto(direccion) ` | Asigna ` limpiar_texto(direccion) ` a ` direccion `. |
| 32 | ` ci_nit = limpiar_texto(ci_nit) or None ` | Asigna ` limpiar_texto(ci_nit) or None ` a ` ci_nit `. |
| 33 | ` estado = limpiar_texto(estado).upper() ` | Asigna ` limpiar_texto(estado).upper() ` a ` estado `. |
| 35 | ` if not nombres: ` | Ejecuta esta rama si se cumple ` not nombres `. |
| 36 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 37 | ` "Debe ingresar los nombres del comprador." ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 36. |
| 40 | ` if not apellidos: ` | Ejecuta esta rama si se cumple ` not apellidos `. |
| 41 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 42 | ` "Debe ingresar los apellidos del comprador." ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 45 | ` if not telefono: ` | Ejecuta esta rama si se cumple ` not telefono `. |
| 46 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 47 | ` "Debe ingresar un número de teléfono." ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 50 | ` if not ( ` | Ejecuta esta rama si se cumple ` not (len(telefono) == 8 and telefono.isascii() and telefono.isdigit()) `. |
| 51 | ` len(telefono) == 8 ` | Invoca ` len ` con los argumentos indicados. |
| 52 | ` and telefono.isascii() ` | Invoca ` telefono.isascii ` con los argumentos indicados. |
| 53 | ` and telefono.isdigit() ` | Invoca ` telefono.isdigit ` con los argumentos indicados. |
| 54 | ` ): ` | Delimita la estructura de la instrucción de la línea 50. |
| 55 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 56 | ` "El teléfono debe contener exactamente 8 dígitos numéricos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 55. |
| 59 | ` if email: ` | Ejecuta esta rama si se cumple ` email `. |
| 60 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 61 | ` validate_email(email) ` | Invoca ` validate_email ` con los argumentos indicados. |
| 62 | ` except ValidationError: ` | Atiende ` ValidationError `. |
| 63 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 64 | ` "El correo electrónico no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 63. |
| 67 | ` if estado not in ("ACTIVO", "INACTIVO"): ` | Ejecuta esta rama si se cumple ` estado not in ('ACTIVO', 'INACTIVO') `. |
| 68 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 69 | ` "El estado debe ser ACTIVO o INACTIVO." ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 72 | ` if ci_nit: ` | Ejecuta esta rama si se cumple ` ci_nit `. |
| 73 | ` consulta = Comprador.objects.filter(ci_nit=ci_nit) ` | Asigna ` Comprador.objects.filter(ci_nit=ci_nit) ` a ` consulta `. |
| 75 | ` if comprador_id is not None: ` | Ejecuta esta rama si se cumple ` comprador_id is not None `. |
| 76 | ` consulta = consulta.exclude(pk=comprador_id) ` | Asigna ` consulta.exclude(pk=comprador_id) ` a ` consulta `. |
| 78 | ` if consulta.exists(): ` | Ejecuta esta rama si se cumple ` consulta.exists() `. |
| 79 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 80 | ` "Ya existe un comprador registrado con ese CI/NIT." ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 81 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 83 | ` return { ` | Devuelve ` {'nombres': nombres, 'apellidos': apellidos, 'telefono': telefono, 'email': email, 'direccion': direccion, 'ci_nit': ci_nit, 'estado':… ` al llamador. |
| 84 | ` "nombres": nombres, ` | Especifica el valor o tipo de ` nombres ` mediante ` nombres `. |
| 85 | ` "apellidos": apellidos, ` | Especifica el valor o tipo de ` apellidos ` mediante ` apellidos `. |
| 86 | ` "telefono": telefono, ` | Especifica el valor o tipo de ` telefono ` mediante ` telefono `. |
| 87 | ` "email": email, ` | Especifica el valor o tipo de ` email ` mediante ` email `. |
| 88 | ` "direccion": direccion, ` | Especifica el valor o tipo de ` direccion ` mediante ` direccion `. |
| 89 | ` "ci_nit": ci_nit, ` | Especifica el valor o tipo de ` ci_nit ` mediante ` ci_nit `. |
| 90 | ` "estado": estado, ` | Especifica el valor o tipo de ` estado ` mediante ` estado `. |
| 91 | ` } ` | Delimita la estructura de la instrucción de la línea 83. |
| 94 | ` # ========================================== ` | Comentario o separador visual del código. |
| 95 | ` # REGISTRO PÚBLICO ` | Comentario que describe ` REGISTRO PÚBLICO `. |
| 96 | ` # ========================================== ` | Comentario o separador visual del código. |
| 98 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_comprador_publico `. |
| 99 | ` def registrar_comprador_publico( ` | Define la función ` registrar_comprador_publico ` con los parámetros ` nombres, apellidos, telefono, email, direccion `. |
| 100 | ` nombres, ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 101 | ` apellidos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 102 | ` telefono, ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 103 | ` email="", ` | Asigna o pasa ` "" ` al nombre ` email `. |
| 104 | ` direccion="", ` | Asigna o pasa ` "" ` al nombre ` direccion `. |
| 105 | ` ): ` | Delimita la estructura de la instrucción de la línea 99. |
| 106 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 107 | ` Registra los datos de un comprador sin crear ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 108 | ` una cuenta de usuario ni solicitar contraseña. ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 109 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 111 | ` datos = validar_datos_comprador( ` | Asigna el resultado de ` validar_datos_comprador ` a ` datos `. |
| 112 | ` nombres=nombres, ` | Asigna o pasa ` nombres ` al nombre ` nombres `. |
| 113 | ` apellidos=apellidos, ` | Asigna o pasa ` apellidos ` al nombre ` apellidos `. |
| 114 | ` telefono=telefono, ` | Asigna o pasa ` telefono ` al nombre ` telefono `. |
| 115 | ` email=email, ` | Asigna o pasa ` email ` al nombre ` email `. |
| 116 | ` direccion=direccion, ` | Asigna o pasa ` direccion ` al nombre ` direccion `. |
| 117 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 120 | ` comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` comprador `. |
| 121 | ` nombres=datos["nombres"], ` | Asigna o pasa ` datos["nombres"] ` al nombre ` nombres `. |
| 122 | ` apellidos=datos["apellidos"], ` | Asigna o pasa ` datos["apellidos"] ` al nombre ` apellidos `. |
| 123 | ` telefono=datos["telefono"], ` | Asigna o pasa ` datos["telefono"] ` al nombre ` telefono `. |
| 124 | ` email=datos["email"], ` | Asigna o pasa ` datos["email"] ` al nombre ` email `. |
| 125 | ` direccion=datos["direccion"], ` | Asigna o pasa ` datos["direccion"] ` al nombre ` direccion `. |
| 126 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 129 | ` return comprador ` | Devuelve ` comprador ` al llamador. |
| 132 | ` # ========================================== ` | Comentario o separador visual del código. |
| 133 | ` # REGISTRO ADMINISTRATIVO ` | Comentario que describe ` REGISTRO ADMINISTRATIVO `. |
| 134 | ` # ========================================== ` | Comentario o separador visual del código. |
| 136 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_comprador_administrativo `. |
| 137 | ` def registrar_comprador_administrativo( ` | Define la función ` registrar_comprador_administrativo ` con los parámetros ` nombres, apellidos, telefono, usuario, ci_nit, email, direccion, estado `. |
| 138 | ` nombres, ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 139 | ` apellidos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 140 | ` telefono, ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 141 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 142 | ` ci_nit=None, ` | Asigna o pasa ` None ` al nombre ` ci_nit `. |
| 143 | ` email="", ` | Asigna o pasa ` "" ` al nombre ` email `. |
| 144 | ` direccion="", ` | Asigna o pasa ` "" ` al nombre ` direccion `. |
| 145 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 146 | ` ): ` | Delimita la estructura de la instrucción de la línea 137. |
| 147 | ` if not ( ` | Ejecuta esta rama si se cumple ` not (usuario and usuario.is_authenticated and usuario.is_active and usuario.is_staff) `. |
| 148 | ` usuario ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 149 | ` and usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 150 | ` and usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 151 | ` and usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 152 | ` ): ` | Delimita la estructura de la instrucción de la línea 147. |
| 153 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 154 | ` "No tienes autorización para registrar compradores." ` | Aporta un valor o parte de la instrucción iniciada en la línea 153. |
| 155 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 157 | ` datos = validar_datos_comprador( ` | Asigna el resultado de ` validar_datos_comprador ` a ` datos `. |
| 158 | ` nombres=nombres, ` | Asigna o pasa ` nombres ` al nombre ` nombres `. |
| 159 | ` apellidos=apellidos, ` | Asigna o pasa ` apellidos ` al nombre ` apellidos `. |
| 160 | ` telefono=telefono, ` | Asigna o pasa ` telefono ` al nombre ` telefono `. |
| 161 | ` ci_nit=ci_nit, ` | Asigna o pasa ` ci_nit ` al nombre ` ci_nit `. |
| 162 | ` email=email, ` | Asigna o pasa ` email ` al nombre ` email `. |
| 163 | ` direccion=direccion, ` | Asigna o pasa ` direccion ` al nombre ` direccion `. |
| 164 | ` estado=estado, ` | Asigna o pasa ` estado ` al nombre ` estado `. |
| 165 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 167 | ` comprador = Comprador( ` | Asigna el resultado de ` Comprador ` a ` comprador `. |
| 168 | ` **datos ` | Aporta un valor o parte de la instrucción iniciada en la línea 167. |
| 169 | ` ) ` | Delimita la estructura de la instrucción de la línea 167. |
| 171 | ` comprador.full_clean() ` | Ejecuta la validación del modelo. |
| 172 | ` comprador.save() ` | Guarda los cambios de la instancia. |
| 174 | ` return comprador ` | Devuelve ` comprador ` al llamador. |
| 177 | ` # ========================================== ` | Comentario o separador visual del código. |
| 178 | ` # EDICIÓN ADMINISTRATIVA ` | Comentario que describe ` EDICIÓN ADMINISTRATIVA `. |
| 179 | ` # ========================================== ` | Comentario o separador visual del código. |
| 181 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` editar_comprador `. |
| 182 | ` def editar_comprador( ` | Define la función ` editar_comprador ` con los parámetros ` comprador_id, nombres, apellidos, telefono, usuario, ci_nit, email, direccion, estado `. |
| 183 | ` comprador_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 184 | ` nombres, ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 185 | ` apellidos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 186 | ` telefono, ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 187 | ` usuario, ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 188 | ` ci_nit=None, ` | Asigna o pasa ` None ` al nombre ` ci_nit `. |
| 189 | ` email="", ` | Asigna o pasa ` "" ` al nombre ` email `. |
| 190 | ` direccion="", ` | Asigna o pasa ` "" ` al nombre ` direccion `. |
| 191 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 192 | ` ): ` | Delimita la estructura de la instrucción de la línea 182. |
| 193 | ` if not ( ` | Ejecuta esta rama si se cumple ` not (usuario and usuario.is_authenticated and usuario.is_active and usuario.is_staff) `. |
| 194 | ` usuario ` | Aporta un valor o parte de la instrucción iniciada en la línea 193. |
| 195 | ` and usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 193. |
| 196 | ` and usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 193. |
| 197 | ` and usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 193. |
| 198 | ` ): ` | Delimita la estructura de la instrucción de la línea 193. |
| 199 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 200 | ` "No tienes autorización para editar compradores." ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 201 | ` ) ` | Delimita la estructura de la instrucción de la línea 199. |
| 203 | ` comprador = ( ` | Asigna el resultado de ` Comprador.objects.select_for_update().filter(pk=comprador_id).first ` a ` comprador `. |
| 204 | ` Comprador.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 205 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 206 | ` .filter(pk=comprador_id) ` | Filtra los resultados con los criterios indicados. |
| 207 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 208 | ` ) ` | Delimita la estructura de la instrucción de la línea 203. |
| 210 | ` if comprador is None: ` | Ejecuta esta rama si se cumple ` comprador is None `. |
| 211 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 212 | ` "El comprador solicitado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 211. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 211. |
| 215 | ` datos = validar_datos_comprador( ` | Asigna el resultado de ` validar_datos_comprador ` a ` datos `. |
| 216 | ` nombres=nombres, ` | Asigna o pasa ` nombres ` al nombre ` nombres `. |
| 217 | ` apellidos=apellidos, ` | Asigna o pasa ` apellidos ` al nombre ` apellidos `. |
| 218 | ` telefono=telefono, ` | Asigna o pasa ` telefono ` al nombre ` telefono `. |
| 219 | ` ci_nit=ci_nit, ` | Asigna o pasa ` ci_nit ` al nombre ` ci_nit `. |
| 220 | ` email=email, ` | Asigna o pasa ` email ` al nombre ` email `. |
| 221 | ` direccion=direccion, ` | Asigna o pasa ` direccion ` al nombre ` direccion `. |
| 222 | ` estado=estado, ` | Asigna o pasa ` estado ` al nombre ` estado `. |
| 223 | ` comprador_id=comprador.pk, ` | Asigna o pasa ` comprador.pk ` al nombre ` comprador_id `. |
| 224 | ` ) ` | Delimita la estructura de la instrucción de la línea 215. |
| 226 | ` comprador.nombres = datos["nombres"] ` | Asigna ` datos['nombres'] ` a ` comprador.nombres `. |
| 227 | ` comprador.apellidos = datos["apellidos"] ` | Asigna ` datos['apellidos'] ` a ` comprador.apellidos `. |
| 228 | ` comprador.telefono = datos["telefono"] ` | Asigna ` datos['telefono'] ` a ` comprador.telefono `. |
| 229 | ` comprador.ci_nit = datos["ci_nit"] ` | Asigna ` datos['ci_nit'] ` a ` comprador.ci_nit `. |
| 230 | ` comprador.email = datos["email"] ` | Asigna ` datos['email'] ` a ` comprador.email `. |
| 231 | ` comprador.direccion = datos["direccion"] ` | Asigna ` datos['direccion'] ` a ` comprador.direccion `. |
| 232 | ` comprador.estado = datos["estado"] ` | Asigna ` datos['estado'] ` a ` comprador.estado `. |
| 234 | ` comprador.full_clean() ` | Ejecuta la validación del modelo. |
| 236 | ` comprador.save( ` | Guarda los cambios de la instancia. |
| 237 | ` update_fields=[ ` | Asigna o pasa ` [ ` al nombre ` update_fields `. |
| 238 | ` "nombres", ` | Aporta un valor o parte de la instrucción iniciada en la línea 236. |
| 239 | ` "apellidos", ` | Aporta un valor o parte de la instrucción iniciada en la línea 236. |
| 240 | ` "telefono", ` | Aporta un valor o parte de la instrucción iniciada en la línea 236. |
| 241 | ` "ci_nit", ` | Aporta un valor o parte de la instrucción iniciada en la línea 236. |
| 242 | ` "email", ` | Aporta un valor o parte de la instrucción iniciada en la línea 236. |
| 243 | ` "direccion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 236. |
| 244 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 236. |
| 245 | ` ] ` | Delimita la estructura de la instrucción de la línea 236. |
| 246 | ` ) ` | Delimita la estructura de la instrucción de la línea 236. |
| 248 | ` return comprador ` | Devuelve ` comprador ` al llamador. |
