# backend/actualizar_schema_reservas.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/actualizar_schema_reservas.py)

266 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 3 | ` import ast ` | Importa ` ast `. |
| 5 | ` RUTA = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` RUTA `. |
| 6 | ` RESPALDO = Path("config/schema_respaldo_reservas.txt") ` | Asigna ` Path('config/schema_respaldo_reservas.txt') ` a ` RESPALDO `. |
| 9 | ` def insertar(texto, marcador, nuevo): ` | Define la función ` insertar ` con los parámetros ` texto, marcador, nuevo `. |
| 10 | ` cantidad = texto.count(marcador) ` | Asigna ` texto.count(marcador) ` a ` cantidad `. |
| 12 | ` if cantidad != 1: ` | Ejecuta esta rama si se cumple ` cantidad != 1 `. |
| 13 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 14 | ` f"Marcador encontrado {cantidad} veces:\n{marcador}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 17 | ` return texto.replace(marcador, nuevo + marcador, 1) ` | Devuelve ` texto.replace(marcador, nuevo + marcador, 1) ` al llamador. |
| 20 | ` def actualizar(): ` | Define la función ` actualizar `. |
| 21 | ` if not RUTA.exists(): ` | Ejecuta esta rama si se cumple ` not RUTA.exists() `. |
| 22 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 23 | ` "No existe config/schema.py. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 24 | ` "Ejecuta el script desde backend." ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 22. |
| 27 | ` original = RUTA.read_text(encoding="utf-8") ` | Asigna ` RUTA.read_text(encoding='utf-8') ` a ` original `. |
| 29 | ` if "class ReservaAdministrativaType:" in original: ` | Ejecuta esta rama si se cumple ` 'class ReservaAdministrativaType:' in original `. |
| 30 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 31 | ` "Las reservas ya están agregadas al esquema." ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 32 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 34 | ` if RESPALDO.exists(): ` | Ejecuta esta rama si se cumple ` RESPALDO.exists() `. |
| 35 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 36 | ` "Ya existe el respaldo de reservas. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 37 | ` "No se sobrescribirá." ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 40 | ` codigo = original ` | Asigna ` original ` a ` codigo `. |
| 42 | ` # ====================================== ` | Comentario o separador visual del código. |
| 43 | ` # IMPORTACIONES ` | Comentario que describe ` IMPORTACIONES `. |
| 44 | ` # ====================================== ` | Comentario o separador visual del código. |
| 46 | ` codigo = insertar( ` | Asigna el resultado de ` insertar ` a ` codigo `. |
| 47 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 48 | ` "from compradores.models import Comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 49 | ` """from comercial.models import Reserva, DetalleReserva ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 50 | ` from comercial.reservas_services import ( ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 51 | ` registrar_reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 52 | ` cancelar_reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 55 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 58 | ` # ====================================== ` | Comentario o separador visual del código. |
| 59 | ` # TIPOS GRAPHQL ` | Comentario que describe ` TIPOS GRAPHQL `. |
| 60 | ` # ====================================== ` | Comentario o separador visual del código. |
| 62 | ` codigo = insertar( ` | Asigna el resultado de ` insertar ` a ` codigo `. |
| 63 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 64 | ` "@strawberry.type\nclass MovimientoLoteType:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 65 | ` """# ========================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 66 | ` # RESERVAS ADMINISTRATIVAS ` | Comentario que describe ` RESERVAS ADMINISTRATIVAS `. |
| 67 | ` # ========================================== ` | Comentario o separador visual del código. |
| 69 | ` @strawberry.type ` | Aplica ` @strawberry.type ` como decorador a la siguiente declaración. |
| 70 | ` class ReservaAdministrativaType: ` | Declara una clase con el nombre ` ReservaAdministrativaType `. |
| 71 | ` id: strawberry.ID ` | Especifica el valor o tipo de ` id ` mediante ` strawberry.ID `. |
| 72 | ` comprador: CompradorAdministrativoType ` | Especifica el valor o tipo de ` comprador ` mediante ` CompradorAdministrativoType `. |
| 73 | ` fecha_reserva: datetime ` | Especifica el valor o tipo de ` fecha_reserva ` mediante ` datetime `. |
| 74 | ` fecha_vencimiento: datetime ` | Especifica el valor o tipo de ` fecha_vencimiento ` mediante ` datetime `. |
| 75 | ` estado: str ` | Especifica el valor o tipo de ` estado ` mediante ` str `. |
| 76 | ` observacion: str ` | Especifica el valor o tipo de ` observacion ` mediante ` str `. |
| 77 | ` total_animales: int ` | Especifica el valor o tipo de ` total_animales ` mediante ` int `. |
| 80 | ` @strawberry.type ` | Aplica ` @strawberry.type ` como decorador a la siguiente declaración. |
| 81 | ` class DetalleReservaAdministrativaType: ` | Declara una clase con el nombre ` DetalleReservaAdministrativaType `. |
| 82 | ` reserva: ReservaAdministrativaType ` | Especifica el valor o tipo de ` reserva ` mediante ` ReservaAdministrativaType `. |
| 83 | ` animales: List[GanadoAdministrativoType] ` | Especifica el valor o tipo de ` animales ` mediante ` List[GanadoAdministrativoType] `. |
| 86 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 89 | ` # ====================================== ` | Comentario o separador visual del código. |
| 90 | ` # FUNCIONES CONVERTIDORAS ` | Comentario que describe ` FUNCIONES CONVERTIDORAS `. |
| 91 | ` # ====================================== ` | Comentario o separador visual del código. |
| 93 | ` codigo = insertar( ` | Asigna el resultado de ` insertar ` a ` codigo `. |
| 94 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` "def convertir_movimiento(", ` | Invoca ` convertir_movimiento ` con los argumentos indicados. |
| 96 | ` """def convertir_reserva_administrativa( ` | Invoca ` convertir_reserva_administrativa ` con los argumentos indicados. |
| 97 | ` reserva: Reserva, ` | Especifica el valor o tipo de ` reserva ` mediante ` Reserva `. |
| 98 | ` ) -> ReservaAdministrativaType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 100 | ` return ReservaAdministrativaType( ` | Devuelve ` ReservaAdministrativaType( ` al llamador. |
| 101 | ` id=str(reserva.pk), ` | Asigna o pasa ` str(reserva.pk) ` al nombre ` id `. |
| 102 | ` comprador=convertir_comprador_administrativo( ` | Asigna o pasa ` convertir_comprador_administrativo( ` al nombre ` comprador `. |
| 103 | ` reserva.comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 104 | ` ), ` | Delimita la estructura de la instrucción de la línea 93. |
| 105 | ` fecha_reserva=reserva.fecha_reserva, ` | Asigna o pasa ` reserva.fecha_reserva ` al nombre ` fecha_reserva `. |
| 106 | ` fecha_vencimiento=reserva.fecha_vencimiento, ` | Asigna o pasa ` reserva.fecha_vencimiento ` al nombre ` fecha_vencimiento `. |
| 107 | ` estado=reserva.estado, ` | Asigna o pasa ` reserva.estado ` al nombre ` estado `. |
| 108 | ` observacion=reserva.observacion or "", ` | Asigna o pasa ` reserva.observacion or "" ` al nombre ` observacion `. |
| 109 | ` total_animales=reserva.detalles.count(), ` | Asigna o pasa ` reserva.detalles.count() ` al nombre ` total_animales `. |
| 110 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 113 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 116 | ` # ====================================== ` | Comentario o separador visual del código. |
| 117 | ` # CONSULTAS ADMINISTRATIVAS ` | Comentario que describe ` CONSULTAS ADMINISTRATIVAS `. |
| 118 | ` # ====================================== ` | Comentario o separador visual del código. |
| 120 | ` codigo = insertar( ` | Asigna el resultado de ` insertar ` a ` codigo `. |
| 121 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 122 | ` " @strawberry.field\n def razas_administrativas(", ` | Invoca ` razas_administrativas ` con los argumentos indicados. |
| 123 | ` """ # ====================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 124 | ` # LISTAR RESERVAS ` | Comentario que describe ` LISTAR RESERVAS `. |
| 125 | ` # ====================================== ` | Comentario o separador visual del código. |
| 127 | ` @strawberry.field ` | Aplica ` @strawberry.field ` como decorador a la siguiente declaración. |
| 128 | ` def reservas_administrativas( ` | Define la función ` reservas_administrativas `. |
| 129 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 130 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 131 | ` ) -> List[ReservaAdministrativaType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 133 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 135 | ` reservas = ( ` | Asigna o pasa ` ( ` al nombre ` reservas `. |
| 136 | ` Reserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 137 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 138 | ` .prefetch_related("detalles") ` | Precarga relaciones en consultas agrupadas. |
| 139 | ` .order_by("-fecha_reserva", "-id") ` | Ordena la consulta por los campos indicados. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 142 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 143 | ` convertir_reserva_administrativa(reserva) ` | Invoca ` convertir_reserva_administrativa ` con los argumentos indicados. |
| 144 | ` for reserva in reservas ` | Recorre los elementos según ` reserva in reservas `. |
| 145 | ` ] ` | Delimita la estructura de la instrucción de la línea 120. |
| 147 | ` # ====================================== ` | Comentario o separador visual del código. |
| 148 | ` # DETALLE DE RESERVA ` | Comentario que describe ` DETALLE DE RESERVA `. |
| 149 | ` # ====================================== ` | Comentario o separador visual del código. |
| 151 | ` @strawberry.field ` | Aplica ` @strawberry.field ` como decorador a la siguiente declaración. |
| 152 | ` def detalle_reserva_administrativa( ` | Define la función ` detalle_reserva_administrativa `. |
| 153 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 154 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 155 | ` reserva_id: int, ` | Especifica el valor o tipo de ` reserva_id ` mediante ` int `. |
| 156 | ` ) -> DetalleReservaAdministrativaType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 158 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 160 | ` reserva = ( ` | Asigna o pasa ` ( ` al nombre ` reserva `. |
| 161 | ` Reserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 162 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 163 | ` .filter(pk=reserva_id) ` | Filtra los resultados con los criterios indicados. |
| 164 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 165 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 167 | ` if reserva is None: ` | Decide si ejecuta la rama según ` reserva is None `. |
| 168 | ` return None ` | Devuelve ` None ` al llamador. |
| 170 | ` detalles = ( ` | Asigna o pasa ` ( ` al nombre ` detalles `. |
| 171 | ` DetalleReserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 172 | ` .filter(reserva_id=reserva.pk) ` | Filtra los resultados con los criterios indicados. |
| 173 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 174 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 175 | ` "ganado__raza", ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 176 | ` "ganado__lote_actual", ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 178 | ` .order_by("ganado__codigo") ` | Ordena la consulta por los campos indicados. |
| 179 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 181 | ` return DetalleReservaAdministrativaType( ` | Devuelve ` DetalleReservaAdministrativaType( ` al llamador. |
| 182 | ` reserva=convertir_reserva_administrativa( ` | Asigna o pasa ` convertir_reserva_administrativa( ` al nombre ` reserva `. |
| 183 | ` reserva ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 184 | ` ), ` | Delimita la estructura de la instrucción de la línea 120. |
| 185 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 186 | ` convertir_ganado_administrativo( ` | Invoca ` convertir_ganado_administrativo ` con los argumentos indicados. |
| 187 | ` detalle.ganado ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 189 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 190 | ` ], ` | Delimita la estructura de la instrucción de la línea 120. |
| 191 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 193 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 196 | ` # ====================================== ` | Comentario o separador visual del código. |
| 197 | ` # DATOS DE ENTRADA ` | Comentario que describe ` DATOS DE ENTRADA `. |
| 198 | ` # ====================================== ` | Comentario o separador visual del código. |
| 200 | ` codigo = insertar( ` | Asigna el resultado de ` insertar ` a ` codigo `. |
| 201 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 200. |
| 202 | ` "@strawberry.input\nclass RegistroGanadoInput:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 200. |
| 203 | ` """@strawberry.input ` | Aporta un valor o parte de la instrucción iniciada en la línea 200. |
| 204 | ` class RegistroReservaAdministrativaInput: ` | Declara una clase con el nombre ` RegistroReservaAdministrativaInput `. |
| 205 | ` comprador_id: int ` | Especifica el valor o tipo de ` comprador_id ` mediante ` int `. |
| 206 | ` ganado_ids: List[int] ` | Especifica el valor o tipo de ` ganado_ids ` mediante ` List[int] `. |
| 207 | ` fecha_vencimiento: datetime ` | Especifica el valor o tipo de ` fecha_vencimiento ` mediante ` datetime `. |
| 208 | ` observacion: str = "" ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 211 | ` @strawberry.input ` | Aplica ` @strawberry.input ` como decorador a la siguiente declaración. |
| 212 | ` class CancelarReservaAdministrativaInput: ` | Declara una clase con el nombre ` CancelarReservaAdministrativaInput `. |
| 213 | ` reserva_id: int ` | Especifica el valor o tipo de ` reserva_id ` mediante ` int `. |
| 214 | ` motivo: str = "" ` | Especifica el valor o tipo de ` motivo ` mediante ` str = "" `. |
| 217 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 200. |
| 218 | ` ) ` | Delimita la estructura de la instrucción de la línea 200. |
| 220 | ` # ====================================== ` | Comentario o separador visual del código. |
| 221 | ` # RESULTADOS DE MUTACIONES ` | Comentario que describe ` RESULTADOS DE MUTACIONES `. |
| 222 | ` # ====================================== ` | Comentario o separador visual del código. |
| 224 | ` codigo = insertar( ` | Asigna el resultado de ` insertar ` a ` codigo `. |
| 225 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 226 | ` "@strawberry.type\nclass RegistroGanadoResultado:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 227 | ` """@strawberry.type ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 228 | ` class GestionReservaResultado: ` | Declara una clase con el nombre ` GestionReservaResultado `. |
| 229 | ` exito: bool ` | Especifica el valor o tipo de ` exito ` mediante ` bool `. |
| 230 | ` mensaje: str ` | Especifica el valor o tipo de ` mensaje ` mediante ` str `. |
| 231 | ` reserva_id: int \| None = None ` | Especifica el valor o tipo de ` reserva_id ` mediante ` int \| None = None `. |
| 234 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 235 | ` ) ` | Delimita la estructura de la instrucción de la línea 224. |
| 237 | ` # ====================================== ` | Comentario o separador visual del código. |
| 238 | ` # MUTACIONES ` | Comentario que describe ` MUTACIONES `. |
| 239 | ` # ====================================== ` | Comentario o separador visual del código. |
| 241 | ` codigo = insertar( ` | Asigna el resultado de ` insertar ` a ` codigo `. |
| 242 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 241. |
| 243 | ` " @strawberry.mutation\n def crear_comprador(", ` | Invoca ` crear_comprador ` con los argumentos indicados. |
| 244 | ` """ # ====================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 241. |
| 245 | ` # CREAR RESERVA ADMINISTRATIVA ` | Comentario que describe ` CREAR RESERVA ADMINISTRATIVA `. |
| 246 | ` # ====================================== ` | Comentario o separador visual del código. |
| 248 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 249 | ` def crear_reserva_administrativa( ` | Define la función ` crear_reserva_administrativa `. |
| 250 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 241. |
| 251 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 252 | ` datos: RegistroReservaAdministrativaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroReservaAdministrativaInput `. |
| 253 | ` ) -> GestionReservaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 241. |
| 255 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 257 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 258 | ` reserva = registrar_reserva( ` | Asigna o pasa ` registrar_reserva( ` al nombre ` reserva `. |
| 259 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 260 | ` ganado_ids=datos.ganado_ids, ` | Asigna o pasa ` datos.ganado_ids ` al nombre ` ganado_ids `. |
| 261 | ` fecha_vencimiento=datos.fecha_vencimiento, ` | Asigna o pasa ` datos.fecha_vencimiento ` al nombre ` fecha_vencimiento `. |
| 262 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 263 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 264 | ` ) ` | Delimita la estructura de la instrucción de la línea 241. |
| 266 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 267 | ` return GestionReservaResultado( ` | Devuelve ` GestionReservaResultado( ` al llamador. |
| 268 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 269 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 270 | ` reserva_id=None, ` | Asigna o pasa ` None ` al nombre ` reserva_id `. |
| 271 | ` ) ` | Delimita la estructura de la instrucción de la línea 241. |
| 273 | ` return GestionReservaResultado( ` | Devuelve ` GestionReservaResultado( ` al llamador. |
| 274 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 275 | ` mensaje="Reserva registrada correctamente.", ` | Asigna o pasa ` "Reserva registrada correctamente." ` al nombre ` mensaje `. |
| 276 | ` reserva_id=reserva.pk, ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 277 | ` ) ` | Delimita la estructura de la instrucción de la línea 241. |
| 279 | ` # ====================================== ` | Comentario o separador visual del código. |
| 280 | ` # CANCELAR RESERVA ADMINISTRATIVA ` | Comentario que describe ` CANCELAR RESERVA ADMINISTRATIVA `. |
| 281 | ` # ====================================== ` | Comentario o separador visual del código. |
| 283 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 284 | ` def cancelar_reserva_administrativa( ` | Define la función ` cancelar_reserva_administrativa `. |
| 285 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 241. |
| 286 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 287 | ` datos: CancelarReservaAdministrativaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` CancelarReservaAdministrativaInput `. |
| 288 | ` ) -> GestionReservaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 241. |
| 290 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 292 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 293 | ` reserva = cancelar_reserva( ` | Asigna o pasa ` cancelar_reserva( ` al nombre ` reserva `. |
| 294 | ` reserva_id=datos.reserva_id, ` | Asigna o pasa ` datos.reserva_id ` al nombre ` reserva_id `. |
| 295 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 296 | ` motivo=datos.motivo, ` | Asigna o pasa ` datos.motivo ` al nombre ` motivo `. |
| 297 | ` ) ` | Delimita la estructura de la instrucción de la línea 241. |
| 299 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 300 | ` return GestionReservaResultado( ` | Devuelve ` GestionReservaResultado( ` al llamador. |
| 301 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 302 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 303 | ` reserva_id=None, ` | Asigna o pasa ` None ` al nombre ` reserva_id `. |
| 304 | ` ) ` | Delimita la estructura de la instrucción de la línea 241. |
| 306 | ` return GestionReservaResultado( ` | Devuelve ` GestionReservaResultado( ` al llamador. |
| 307 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 308 | ` mensaje="Reserva cancelada correctamente.", ` | Asigna o pasa ` "Reserva cancelada correctamente." ` al nombre ` mensaje `. |
| 309 | ` reserva_id=reserva.pk, ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 310 | ` ) ` | Delimita la estructura de la instrucción de la línea 241. |
| 312 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 241. |
| 313 | ` ) ` | Delimita la estructura de la instrucción de la línea 241. |
| 315 | ` # ====================================== ` | Comentario o separador visual del código. |
| 316 | ` # VALIDACIÓN Y GUARDADO ` | Comentario que describe ` VALIDACIÓN Y GUARDADO `. |
| 317 | ` # ====================================== ` | Comentario o separador visual del código. |
| 319 | ` ast.parse(codigo, filename=str(RUTA)) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 320 | ` compile(codigo, str(RUTA), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 322 | ` RESPALDO.write_text( ` | Invoca ` RESPALDO.write_text ` con los argumentos indicados. |
| 323 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 322. |
| 324 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 325 | ` ) ` | Delimita la estructura de la instrucción de la línea 322. |
| 327 | ` RUTA.write_text( ` | Invoca ` RUTA.write_text ` con los argumentos indicados. |
| 328 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 327. |
| 329 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 330 | ` ) ` | Delimita la estructura de la instrucción de la línea 327. |
| 332 | ` print("RESERVAS GRAPHQL ACTUALIZADAS") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 333 | ` print("Respaldo creado correctamente.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 334 | ` print("Funciones anteriores conservadas.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 337 | ` if __name__ == "__main__": ` | Ejecuta esta rama si se cumple ` __name__ == '__main__' `. |
| 338 | ` actualizar() ` | Invoca ` actualizar ` con los argumentos indicados. |
