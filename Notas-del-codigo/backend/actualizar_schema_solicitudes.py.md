# backend/actualizar_schema_solicitudes.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/actualizar_schema_solicitudes.py)

281 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 3 | ` import ast ` | Importa ` ast `. |
| 5 | ` RUTA = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` RUTA `. |
| 8 | ` def insertar_antes(texto, marcador, contenido): ` | Define la función ` insertar_antes ` con los parámetros ` texto, marcador, contenido `. |
| 9 | ` if texto.count(marcador) != 1: ` | Ejecuta esta rama si se cumple ` texto.count(marcador) != 1 `. |
| 10 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 11 | ` f"No se encontró un marcador único:\n{marcador}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 12 | ` ) ` | Delimita la estructura de la instrucción de la línea 10. |
| 13 | ` return texto.replace( ` | Devuelve el resultado de ` texto.replace ` al llamador. |
| 14 | ` marcador, contenido + marcador, 1 ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 18 | ` def actualizar(): ` | Define la función ` actualizar `. |
| 19 | ` if not RUTA.exists(): ` | Ejecuta esta rama si se cumple ` not RUTA.exists() `. |
| 20 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 21 | ` "No existe config/schema.py. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 22 | ` "Ejecuta desde la carpeta backend." ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 25 | ` original = RUTA.read_text(encoding="utf-8") ` | Asigna ` RUTA.read_text(encoding='utf-8') ` a ` original `. |
| 27 | ` if "class SolicitudAdministrativaType:" in original: ` | Ejecuta esta rama si se cumple ` 'class SolicitudAdministrativaType:' in original `. |
| 28 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 29 | ` "Las operaciones de solicitudes ya parecen " ` | Aporta un valor o parte de la instrucción iniciada en la línea 28. |
| 30 | ` "estar incorporadas. No se duplicará el código." ` | Aporta un valor o parte de la instrucción iniciada en la línea 28. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 33 | ` # Guardar copia antes de modificar ` | Comentario que describe ` Guardar copia antes de modificar `. |
| 34 | ` respaldo = Path( ` | Asigna el resultado de ` Path ` a ` respaldo `. |
| 35 | ` "config/schema_respaldo_solicitudes.txt" ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 37 | ` if respaldo.exists(): ` | Ejecuta esta rama si se cumple ` respaldo.exists() `. |
| 38 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 39 | ` "Ya existe el respaldo de esta actualización. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 40 | ` "No se sobrescribirá." ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 41 | ` ) ` | Delimita la estructura de la instrucción de la línea 38. |
| 43 | ` # Separar pruebas que se pegaron accidentalmente ` | Comentario que describe ` Separar pruebas que se pegaron accidentalmente `. |
| 44 | ` marcador_pruebas = ( ` | Asigna ` '# BOVIMEC - PRUEBAS ADMINISTRATIVAS DE COMPRADORES' ` a ` marcador_pruebas `. |
| 45 | ` "# BOVIMEC - PRUEBAS ADMINISTRATIVAS DE COMPRADORES" ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 48 | ` codigo = original ` | Asigna ` original ` a ` codigo `. |
| 50 | ` if marcador_pruebas in codigo: ` | Ejecuta esta rama si se cumple ` marcador_pruebas in codigo `. |
| 51 | ` inicio = codigo.find( ` | Asigna el resultado de ` codigo.find ` a ` inicio `. |
| 52 | ` "# ==========================================", ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` codigo.find("schema = strawberry.Schema(") ` | Invoca ` codigo.find ` con los argumentos indicados. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 56 | ` if inicio == -1: ` | Ejecuta esta rama si se cumple ` inicio == -1 `. |
| 57 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 58 | ` "No se pudo separar el código de pruebas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 57. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 57. |
| 61 | ` pruebas = codigo[inicio:] ` | Asigna ` codigo[inicio:] ` a ` pruebas `. |
| 63 | ` Path( ` | Invoca ` Path('config/pruebas_compradores_separadas.txt').write_text ` con los argumentos indicados. |
| 64 | ` "config/pruebas_compradores_separadas.txt" ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` ).write_text(pruebas, encoding="utf-8") ` | Invoca ` .write_text ` con los argumentos indicados. |
| 67 | ` codigo = codigo[:inicio].rstrip() + "\n" ` | Asigna ` codigo[:inicio].rstrip() + '\n' ` a ` codigo `. |
| 69 | ` # 1. Importaciones ` | Comentario que describe ` 1. Importaciones `. |
| 70 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 71 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 72 | ` "from compradores.models import Comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 73 | ` """from comercial.models import DetalleSolicitud ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 74 | ` from comercial.services import ( ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 75 | ` registrar_solicitud_administrativa, ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 76 | ` actualizar_estado_solicitud, ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 79 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 70. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 82 | ` # 2. Tipos GraphQL ` | Comentario que describe ` 2. Tipos GraphQL `. |
| 83 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 84 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 85 | ` "@strawberry.type\nclass MovimientoLoteType:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 86 | ` """@strawberry.type ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 87 | ` class AnimalSolicitadoType: ` | Declara una clase con el nombre ` AnimalSolicitadoType `. |
| 88 | ` id: strawberry.ID ` | Especifica el valor o tipo de ` id ` mediante ` strawberry.ID `. |
| 89 | ` codigo: str ` | Especifica el valor o tipo de ` codigo ` mediante ` str `. |
| 90 | ` nombre_identificador: str ` | Especifica el valor o tipo de ` nombre_identificador ` mediante ` str `. |
| 91 | ` raza: str ` | Especifica el valor o tipo de ` raza ` mediante ` str `. |
| 92 | ` sexo: str ` | Especifica el valor o tipo de ` sexo ` mediante ` str `. |
| 93 | ` precio: str ` | Especifica el valor o tipo de ` precio ` mediante ` str `. |
| 94 | ` estado: str ` | Especifica el valor o tipo de ` estado ` mediante ` str `. |
| 97 | ` @strawberry.type ` | Aplica ` @strawberry.type ` como decorador a la siguiente declaración. |
| 98 | ` class SolicitudAdministrativaType: ` | Declara una clase con el nombre ` SolicitudAdministrativaType `. |
| 99 | ` id: strawberry.ID ` | Especifica el valor o tipo de ` id ` mediante ` strawberry.ID `. |
| 100 | ` comprador: CompradorAdministrativoType ` | Especifica el valor o tipo de ` comprador ` mediante ` CompradorAdministrativoType `. |
| 101 | ` fecha: datetime ` | Especifica el valor o tipo de ` fecha ` mediante ` datetime `. |
| 102 | ` estado: str ` | Especifica el valor o tipo de ` estado ` mediante ` str `. |
| 103 | ` observacion: str ` | Especifica el valor o tipo de ` observacion ` mediante ` str `. |
| 104 | ` total_animales: int ` | Especifica el valor o tipo de ` total_animales ` mediante ` int `. |
| 107 | ` @strawberry.type ` | Aplica ` @strawberry.type ` como decorador a la siguiente declaración. |
| 108 | ` class DetalleSolicitudAdministrativaType: ` | Declara una clase con el nombre ` DetalleSolicitudAdministrativaType `. |
| 109 | ` solicitud: SolicitudAdministrativaType ` | Especifica el valor o tipo de ` solicitud ` mediante ` SolicitudAdministrativaType `. |
| 110 | ` animales: List[AnimalSolicitadoType] ` | Especifica el valor o tipo de ` animales ` mediante ` List[AnimalSolicitadoType] `. |
| 113 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 116 | ` # 3. Conversiones ` | Comentario que describe ` 3. Conversiones `. |
| 117 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 118 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 119 | ` "def convertir_movimiento(", ` | Invoca ` convertir_movimiento ` con los argumentos indicados. |
| 120 | ` """def convertir_solicitud_administrativa( ` | Invoca ` convertir_solicitud_administrativa ` con los argumentos indicados. |
| 121 | ` solicitud: SolicitudCompra, ` | Especifica el valor o tipo de ` solicitud ` mediante ` SolicitudCompra `. |
| 122 | ` ) -> SolicitudAdministrativaType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 124 | ` return SolicitudAdministrativaType( ` | Devuelve ` SolicitudAdministrativaType( ` al llamador. |
| 125 | ` id=str(solicitud.pk), ` | Asigna o pasa ` str(solicitud.pk) ` al nombre ` id `. |
| 126 | ` comprador=convertir_comprador_administrativo( ` | Asigna o pasa ` convertir_comprador_administrativo( ` al nombre ` comprador `. |
| 127 | ` solicitud.comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 128 | ` ), ` | Delimita la estructura de la instrucción de la línea 117. |
| 129 | ` fecha=solicitud.fecha, ` | Asigna o pasa ` solicitud.fecha ` al nombre ` fecha `. |
| 130 | ` estado=solicitud.estado, ` | Asigna o pasa ` solicitud.estado ` al nombre ` estado `. |
| 131 | ` observacion=solicitud.observacion or "", ` | Asigna o pasa ` solicitud.observacion or "" ` al nombre ` observacion `. |
| 132 | ` total_animales=solicitud.detalles.count(), ` | Asigna o pasa ` solicitud.detalles.count() ` al nombre ` total_animales `. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 136 | ` def convertir_animal_solicitado( ` | Define la función ` convertir_animal_solicitado `. |
| 137 | ` detalle: DetalleSolicitud, ` | Especifica el valor o tipo de ` detalle ` mediante ` DetalleSolicitud `. |
| 138 | ` ) -> AnimalSolicitadoType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 140 | ` animal = detalle.ganado ` | Asigna o pasa ` detalle.ganado ` al nombre ` animal `. |
| 142 | ` return AnimalSolicitadoType( ` | Devuelve ` AnimalSolicitadoType( ` al llamador. |
| 143 | ` id=str(animal.pk), ` | Asigna o pasa ` str(animal.pk) ` al nombre ` id `. |
| 144 | ` codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` codigo `. |
| 145 | ` nombre_identificador=animal.nombre_identificador, ` | Asigna o pasa ` animal.nombre_identificador ` al nombre ` nombre_identificador `. |
| 146 | ` raza=animal.raza.nombre, ` | Asigna o pasa ` animal.raza.nombre ` al nombre ` raza `. |
| 147 | ` sexo=animal.sexo, ` | Asigna o pasa ` animal.sexo ` al nombre ` sexo `. |
| 148 | ` precio=str(animal.precio), ` | Asigna o pasa ` str(animal.precio) ` al nombre ` precio `. |
| 149 | ` estado=animal.estado, ` | Asigna o pasa ` animal.estado ` al nombre ` estado `. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 153 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 154 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 156 | ` # 4. Consultas GraphQL ` | Comentario que describe ` 4. Consultas GraphQL `. |
| 157 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 158 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 159 | ` " @strawberry.field\n def razas_administrativas(", ` | Invoca ` razas_administrativas ` con los argumentos indicados. |
| 160 | ` """ # ====================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 161 | ` # SOLICITUDES ADMINISTRATIVAS ` | Comentario que describe ` SOLICITUDES ADMINISTRATIVAS `. |
| 162 | ` # ====================================== ` | Comentario o separador visual del código. |
| 164 | ` @strawberry.field ` | Aplica ` @strawberry.field ` como decorador a la siguiente declaración. |
| 165 | ` def solicitudes_administrativas( ` | Define la función ` solicitudes_administrativas `. |
| 166 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 167 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 168 | ` ) -> List[SolicitudAdministrativaType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 170 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 172 | ` solicitudes = ( ` | Asigna o pasa ` ( ` al nombre ` solicitudes `. |
| 173 | ` SolicitudCompra.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 174 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 175 | ` .prefetch_related("detalles") ` | Precarga relaciones en consultas agrupadas. |
| 176 | ` .order_by("-fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 179 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 180 | ` convertir_solicitud_administrativa(s) ` | Invoca ` convertir_solicitud_administrativa ` con los argumentos indicados. |
| 181 | ` for s in solicitudes ` | Recorre los elementos según ` s in solicitudes `. |
| 182 | ` ] ` | Delimita la estructura de la instrucción de la línea 157. |
| 184 | ` @strawberry.field ` | Aplica ` @strawberry.field ` como decorador a la siguiente declaración. |
| 185 | ` def detalle_solicitud_administrativa( ` | Define la función ` detalle_solicitud_administrativa `. |
| 186 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 187 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 188 | ` solicitud_id: int, ` | Especifica el valor o tipo de ` solicitud_id ` mediante ` int `. |
| 189 | ` ) -> DetalleSolicitudAdministrativaType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 191 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 193 | ` solicitud = ( ` | Asigna o pasa ` ( ` al nombre ` solicitud `. |
| 194 | ` SolicitudCompra.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 195 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 196 | ` .filter(pk=solicitud_id) ` | Filtra los resultados con los criterios indicados. |
| 197 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 200 | ` if solicitud is None: ` | Decide si ejecuta la rama según ` solicitud is None `. |
| 201 | ` return None ` | Devuelve ` None ` al llamador. |
| 203 | ` detalles = ( ` | Asigna o pasa ` ( ` al nombre ` detalles `. |
| 204 | ` DetalleSolicitud.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 205 | ` .filter(solicitud_id=solicitud.pk) ` | Filtra los resultados con los criterios indicados. |
| 206 | ` .select_related("ganado", "ganado__raza") ` | Incluye relaciones en la misma consulta. |
| 207 | ` .order_by("ganado__codigo") ` | Ordena la consulta por los campos indicados. |
| 208 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 210 | ` return DetalleSolicitudAdministrativaType( ` | Devuelve ` DetalleSolicitudAdministrativaType( ` al llamador. |
| 211 | ` solicitud=convertir_solicitud_administrativa( ` | Asigna o pasa ` convertir_solicitud_administrativa( ` al nombre ` solicitud `. |
| 212 | ` solicitud ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 213 | ` ), ` | Delimita la estructura de la instrucción de la línea 157. |
| 214 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 215 | ` convertir_animal_solicitado(d) ` | Invoca ` convertir_animal_solicitado ` con los argumentos indicados. |
| 216 | ` for d in detalles ` | Recorre los elementos según ` d in detalles `. |
| 217 | ` ], ` | Delimita la estructura de la instrucción de la línea 157. |
| 218 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 220 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 221 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 223 | ` # 5. Entradas de datos ` | Comentario que describe ` 5. Entradas de datos `. |
| 224 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 225 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 226 | ` "@strawberry.input\nclass RegistroGanadoInput:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 227 | ` """@strawberry.input ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 228 | ` class RegistroSolicitudAdministrativaInput: ` | Declara una clase con el nombre ` RegistroSolicitudAdministrativaInput `. |
| 229 | ` comprador_id: int ` | Especifica el valor o tipo de ` comprador_id ` mediante ` int `. |
| 230 | ` ganado_ids: List[int] ` | Especifica el valor o tipo de ` ganado_ids ` mediante ` List[int] `. |
| 231 | ` observacion: str = "" ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 234 | ` @strawberry.input ` | Aplica ` @strawberry.input ` como decorador a la siguiente declaración. |
| 235 | ` class ActualizarEstadoSolicitudInput: ` | Declara una clase con el nombre ` ActualizarEstadoSolicitudInput `. |
| 236 | ` solicitud_id: int ` | Especifica el valor o tipo de ` solicitud_id ` mediante ` int `. |
| 237 | ` estado: str ` | Especifica el valor o tipo de ` estado ` mediante ` str `. |
| 238 | ` observacion: str \| None = None ` | Especifica el valor o tipo de ` observacion ` mediante ` str \| None = None `. |
| 241 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 224. |
| 242 | ` ) ` | Delimita la estructura de la instrucción de la línea 224. |
| 244 | ` # 6. Resultados GraphQL ` | Comentario que describe ` 6. Resultados GraphQL `. |
| 245 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 246 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 247 | ` "@strawberry.type\nclass RegistroGanadoResultado:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 248 | ` """@strawberry.type ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 249 | ` class GestionSolicitudResultado: ` | Declara una clase con el nombre ` GestionSolicitudResultado `. |
| 250 | ` exito: bool ` | Especifica el valor o tipo de ` exito ` mediante ` bool `. |
| 251 | ` mensaje: str ` | Especifica el valor o tipo de ` mensaje ` mediante ` str `. |
| 252 | ` solicitud_id: int \| None = None ` | Especifica el valor o tipo de ` solicitud_id ` mediante ` int \| None = None `. |
| 255 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 256 | ` ) ` | Delimita la estructura de la instrucción de la línea 245. |
| 258 | ` # 7. Mutaciones ` | Comentario que describe ` 7. Mutaciones `. |
| 259 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 260 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 261 | ` " @strawberry.mutation\n def crear_comprador(", ` | Invoca ` crear_comprador ` con los argumentos indicados. |
| 262 | ` """ # ====================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 263 | ` # REGISTRAR SOLICITUD ADMINISTRATIVA ` | Comentario que describe ` REGISTRAR SOLICITUD ADMINISTRATIVA `. |
| 264 | ` # ====================================== ` | Comentario o separador visual del código. |
| 266 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 267 | ` def crear_solicitud_administrativa( ` | Define la función ` crear_solicitud_administrativa `. |
| 268 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 269 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 270 | ` datos: RegistroSolicitudAdministrativaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroSolicitudAdministrativaInput `. |
| 271 | ` ) -> GestionSolicitudResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 273 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 275 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 276 | ` solicitud = registrar_solicitud_administrativa( ` | Asigna o pasa ` registrar_solicitud_administrativa( ` al nombre ` solicitud `. |
| 277 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 278 | ` ganado_ids=datos.ganado_ids, ` | Asigna o pasa ` datos.ganado_ids ` al nombre ` ganado_ids `. |
| 279 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 280 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 281 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 283 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 284 | ` return GestionSolicitudResultado( ` | Devuelve ` GestionSolicitudResultado( ` al llamador. |
| 285 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 286 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 287 | ` solicitud_id=None, ` | Asigna o pasa ` None ` al nombre ` solicitud_id `. |
| 288 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 290 | ` return GestionSolicitudResultado( ` | Devuelve ` GestionSolicitudResultado( ` al llamador. |
| 291 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 292 | ` mensaje="Solicitud registrada correctamente.", ` | Asigna o pasa ` "Solicitud registrada correctamente." ` al nombre ` mensaje `. |
| 293 | ` solicitud_id=solicitud.pk, ` | Asigna o pasa ` solicitud.pk ` al nombre ` solicitud_id `. |
| 294 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 296 | ` # ====================================== ` | Comentario o separador visual del código. |
| 297 | ` # ACTUALIZAR ESTADO DE SOLICITUD ` | Comentario que describe ` ACTUALIZAR ESTADO DE SOLICITUD `. |
| 298 | ` # ====================================== ` | Comentario o separador visual del código. |
| 300 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 301 | ` def actualizar_estado_solicitud( ` | Define la función ` actualizar_estado_solicitud `. |
| 302 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 303 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 304 | ` datos: ActualizarEstadoSolicitudInput, ` | Especifica el valor o tipo de ` datos ` mediante ` ActualizarEstadoSolicitudInput `. |
| 305 | ` ) -> GestionSolicitudResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 307 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 309 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 310 | ` solicitud = actualizar_estado_solicitud( ` | Asigna o pasa ` actualizar_estado_solicitud( ` al nombre ` solicitud `. |
| 311 | ` solicitud_id=datos.solicitud_id, ` | Asigna o pasa ` datos.solicitud_id ` al nombre ` solicitud_id `. |
| 312 | ` estado=datos.estado, ` | Asigna o pasa ` datos.estado ` al nombre ` estado `. |
| 313 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 314 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 315 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 317 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 318 | ` return GestionSolicitudResultado( ` | Devuelve ` GestionSolicitudResultado( ` al llamador. |
| 319 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 320 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 321 | ` solicitud_id=None, ` | Asigna o pasa ` None ` al nombre ` solicitud_id `. |
| 322 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 324 | ` return GestionSolicitudResultado( ` | Devuelve ` GestionSolicitudResultado( ` al llamador. |
| 325 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 326 | ` mensaje="Solicitud actualizada correctamente.", ` | Asigna o pasa ` "Solicitud actualizada correctamente." ` al nombre ` mensaje `. |
| 327 | ` solicitud_id=solicitud.pk, ` | Asigna o pasa ` solicitud.pk ` al nombre ` solicitud_id `. |
| 328 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 330 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 331 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 333 | ` # Validar que el archivo sea Python válido ` | Comentario que describe ` Validar que el archivo sea Python válido `. |
| 334 | ` ast.parse(codigo, filename=str(RUTA)) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 335 | ` compile(codigo, str(RUTA), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 337 | ` respaldo.write_text( ` | Invoca ` respaldo.write_text ` con los argumentos indicados. |
| 338 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 337. |
| 339 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 340 | ` ) ` | Delimita la estructura de la instrucción de la línea 337. |
| 342 | ` RUTA.write_text( ` | Invoca ` RUTA.write_text ` con los argumentos indicados. |
| 343 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 342. |
| 344 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 345 | ` ) ` | Delimita la estructura de la instrucción de la línea 342. |
| 347 | ` print("Esquema de solicitudes actualizado.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 348 | ` print("Respaldo creado correctamente.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 349 | ` print("Funciones existentes conservadas.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 352 | ` if __name__ == "__main__": ` | Ejecuta esta rama si se cumple ` __name__ == '__main__' `. |
| 353 | ` actualizar() ` | Invoca ` actualizar ` con los argumentos indicados. |
