# backend/actualizar_schema_ventas.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../backend/actualizar_schema_ventas.py)

331 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from pathlib import Path ` | Importa ` Path ` desde ` pathlib `. |
| 3 | ` import ast ` | Importa ` ast `. |
| 5 | ` RUTA = Path("config/schema.py") ` | Asigna ` Path('config/schema.py') ` a ` RUTA `. |
| 6 | ` RESPALDO = Path("config/schema_respaldo_ventas.txt") ` | Asigna ` Path('config/schema_respaldo_ventas.txt') ` a ` RESPALDO `. |
| 9 | ` def insertar_antes(texto, marcador, contenido): ` | Define la función ` insertar_antes ` con los parámetros ` texto, marcador, contenido `. |
| 10 | ` cantidad = texto.count(marcador) ` | Asigna ` texto.count(marcador) ` a ` cantidad `. |
| 12 | ` if cantidad != 1: ` | Ejecuta esta rama si se cumple ` cantidad != 1 `. |
| 13 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 14 | ` f"Se encontró el marcador {cantidad} veces:\n" ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` f"{marcador}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 18 | ` return texto.replace( ` | Devuelve el resultado de ` texto.replace ` al llamador. |
| 19 | ` marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 20 | ` contenido + marcador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 21 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 18. |
| 22 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 25 | ` def actualizar(): ` | Define la función ` actualizar `. |
| 26 | ` if not RUTA.exists(): ` | Ejecuta esta rama si se cumple ` not RUTA.exists() `. |
| 27 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 28 | ` "No existe config/schema.py. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 29 | ` "Ejecuta desde la carpeta backend." ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 27. |
| 32 | ` original = RUTA.read_text(encoding="utf-8") ` | Asigna ` RUTA.read_text(encoding='utf-8') ` a ` original `. |
| 34 | ` if "class VentaAdministrativaType:" in original: ` | Ejecuta esta rama si se cumple ` 'class VentaAdministrativaType:' in original `. |
| 35 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 36 | ` "El módulo de Ventas ya está agregado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 39 | ` if RESPALDO.exists(): ` | Ejecuta esta rama si se cumple ` RESPALDO.exists() `. |
| 40 | ` raise RuntimeError( ` | Lanza la excepción el resultado de ` RuntimeError `. |
| 41 | ` "Ya existe el respaldo de Ventas. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 42 | ` "No se sobrescribirá." ` | Aporta un valor o parte de la instrucción iniciada en la línea 40. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 45 | ` codigo = original ` | Asigna ` original ` a ` codigo `. |
| 47 | ` # ====================================== ` | Comentario o separador visual del código. |
| 48 | ` # 1. IMPORTACIONES ` | Comentario que describe ` 1. IMPORTACIONES `. |
| 49 | ` # ====================================== ` | Comentario o separador visual del código. |
| 51 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 52 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` "from compradores.models import Comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 54 | ` """from comercial.models import DetalleVenta ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 56 | ` from comercial.ventas_services import ( ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 57 | ` registrar_venta_pendiente as servicio_registrar_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 58 | ` confirmar_venta as servicio_confirmar_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 59 | ` cancelar_venta_pendiente as servicio_cancelar_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 62 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 65 | ` # ====================================== ` | Comentario o separador visual del código. |
| 66 | ` # 2. TIPOS GRAPHQL ` | Comentario que describe ` 2. TIPOS GRAPHQL `. |
| 67 | ` # ====================================== ` | Comentario o separador visual del código. |
| 69 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 70 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` "@strawberry.type\nclass MovimientoLoteType:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 72 | ` """# ========================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 73 | ` # BOVIMEC - VENTAS ADMINISTRATIVAS ` | Comentario que describe ` BOVIMEC - VENTAS ADMINISTRATIVAS `. |
| 74 | ` # ========================================== ` | Comentario o separador visual del código. |
| 76 | ` @strawberry.type ` | Aplica ` @strawberry.type ` como decorador a la siguiente declaración. |
| 77 | ` class VentaAdministrativaType: ` | Declara una clase con el nombre ` VentaAdministrativaType `. |
| 78 | ` id: strawberry.ID ` | Especifica el valor o tipo de ` id ` mediante ` strawberry.ID `. |
| 79 | ` numero_venta: str ` | Especifica el valor o tipo de ` numero_venta ` mediante ` str `. |
| 80 | ` comprador: CompradorAdministrativoType ` | Especifica el valor o tipo de ` comprador ` mediante ` CompradorAdministrativoType `. |
| 81 | ` fecha: datetime ` | Especifica el valor o tipo de ` fecha ` mediante ` datetime `. |
| 82 | ` total: str ` | Especifica el valor o tipo de ` total ` mediante ` str `. |
| 83 | ` estado: str ` | Especifica el valor o tipo de ` estado ` mediante ` str `. |
| 84 | ` observacion: str ` | Especifica el valor o tipo de ` observacion ` mediante ` str `. |
| 85 | ` total_animales: int ` | Especifica el valor o tipo de ` total_animales ` mediante ` int `. |
| 88 | ` @strawberry.type ` | Aplica ` @strawberry.type ` como decorador a la siguiente declaración. |
| 89 | ` class AnimalVendidoType: ` | Declara una clase con el nombre ` AnimalVendidoType `. |
| 90 | ` id: strawberry.ID ` | Especifica el valor o tipo de ` id ` mediante ` strawberry.ID `. |
| 91 | ` codigo: str ` | Especifica el valor o tipo de ` codigo ` mediante ` str `. |
| 92 | ` nombre_identificador: str ` | Especifica el valor o tipo de ` nombre_identificador ` mediante ` str `. |
| 93 | ` raza: str ` | Especifica el valor o tipo de ` raza ` mediante ` str `. |
| 94 | ` precio_venta: str ` | Especifica el valor o tipo de ` precio_venta ` mediante ` str `. |
| 95 | ` estado: str ` | Especifica el valor o tipo de ` estado ` mediante ` str `. |
| 98 | ` @strawberry.type ` | Aplica ` @strawberry.type ` como decorador a la siguiente declaración. |
| 99 | ` class DetalleVentaAdministrativaType: ` | Declara una clase con el nombre ` DetalleVentaAdministrativaType `. |
| 100 | ` venta: VentaAdministrativaType ` | Especifica el valor o tipo de ` venta ` mediante ` VentaAdministrativaType `. |
| 101 | ` animales: List[AnimalVendidoType] ` | Especifica el valor o tipo de ` animales ` mediante ` List[AnimalVendidoType] `. |
| 104 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 105 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 107 | ` # ====================================== ` | Comentario o separador visual del código. |
| 108 | ` # 3. CONVERTIDORES ` | Comentario que describe ` 3. CONVERTIDORES `. |
| 109 | ` # ====================================== ` | Comentario o separador visual del código. |
| 111 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 112 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 113 | ` "def convertir_movimiento(", ` | Invoca ` convertir_movimiento ` con los argumentos indicados. |
| 114 | ` """def convertir_venta_administrativa( ` | Invoca ` convertir_venta_administrativa ` con los argumentos indicados. |
| 115 | ` venta: Venta, ` | Especifica el valor o tipo de ` venta ` mediante ` Venta `. |
| 116 | ` ) -> VentaAdministrativaType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 118 | ` return VentaAdministrativaType( ` | Devuelve ` VentaAdministrativaType( ` al llamador. |
| 119 | ` id=str(venta.pk), ` | Asigna o pasa ` str(venta.pk) ` al nombre ` id `. |
| 120 | ` numero_venta=venta.numero_venta, ` | Asigna o pasa ` venta.numero_venta ` al nombre ` numero_venta `. |
| 121 | ` comprador=convertir_comprador_administrativo( ` | Asigna o pasa ` convertir_comprador_administrativo( ` al nombre ` comprador `. |
| 122 | ` venta.comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 123 | ` ), ` | Delimita la estructura de la instrucción de la línea 111. |
| 124 | ` fecha=venta.fecha, ` | Asigna o pasa ` venta.fecha ` al nombre ` fecha `. |
| 125 | ` total=str(venta.total), ` | Asigna o pasa ` str(venta.total) ` al nombre ` total `. |
| 126 | ` estado=venta.estado, ` | Asigna o pasa ` venta.estado ` al nombre ` estado `. |
| 127 | ` observacion=venta.observacion or "", ` | Asigna o pasa ` venta.observacion or "" ` al nombre ` observacion `. |
| 128 | ` total_animales=venta.detalles.count(), ` | Asigna o pasa ` venta.detalles.count() ` al nombre ` total_animales `. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 132 | ` def convertir_animal_vendido( ` | Define la función ` convertir_animal_vendido `. |
| 133 | ` detalle: DetalleVenta, ` | Especifica el valor o tipo de ` detalle ` mediante ` DetalleVenta `. |
| 134 | ` ) -> AnimalVendidoType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 136 | ` animal = detalle.ganado ` | Asigna o pasa ` detalle.ganado ` al nombre ` animal `. |
| 138 | ` return AnimalVendidoType( ` | Devuelve ` AnimalVendidoType( ` al llamador. |
| 139 | ` id=str(animal.pk), ` | Asigna o pasa ` str(animal.pk) ` al nombre ` id `. |
| 140 | ` codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` codigo `. |
| 141 | ` nombre_identificador=animal.nombre_identificador, ` | Asigna o pasa ` animal.nombre_identificador ` al nombre ` nombre_identificador `. |
| 142 | ` raza=animal.raza.nombre, ` | Asigna o pasa ` animal.raza.nombre ` al nombre ` raza `. |
| 143 | ` precio_venta=str(detalle.precio_venta), ` | Asigna o pasa ` str(detalle.precio_venta) ` al nombre ` precio_venta `. |
| 144 | ` estado=animal.estado, ` | Asigna o pasa ` animal.estado ` al nombre ` estado `. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 148 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 149 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 151 | ` # ====================================== ` | Comentario o separador visual del código. |
| 152 | ` # 4. CONSULTAS GRAPHQL ` | Comentario que describe ` 4. CONSULTAS GRAPHQL `. |
| 153 | ` # ====================================== ` | Comentario o separador visual del código. |
| 155 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 156 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 157 | ` " @strawberry.field\n def razas_administrativas(", ` | Invoca ` razas_administrativas ` con los argumentos indicados. |
| 158 | ` """ # ====================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 159 | ` # LISTAR VENTAS ` | Comentario que describe ` LISTAR VENTAS `. |
| 160 | ` # ====================================== ` | Comentario o separador visual del código. |
| 162 | ` @strawberry.field ` | Aplica ` @strawberry.field ` como decorador a la siguiente declaración. |
| 163 | ` def ventas_administrativas( ` | Define la función ` ventas_administrativas `. |
| 164 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 165 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 166 | ` ) -> List[VentaAdministrativaType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 168 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 170 | ` ventas = ( ` | Asigna o pasa ` ( ` al nombre ` ventas `. |
| 171 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 172 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 173 | ` .prefetch_related("detalles") ` | Precarga relaciones en consultas agrupadas. |
| 174 | ` .order_by("-fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 177 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 178 | ` convertir_venta_administrativa(venta) ` | Invoca ` convertir_venta_administrativa ` con los argumentos indicados. |
| 179 | ` for venta in ventas ` | Recorre los elementos según ` venta in ventas `. |
| 180 | ` ] ` | Delimita la estructura de la instrucción de la línea 155. |
| 182 | ` # ====================================== ` | Comentario o separador visual del código. |
| 183 | ` # DETALLE DE VENTA ` | Comentario que describe ` DETALLE DE VENTA `. |
| 184 | ` # ====================================== ` | Comentario o separador visual del código. |
| 186 | ` @strawberry.field ` | Aplica ` @strawberry.field ` como decorador a la siguiente declaración. |
| 187 | ` def detalle_venta_administrativa( ` | Define la función ` detalle_venta_administrativa `. |
| 188 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 189 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 190 | ` venta_id: int, ` | Especifica el valor o tipo de ` venta_id ` mediante ` int `. |
| 191 | ` ) -> DetalleVentaAdministrativaType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 193 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 195 | ` venta = ( ` | Asigna o pasa ` ( ` al nombre ` venta `. |
| 196 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 197 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 198 | ` .filter(pk=venta_id) ` | Filtra los resultados con los criterios indicados. |
| 199 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 200 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 202 | ` if venta is None: ` | Decide si ejecuta la rama según ` venta is None `. |
| 203 | ` return None ` | Devuelve ` None ` al llamador. |
| 205 | ` detalles = ( ` | Asigna o pasa ` ( ` al nombre ` detalles `. |
| 206 | ` DetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 207 | ` .filter(venta_id=venta.pk) ` | Filtra los resultados con los criterios indicados. |
| 208 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 209 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 210 | ` "ganado__raza", ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 211 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 212 | ` .order_by("ganado__codigo") ` | Ordena la consulta por los campos indicados. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 215 | ` return DetalleVentaAdministrativaType( ` | Devuelve ` DetalleVentaAdministrativaType( ` al llamador. |
| 216 | ` venta=convertir_venta_administrativa( ` | Asigna o pasa ` convertir_venta_administrativa( ` al nombre ` venta `. |
| 217 | ` venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 218 | ` ), ` | Delimita la estructura de la instrucción de la línea 155. |
| 219 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 220 | ` convertir_animal_vendido(detalle) ` | Invoca ` convertir_animal_vendido ` con los argumentos indicados. |
| 221 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 222 | ` ], ` | Delimita la estructura de la instrucción de la línea 155. |
| 223 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 225 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 226 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 228 | ` # ====================================== ` | Comentario o separador visual del código. |
| 229 | ` # 5. INPUTS GRAPHQL ` | Comentario que describe ` 5. INPUTS GRAPHQL `. |
| 230 | ` # ====================================== ` | Comentario o separador visual del código. |
| 232 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 233 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 234 | ` "@strawberry.input\nclass RegistroGanadoInput:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 235 | ` """# ========================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 236 | ` # ENTRADAS PARA VENTAS ` | Comentario que describe ` ENTRADAS PARA VENTAS `. |
| 237 | ` # ========================================== ` | Comentario o separador visual del código. |
| 239 | ` @strawberry.input ` | Aplica ` @strawberry.input ` como decorador a la siguiente declaración. |
| 240 | ` class DetalleVentaInput: ` | Declara una clase con el nombre ` DetalleVentaInput `. |
| 241 | ` ganado_id: int ` | Especifica el valor o tipo de ` ganado_id ` mediante ` int `. |
| 242 | ` precio_venta: str ` | Especifica el valor o tipo de ` precio_venta ` mediante ` str `. |
| 245 | ` @strawberry.input ` | Aplica ` @strawberry.input ` como decorador a la siguiente declaración. |
| 246 | ` class RegistrarVentaInput: ` | Declara una clase con el nombre ` RegistrarVentaInput `. |
| 247 | ` comprador_id: int ` | Especifica el valor o tipo de ` comprador_id ` mediante ` int `. |
| 248 | ` detalles: List[DetalleVentaInput] ` | Especifica el valor o tipo de ` detalles ` mediante ` List[DetalleVentaInput] `. |
| 249 | ` observacion: str = "" ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 252 | ` @strawberry.input ` | Aplica ` @strawberry.input ` como decorador a la siguiente declaración. |
| 253 | ` class CancelarVentaInput: ` | Declara una clase con el nombre ` CancelarVentaInput `. |
| 254 | ` venta_id: int ` | Especifica el valor o tipo de ` venta_id ` mediante ` int `. |
| 255 | ` motivo: str = "" ` | Especifica el valor o tipo de ` motivo ` mediante ` str = "" `. |
| 258 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 259 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 261 | ` # ====================================== ` | Comentario o separador visual del código. |
| 262 | ` # 6. RESULTADOS ` | Comentario que describe ` 6. RESULTADOS `. |
| 263 | ` # ====================================== ` | Comentario o separador visual del código. |
| 265 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 266 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 267 | ` "@strawberry.type\nclass RegistroGanadoResultado:", ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 268 | ` """# ========================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 269 | ` # RESULTADO DE GESTION DE VENTAS ` | Comentario que describe ` RESULTADO DE GESTION DE VENTAS `. |
| 270 | ` # ========================================== ` | Comentario o separador visual del código. |
| 272 | ` @strawberry.type ` | Aplica ` @strawberry.type ` como decorador a la siguiente declaración. |
| 273 | ` class GestionVentaResultado: ` | Declara una clase con el nombre ` GestionVentaResultado `. |
| 274 | ` exito: bool ` | Especifica el valor o tipo de ` exito ` mediante ` bool `. |
| 275 | ` mensaje: str ` | Especifica el valor o tipo de ` mensaje ` mediante ` str `. |
| 276 | ` venta_id: int \| None = None ` | Especifica el valor o tipo de ` venta_id ` mediante ` int \| None = None `. |
| 279 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 280 | ` ) ` | Delimita la estructura de la instrucción de la línea 265. |
| 282 | ` # ====================================== ` | Comentario o separador visual del código. |
| 283 | ` # 7. MUTACIONES GRAPHQL ` | Comentario que describe ` 7. MUTACIONES GRAPHQL `. |
| 284 | ` # ====================================== ` | Comentario o separador visual del código. |
| 286 | ` codigo = insertar_antes( ` | Asigna el resultado de ` insertar_antes ` a ` codigo `. |
| 287 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 288 | ` " @strawberry.mutation\n def crear_comprador(", ` | Invoca ` crear_comprador ` con los argumentos indicados. |
| 289 | ` """ # ====================================== ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 290 | ` # REGISTRAR VENTA PENDIENTE ` | Comentario que describe ` REGISTRAR VENTA PENDIENTE `. |
| 291 | ` # ====================================== ` | Comentario o separador visual del código. |
| 293 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 294 | ` def registrar_venta_pendiente( ` | Define la función ` registrar_venta_pendiente `. |
| 295 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 296 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 297 | ` datos: RegistrarVentaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistrarVentaInput `. |
| 298 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 300 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 302 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 303 | ` venta = servicio_registrar_venta( ` | Asigna o pasa ` servicio_registrar_venta( ` al nombre ` venta `. |
| 304 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 305 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 306 | ` { ` | Delimita la estructura de la instrucción de la línea 286. |
| 307 | ` "ganado_id": detalle.ganado_id, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` detalle.ganado_id `. |
| 308 | ` "precio_venta": detalle.precio_venta, ` | Especifica el valor o tipo de ` precio_venta ` mediante ` detalle.precio_venta `. |
| 309 | ` } ` | Delimita la estructura de la instrucción de la línea 286. |
| 310 | ` for detalle in datos.detalles ` | Recorre los elementos según ` detalle in datos.detalles `. |
| 311 | ` ], ` | Delimita la estructura de la instrucción de la línea 286. |
| 312 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 313 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 314 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 316 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 317 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 318 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 319 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 320 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 321 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 323 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 324 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 325 | ` mensaje="Venta pendiente registrada correctamente.", ` | Asigna o pasa ` "Venta pendiente registrada correctamente." ` al nombre ` mensaje `. |
| 326 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 327 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 329 | ` # ====================================== ` | Comentario o separador visual del código. |
| 330 | ` # CONFIRMAR VENTA ` | Comentario que describe ` CONFIRMAR VENTA `. |
| 331 | ` # ====================================== ` | Comentario o separador visual del código. |
| 333 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 334 | ` def confirmar_venta_administrativa( ` | Define la función ` confirmar_venta_administrativa `. |
| 335 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 336 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 337 | ` venta_id: int, ` | Especifica el valor o tipo de ` venta_id ` mediante ` int `. |
| 338 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 340 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 342 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 343 | ` venta = servicio_confirmar_venta( ` | Asigna o pasa ` servicio_confirmar_venta( ` al nombre ` venta `. |
| 344 | ` venta_id=venta_id, ` | Asigna o pasa ` venta_id ` al nombre ` venta_id `. |
| 345 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 346 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 348 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 349 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 350 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 351 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 352 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 353 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 355 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 356 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 357 | ` mensaje="Venta confirmada correctamente.", ` | Asigna o pasa ` "Venta confirmada correctamente." ` al nombre ` mensaje `. |
| 358 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 359 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 361 | ` # ====================================== ` | Comentario o separador visual del código. |
| 362 | ` # CANCELAR VENTA PENDIENTE ` | Comentario que describe ` CANCELAR VENTA PENDIENTE `. |
| 363 | ` # ====================================== ` | Comentario o separador visual del código. |
| 365 | ` @strawberry.mutation ` | Aplica ` @strawberry.mutation ` como decorador a la siguiente declaración. |
| 366 | ` def cancelar_venta_administrativa( ` | Define la función ` cancelar_venta_administrativa `. |
| 367 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 368 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 369 | ` datos: CancelarVentaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` CancelarVentaInput `. |
| 370 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 372 | ` usuario = verificar_administrador(info) ` | Asigna o pasa ` verificar_administrador(info) ` al nombre ` usuario `. |
| 374 | ` try: ` | Inicia un bloque que maneja posibles errores. |
| 375 | ` venta = servicio_cancelar_venta( ` | Asigna o pasa ` servicio_cancelar_venta( ` al nombre ` venta `. |
| 376 | ` venta_id=datos.venta_id, ` | Asigna o pasa ` datos.venta_id ` al nombre ` venta_id `. |
| 377 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 378 | ` motivo=datos.motivo, ` | Asigna o pasa ` datos.motivo ` al nombre ` motivo `. |
| 379 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 381 | ` except ValidationError as error: ` | Atiende la excepción que se produjo en el bloque anterior. |
| 382 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 383 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 384 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 385 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 386 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 388 | ` return GestionVentaResultado( ` | Devuelve ` GestionVentaResultado( ` al llamador. |
| 389 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 390 | ` mensaje="Venta cancelada correctamente.", ` | Asigna o pasa ` "Venta cancelada correctamente." ` al nombre ` mensaje `. |
| 391 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 392 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 394 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 395 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 397 | ` # ====================================== ` | Comentario o separador visual del código. |
| 398 | ` # 8. VALIDAR Y GUARDAR ` | Comentario que describe ` 8. VALIDAR Y GUARDAR `. |
| 399 | ` # ====================================== ` | Comentario o separador visual del código. |
| 401 | ` ast.parse(codigo, filename=str(RUTA)) ` | Invoca ` ast.parse ` con los argumentos indicados. |
| 402 | ` compile(codigo, str(RUTA), "exec") ` | Invoca ` compile ` con los argumentos indicados. |
| 404 | ` RESPALDO.write_text( ` | Invoca ` RESPALDO.write_text ` con los argumentos indicados. |
| 405 | ` original, ` | Aporta un valor o parte de la instrucción iniciada en la línea 404. |
| 406 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 407 | ` ) ` | Delimita la estructura de la instrucción de la línea 404. |
| 409 | ` RUTA.write_text( ` | Invoca ` RUTA.write_text ` con los argumentos indicados. |
| 410 | ` codigo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 409. |
| 411 | ` encoding="utf-8", ` | Asigna o pasa ` "utf-8" ` al nombre ` encoding `. |
| 412 | ` ) ` | Delimita la estructura de la instrucción de la línea 409. |
| 414 | ` print("VENTAS GRAPHQL INCORPORADAS") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 415 | ` print("Respaldo creado correctamente.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 416 | ` print("Modulos anteriores conservados.") ` | Solicita la impresión del documento cuando el receptor es la ventana. |
| 419 | ` if __name__ == "__main__": ` | Ejecuta esta rama si se cumple ` __name__ == '__main__' `. |
| 420 | ` actualizar() ` | Invoca ` actualizar ` con los argumentos indicados. |
