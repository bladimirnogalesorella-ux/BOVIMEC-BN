# backend/actualizar_schema_compradores.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/actualizar_schema_compradores.py)

271 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 4 | ` RUTA = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` RUTA `. |
| 7 | ` def insertar_antes(texto, marcador, contenido): ` | Define la función ` insertar_antes ` con los parámetros ` texto, marcador, contenido `. |
| 8 | ` cantidad = texto.count(marcador) ` | Asigna ` texto.count(marcador) ` a ` cantidad `. |
| 10 | ` if cantidad != 1: ` | Ejecuta esta rama si se cumple ` cantidad != 1 `. |
| 11 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 12 | ` f"Se esperaba una aparición del marcador, " ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 13 | ` f"pero se encontraron {cantidad}:\n{marcador}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 11. |
| 16 | ` return texto.replace( ` | Devuelve el resultado de ` texto.replace ` al llamador. |
| 17 | ` marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 18 | ` contenido + marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 19 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 16. |
| 23 | ` def actualizar(): ` | Define la función ` actualizar `. |
| 24 | ` if not RUTA.exists(): ` | Ejecuta esta rama si se cumple ` not RUTA.exists() `. |
| 25 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 26 | ` "No se encontró config/schema.py. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 27 | ` "Ejecuta este programa desde la carpeta backend." ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 30 | ` original = RUTA.read_text(encoding="utf-8") ` | Asigna ` RUTA.read_text(encoding='utf-8') ` a ` original `. |
| 32 | ` if "class CompradorAdministrativoType:" in original: ` | Ejecuta esta rama si se cumple ` 'class CompradorAdministrativoType:' in original `. |
| 33 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 34 | ` "El esquema ya contiene tipos de compradores. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 35 | ` "No se aplicará el cambio dos veces." ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 33. |
| 38 | ` codigo = original ` | Asigna ` original ` a ` codigo `. |
| 40 | ` # ========================================== ` | Comentario o separador visual del código. |
| 41 | ` # 1. IMPORTACIONES ` | Comentario que describe ` 1. IMPORTACIONES `. |
| 42 | ` # ========================================== ` | Comentario o separador visual del código. |
| 44 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 45 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 46 | ` "from ganado.models import (", ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 47 | ` """from compradores.models import Comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 48 | ` from compradores.services import ( ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 49 | ` registrar_comprador_administrativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 50 | ` editar_comprador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 54 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 57 | ` # ========================================== ` | Comentario o separador visual del código. |
| 58 | ` # 2. TIPO GRAPHQL DE COMPRADOR ` | Comentario que describe ` 2. TIPO GRAPHQL DE COMPRADOR `. |
| 59 | ` # ========================================== ` | Comentario o separador visual del código. |
| 61 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 62 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 63 | ` "# GESTION ADMINISTRATIVA DE LOTES", ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 64 | ` """# COMPRADORES ADMINISTRATIVOS ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 66 | ` @strawberry.type ` | Aplica ` @strawberry.type ` como decorador a la siguiente declaración. |
| 67 | ` class CompradorAdministrativoType: ` | Declara una clase con el nombre ` CompradorAdministrativoType `. |
| 68 | ` id: strawberry.ID ` | Especifica el valor o tipo de ` id ` mediante ` strawberry.ID `. |
| 69 | ` nombres: str ` | Especifica el valor o tipo de ` nombres ` mediante ` str `. |
| 70 | ` apellidos: str ` | Especifica el valor o tipo de ` apellidos ` mediante ` str `. |
| 71 | ` ci_nit: str \| None ` | Especifica el valor o tipo de ` ci_nit ` mediante ` str \| None `. |
| 72 | ` telefono: str ` | Especifica el valor o tipo de ` telefono ` mediante ` str `. |
| 73 | ` email: str ` | Especifica el valor o tipo de ` email ` mediante ` str `. |
| 74 | ` direccion: str ` | Especifica el valor o tipo de ` direccion ` mediante ` str `. |
| 75 | ` estado: str ` | Especifica el valor o tipo de ` estado ` mediante ` str `. |
| 76 | ` fecha_registro: datetime ` | Especifica el valor o tipo de ` fecha_registro ` mediante ` datetime `. |
| 79 | ` # ========================================== ` | Comentario o separador visual del código. |
| 80 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 81 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 83 | ` # ========================================== ` | Comentario o separador visual del código. |
| 84 | ` # 3. FUNCIÓN AUXILIAR ` | Comentario que describe ` 3. FUNCIÓN AUXILIAR `. |
| 85 | ` # ========================================== ` | Comentario o separador visual del código. |
| 87 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 88 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` "def convertir_movimiento(", ` | Invoca ` convertir_movimiento ` con los argumentos indicados. |
| 90 | ` """def convertir_comprador_administrativo( ` | Invoca ` convertir_comprador_administrativo ` con los argumentos indicados. |
| 91 | ` comprador: Comprador, ` | Especifica el valor o tipo de ` comprador ` mediante ` Comprador `. |
| 92 | ` ) -> CompradorAdministrativoType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 94 | ` return CompradorAdministrativoType( ` | Devuelve ` CompradorAdministrativoType( ` al llamador. |
| 95 | ` id=str(comprador.pk), ` | Asigna o pasa ` str(comprador.pk) ` al nombre ` id `. |
| 96 | ` nombres=comprador.nombres, ` | Asigna o pasa ` comprador.nombres ` al nombre ` nombres `. |
| 97 | ` apellidos=comprador.apellidos, ` | Asigna o pasa ` comprador.apellidos ` al nombre ` apellidos `. |
| 98 | ` ci_nit=comprador.ci_nit, ` | Asigna o pasa ` comprador.ci_nit ` al nombre ` ci_nit `. |
| 99 | ` telefono=comprador.telefono, ` | Asigna o pasa ` comprador.telefono ` al nombre ` telefono `. |
| 100 | ` email=comprador.email or "", ` | Asigna o pasa ` comprador.email or "" ` al nombre ` email `. |
| 101 | ` direccion=comprador.direccion or "", ` | Asigna o pasa ` comprador.direccion or "" ` al nombre ` direccion `. |
| 102 | ` estado=comprador.estado, ` | Asigna o pasa ` comprador.estado ` al nombre ` estado `. |
| 103 | ` fecha_registro=comprador.fecha_registro, ` | Asigna o pasa ` comprador.fecha_registro ` al nombre ` fecha_registro `. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 107 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 108 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 110 | ` # ========================================== ` | Comentario o separador visual del código. |
| 111 | ` # 4. CONSULTAS DE COMPRADORES ` | Comentario que describe ` 4. CONSULTAS DE COMPRADORES `. |
| 112 | ` # ========================================== ` | Comentario o separador visual del código. |
| 114 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 115 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 116 | ` " @strawberry.field\n def razas_administrativas(", ` | Invoca ` razas_administrativas ` con los argumentos indicados. |
| 117 | ` """ # ====================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 118 | ` # COMPRADORES ADMINISTRATIVOS ` | Comentario que describe ` COMPRADORES ADMINISTRATIVOS `. |
| 119 | ` # ====================================== ` | Comentario o separador visual del código. |
| 121 | ` @strawberry.field ` | Aplica ` @strawberry.field ` como decorador a la siguiente declaración. |
| 122 | ` def compradores_administrativos( ` | Define la función ` compradores_administrativos `. |
| 123 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 124 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 125 | ` ) -> List[CompradorAdministrativoType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 127 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 129 | ` compradores = Comprador.objects.order_by( ` | Asigna o pasa ` Comprador.objects.order_by( ` al nombre ` compradores `. |
| 130 | ` "nombres", ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 131 | ` "apellidos", ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 132 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 114. |
| 135 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 136 | ` convertir_comprador_administrativo(comprador) ` | Invoca ` convertir_comprador_administrativo ` con los argumentos indicados. |
| 137 | ` for comprador in compradores ` | Recorre los elementos según ` comprador in compradores `. |
| 138 | ` ] ` | Delimita la estructura de la instrucción de la línea 114. |
| 140 | ` @strawberry.field ` | Aplica ` @strawberry.field ` como decorador a la siguiente declaración. |
| 141 | ` def detalle_comprador_administrativo( ` | Define la función ` detalle_comprador_administrativo `. |
| 142 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 143 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 144 | ` comprador_id: int, ` | Especifica el valor o tipo de ` comprador_id ` mediante ` int `. |
| 145 | ` ) -> CompradorAdministrativoType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 147 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 149 | ` comprador = Comprador.objects.filter( ` | Asigna o pasa ` Comprador.objects.filter( ` al nombre ` comprador `. |
| 150 | ` pk=comprador_id ` | Asigna o pasa ` comprador_id ` al nombre ` pk `. |
| 151 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 153 | ` if comprador is None: ` | Decide si ejecuta la rama según ` comprador is None `. |
| 154 | ` return None ` | Devuelve ` None ` al llamador. |
| 156 | ` return convertir_comprador_administrativo( ` | Devuelve ` convertir_comprador_administrativo( ` al llamador. |
| 157 | ` comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 158 | ` ) ` | Delimita la estructura de la instrucción de la línea 114. |
| 160 | ` # ====================================== ` | Comentario o separador visual del código. |
| 161 | ` # RAZAS ACTIVAS ` | Comentario que describe ` RAZAS ACTIVAS `. |
| 162 | ` # ====================================== ` | Comentario o separador visual del código. |
| 164 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 165 | ` ) ` | Delimita la estructura de la instrucción de la línea 114. |
| 167 | ` # ========================================== ` | Comentario o separador visual del código. |
| 168 | ` # 5. DATOS DE ENTRADA ` | Comentario que describe ` 5. DATOS DE ENTRADA `. |
| 169 | ` # ========================================== ` | Comentario o separador visual del código. |
| 171 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 172 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 173 | ` "@strawberry.input\nclass RegistroLoteInput:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 174 | ` """@strawberry.input ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 175 | ` class RegistroCompradorInput: ` | Declara una clase con el nombre ` RegistroCompradorInput `. |
| 176 | ` nombres: str ` | Especifica el valor o tipo de ` nombres ` mediante ` str `. |
| 177 | ` apellidos: str ` | Especifica el valor o tipo de ` apellidos ` mediante ` str `. |
| 178 | ` telefono: str ` | Especifica el valor o tipo de ` telefono ` mediante ` str `. |
| 179 | ` ci_nit: str \| None = None ` | Especifica el valor o tipo de ` ci_nit ` mediante ` str \| None = None `. |
| 180 | ` email: str = "" ` | Especifica el valor o tipo de ` email ` mediante ` str = "" `. |
| 181 | ` direccion: str = "" ` | Especifica el valor o tipo de ` direccion ` mediante ` str = "" `. |
| 182 | ` estado: str = "ACTIVO" ` | Especifica el valor o tipo de ` estado ` mediante ` str = "ACTIVO" `. |
| 185 | ` @strawberry.input ` | Aplica ` @strawberry.input ` como decorador a la siguiente declaración. |
| 186 | ` class EditarCompradorInput: ` | Declara una clase con el nombre ` EditarCompradorInput `. |
| 187 | ` comprador_id: int ` | Especifica el valor o tipo de ` comprador_id ` mediante ` int `. |
| 188 | ` nombres: str ` | Especifica el valor o tipo de ` nombres ` mediante ` str `. |
| 189 | ` apellidos: str ` | Especifica el valor o tipo de ` apellidos ` mediante ` str `. |
| 190 | ` telefono: str ` | Especifica el valor o tipo de ` telefono ` mediante ` str `. |
| 191 | ` ci_nit: str \| None = None ` | Especifica el valor o tipo de ` ci_nit ` mediante ` str \| None = None `. |
| 192 | ` email: str = "" ` | Especifica el valor o tipo de ` email ` mediante ` str = "" `. |
| 193 | ` direccion: str = "" ` | Especifica el valor o tipo de ` direccion ` mediante ` str = "" `. |
| 194 | ` estado: str = "ACTIVO" ` | Especifica el valor o tipo de ` estado ` mediante ` str = "ACTIVO" `. |
| 197 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 171. |
| 200 | ` # ========================================== ` | Comentario o separador visual del código. |
| 201 | ` # 6. RESULTADO GRAPHQL ` | Comentario que describe ` 6. RESULTADO GRAPHQL `. |
| 202 | ` # ========================================== ` | Comentario o separador visual del código. |
| 204 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 205 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 206 | ` "@strawberry.type\nclass MovimientoGanadoResultado:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 207 | ` """@strawberry.type ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 208 | ` class CompradorResultado: ` | Declara una clase con el nombre ` CompradorResultado `. |
| 209 | ` exito: bool ` | Especifica el valor o tipo de ` exito ` mediante ` bool `. |
| 210 | ` mensaje: str ` | Especifica el valor o tipo de ` mensaje ` mediante ` str `. |
| 211 | ` comprador_id: int \| None = None ` | Especifica el valor o tipo de ` comprador_id ` mediante ` int \| None = None `. |
| 214 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 215 | ` ) ` | Delimita la estructura de la instrucción de la línea 204. |
| 217 | ` # ========================================== ` | Comentario o separador visual del código. |
| 218 | ` # 7. MUTACIONES DE COMPRADORES ` | Comentario que describe ` 7. MUTACIONES DE COMPRADORES `. |
| 219 | ` # ========================================== ` | Comentario o separador visual del código. |
| 221 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 222 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 223 | ` " @strawberry.mutation\n def crear_lote(", ` | Invoca ` crear_lote ` con los argumentos indicados. |
| 224 | ` """ # ====================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 225 | ` # CREAR COMPRADOR ` | Comentario que describe ` CREAR COMPRADOR `. |
| 226 | ` # ====================================== ` | Comentario o separador visual del código. |
| 228 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 229 | ` def crear_comprador( ` | Define la función ` crear_comprador `. |
| 230 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 231 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 232 | ` datos: RegistroCompradorInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroCompradorInput `. |
| 233 | ` ) -> CompradorResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 235 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 237 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 238 | ` comprador = registrar_comprador_administrativo( ` | Asigna o pasa ` registrar_comprador_administrativo( ` al nombre ` comprador `. |
| 239 | ` nombres=datos.nombres, ` | Asigna o pasa ` datos.nombres ` al nombre ` nombres `. |
| 240 | ` apellidos=datos.apellidos, ` | Asigna o pasa ` datos.apellidos ` al nombre ` apellidos `. |
| 241 | ` telefono=datos.telefono, ` | Asigna o pasa ` datos.telefono ` al nombre ` telefono `. |
| 242 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 243 | ` ci_nit=datos.ci_nit, ` | Asigna o pasa ` datos.ci_nit ` al nombre ` ci_nit `. |
| 244 | ` email=datos.email, ` | Asigna o pasa ` datos.email ` al nombre ` email `. |
| 245 | ` direccion=datos.direccion, ` | Asigna o pasa ` datos.direccion ` al nombre ` direccion `. |
| 246 | ` estado=datos.estado, ` | Asigna o pasa ` datos.estado ` al nombre ` estado `. |
| 247 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 249 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 250 | ` return CompradorResultado( ` | Devuelve ` CompradorResultado( ` al llamador. |
| 251 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 252 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 253 | ` comprador_id=None, ` | Asigna o pasa ` None ` al nombre ` comprador_id `. |
| 254 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 256 | ` return CompradorResultado( ` | Devuelve ` CompradorResultado( ` al llamador. |
| 257 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 258 | ` mensaje="Comprador registrado correctamente.", ` | Asigna o pasa ` "Comprador registrado correctamente." ` al nombre ` mensaje `. |
| 259 | ` comprador_id=comprador.pk, ` | Asigna o pasa ` comprador.pk ` al nombre ` comprador_id `. |
| 260 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 262 | ` # ====================================== ` | Comentario o separador visual del código. |
| 263 | ` # ACTUALIZAR COMPRADOR ` | Comentario que describe ` ACTUALIZAR COMPRADOR `. |
| 264 | ` # ====================================== ` | Comentario o separador visual del código. |
| 266 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 267 | ` def actualizar_comprador( ` | Define la función ` actualizar_comprador `. |
| 268 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 269 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 270 | ` datos: EditarCompradorInput, ` | Especifica el valor o tipo de ` datos ` mediante ` EditarCompradorInput `. |
| 271 | ` ) -> CompradorResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 273 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 275 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 276 | ` comprador = editar_comprador( ` | Asigna o pasa ` editar_comprador( ` al nombre ` comprador `. |
| 277 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 278 | ` nombres=datos.nombres, ` | Asigna o pasa ` datos.nombres ` al nombre ` nombres `. |
| 279 | ` apellidos=datos.apellidos, ` | Asigna o pasa ` datos.apellidos ` al nombre ` apellidos `. |
| 280 | ` telefono=datos.telefono, ` | Asigna o pasa ` datos.telefono ` al nombre ` telefono `. |
| 281 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 282 | ` ci_nit=datos.ci_nit, ` | Asigna o pasa ` datos.ci_nit ` al nombre ` ci_nit `. |
| 283 | ` email=datos.email, ` | Asigna o pasa ` datos.email ` al nombre ` email `. |
| 284 | ` direccion=datos.direccion, ` | Asigna o pasa ` datos.direccion ` al nombre ` direccion `. |
| 285 | ` estado=datos.estado, ` | Asigna o pasa ` datos.estado ` al nombre ` estado `. |
| 286 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 288 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 289 | ` return CompradorResultado( ` | Devuelve ` CompradorResultado( ` al llamador. |
| 290 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 291 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 292 | ` comprador_id=None, ` | Asigna o pasa ` None ` al nombre ` comprador_id `. |
| 293 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 295 | ` return CompradorResultado( ` | Devuelve ` CompradorResultado( ` al llamador. |
| 296 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 297 | ` mensaje="Comprador actualizado correctamente.", ` | Asigna o pasa ` "Comprador actualizado correctamente." ` al nombre ` mensaje `. |
| 298 | ` comprador_id=comprador.pk, ` | Asigna o pasa ` comprador.pk ` al nombre ` comprador_id `. |
| 299 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 301 | ` # ====================================== ` | Comentario o separador visual del código. |
| 302 | ` # CREAR LOTE ` | Comentario que describe ` CREAR LOTE `. |
| 303 | ` # ====================================== ` | Comentario o separador visual del código. |
| 305 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 306 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 308 | ` # ========================================== ` | Comentario o separador visual del código. |
| 309 | ` # 8. VALIDAR SINTAXIS ` | Comentario que describe ` 8. VALIDAR SINTAXIS `. |
| 310 | ` # ========================================== ` | Comentario o separador visual del código. |
| 312 | ` compile( ` | Invoca ` compile ` con los argumentos indicados. |
| 313 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 312. |
| 314 | ` str(RUTA), ` | Invoca ` str ` con los argumentos indicados. |
| 315 | ` "exec", ` | Aporta un valor o parte de la instrucción iniciada en la línea 312. |
| 316 | ` ) ` | Delimita la estructura de la instrucción de la línea 312. |
| 318 | ` respaldo = Path( ` | Asigna el resultado de ` Path ` a ` respaldo `. |
| 319 | ` "config/schema_respaldo_automatico.txt" ` | Aporta un valor o parte de la instrucción iniciada en la línea 318. |
| 320 | ` ) ` | Delimita la estructura de la instrucción de la línea 318. |
| 322 | ` if not respaldo.exists(): ` | Ejecuta esta rama si se cumple ` not respaldo.exists() `. |
| 323 | ` respaldo.write_text( ` | Invoca ` respaldo.write_text ` con los argumentos indicados. |
| 324 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 323. |
| 325 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 326 | ` ) ` | Delimita la estructura de la instrucción de la línea 323. |
| 328 | ` RUTA.write_text( ` | Invoca ` RUTA.write_text ` con los argumentos indicados. |
| 329 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 328. |
| 330 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 331 | ` ) ` | Delimita la estructura de la instrucción de la línea 328. |
| 333 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 334 | ` "Esquema GraphQL de compradores actualizado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 333. |
| 335 | ` ) ` | Delimita la estructura de la instrucción de la línea 333. |
| 337 | ` print( ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 338 | ` "Se conservaron las funciones existentes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 337. |
| 339 | ` ) ` | Delimita la estructura de la instrucción de la línea 337. |
| 342 | ` if __name__ == "__main__": ` | Ejecuta esta rama si se cumple ` __name__ == '__main__' `. |
| 343 | ` actualizar() ` | Invoca ` actualizar ` con los argumentos indicados. |
