# backend/finanzas/graphql.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/finanzas/graphql.py)

296 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` import strawberry ` | Importa ` strawberry `. |
| 6 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 8 | ` from django.core.exceptions import ( ` | Importa ` PermissionDenied, ValidationError ` desde ` django.core.exceptions `. |
| 9 | ` PermissionDenied, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 10 | ` ValidationError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 8. |
| 12 | ` from django.db import IntegrityError, transaction ` | Importa ` IntegrityError, transaction ` desde ` django.db `. |
| 14 | ` from finanzas.models import ( ` | Importa ` ProveedorGanado, CompraGanado ` desde ` finanzas.models `. |
| 15 | ` ProveedorGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` CompraGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 19 | ` from finanzas.services.compras_services import ( ` | Importa ` DetalleCompraEntrada, registrar_compra_ganado ` desde ` finanzas.services.compras_services `. |
| 20 | ` DetalleCompraEntrada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 21 | ` registrar_compra_ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 22 | ` ) ` | Delimita la estructura de la instrucción de la línea 19. |
| 25 | ` # ========================================== ` | Comentario o separador visual del código. |
| 26 | ` # SEGURIDAD ADMINISTRATIVA ` | Comentario que describe ` SEGURIDAD ADMINISTRATIVA `. |
| 27 | ` # ========================================== ` | Comentario o separador visual del código. |
| 29 | ` def exigir_administrador(info: Info) -> None: ` | Define la función ` exigir_administrador ` con los parámetros ` info `. |
| 30 | ` contexto = info.context ` | Asigna ` info.context ` a ` contexto `. |
| 32 | ` if isinstance(contexto, dict): ` | Ejecuta esta rama si se cumple ` isinstance(contexto, dict) `. |
| 33 | ` request = contexto.get("request") ` | Asigna ` contexto.get('request') ` a ` request `. |
| 34 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 35 | ` request = getattr(contexto, "request", None) ` | Asigna ` getattr(contexto, 'request', None) ` a ` request `. |
| 37 | ` usuario = getattr(request, "user", None) ` | Asigna ` getattr(request, 'user', None) ` a ` usuario `. |
| 39 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not usuario.is_authenticated or (not usuario.is_active) or (not usuario.is_staff) `. |
| 40 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 41 | ` or not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 42 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 43 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 44 | ` ): ` | Delimita la estructura de la instrucción de la línea 39. |
| 45 | ` raise PermissionDenied( ` | Lanza la excepción el resultado de ` PermissionDenied `. |
| 46 | ` "Debes iniciar sesión como administrador." ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 50 | ` # ========================================== ` | Comentario o separador visual del código. |
| 51 | ` # VALIDACIÓN DE IDENTIFICADORES ` | Comentario que describe ` VALIDACIÓN DE IDENTIFICADORES `. |
| 52 | ` # ========================================== ` | Comentario o separador visual del código. |
| 54 | ` def validar_id(valor: strawberry.ID) -> int: ` | Define la función ` validar_id ` con los parámetros ` valor `. |
| 55 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 56 | ` numero = int(str(valor)) ` | Asigna ` int(str(valor)) ` a ` numero `. |
| 57 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 58 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 59 | ` "El identificador no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 60 | ` ) from None ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 62 | ` if numero <= 0: ` | Ejecuta esta rama si se cumple ` numero <= 0 `. |
| 63 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 64 | ` "El identificador debe ser positivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 63. |
| 67 | ` return numero ` | Devuelve ` numero ` al llamador. |
| 70 | ` # ========================================== ` | Comentario o separador visual del código. |
| 71 | ` # TIPOS GRAPHQL ` | Comentario que describe ` TIPOS GRAPHQL `. |
| 72 | ` # ========================================== ` | Comentario o separador visual del código. |
| 74 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ProveedorGanadoTipo `. |
| 75 | ` class ProveedorGanadoTipo: ` | Define la clase ` ProveedorGanadoTipo `. |
| 76 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 77 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 78 | ` numero_documento: str \| None ` | Declara el tipo ` str \| None ` para ` numero_documento `. |
| 79 | ` telefono: str ` | Declara el tipo ` str ` para ` telefono `. |
| 80 | ` direccion: str ` | Declara el tipo ` str ` para ` direccion `. |
| 81 | ` activo: bool ` | Declara el tipo ` bool ` para ` activo `. |
| 84 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` DetalleCompraGanadoTipo `. |
| 85 | ` class DetalleCompraGanadoTipo: ` | Define la clase ` DetalleCompraGanadoTipo `. |
| 86 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 87 | ` ganado_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` ganado_id `. |
| 88 | ` precio_compra: str ` | Declara el tipo ` str ` para ` precio_compra `. |
| 91 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CompraGanadoTipo `. |
| 92 | ` class CompraGanadoTipo: ` | Define la clase ` CompraGanadoTipo `. |
| 93 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 94 | ` proveedor_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` proveedor_id `. |
| 95 | ` proveedor_nombre: str ` | Declara el tipo ` str ` para ` proveedor_nombre `. |
| 96 | ` fecha_compra: date ` | Declara el tipo ` date ` para ` fecha_compra `. |
| 97 | ` observaciones: str ` | Declara el tipo ` str ` para ` observaciones `. |
| 98 | ` total: str ` | Declara el tipo ` str ` para ` total `. |
| 99 | ` detalles: list[DetalleCompraGanadoTipo] ` | Declara el tipo ` list[DetalleCompraGanadoTipo] ` para ` detalles `. |
| 102 | ` # ========================================== ` | Comentario o separador visual del código. |
| 103 | ` # TIPOS DE ENTRADA ` | Comentario que describe ` TIPOS DE ENTRADA `. |
| 104 | ` # ========================================== ` | Comentario o separador visual del código. |
| 106 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` NuevoProveedorGanadoInput `. |
| 107 | ` class NuevoProveedorGanadoInput: ` | Define la clase ` NuevoProveedorGanadoInput `. |
| 108 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 109 | ` numero_documento: str \| None = None ` | Asigna ` None ` a ` numero_documento `. |
| 110 | ` telefono: str = "" ` | Asigna ` '' ` a ` telefono `. |
| 111 | ` direccion: str = "" ` | Asigna ` '' ` a ` direccion `. |
| 114 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` DetalleCompraGanadoInput `. |
| 115 | ` class DetalleCompraGanadoInput: ` | Define la clase ` DetalleCompraGanadoInput `. |
| 116 | ` ganado_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` ganado_id `. |
| 117 | ` precio_compra: str ` | Declara el tipo ` str ` para ` precio_compra `. |
| 120 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` NuevaCompraGanadoInput `. |
| 121 | ` class NuevaCompraGanadoInput: ` | Define la clase ` NuevaCompraGanadoInput `. |
| 122 | ` proveedor_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` proveedor_id `. |
| 123 | ` fecha_compra: date ` | Declara el tipo ` date ` para ` fecha_compra `. |
| 124 | ` detalles: list[DetalleCompraGanadoInput] ` | Declara el tipo ` list[DetalleCompraGanadoInput] ` para ` detalles `. |
| 125 | ` observaciones: str = "" ` | Asigna ` '' ` a ` observaciones `. |
| 128 | ` # ========================================== ` | Comentario o separador visual del código. |
| 129 | ` # RESULTADOS ` | Comentario que describe ` RESULTADOS `. |
| 130 | ` # ========================================== ` | Comentario o separador visual del código. |
| 132 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoProveedorGanado `. |
| 133 | ` class ResultadoProveedorGanado: ` | Define la clase ` ResultadoProveedorGanado `. |
| 134 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 135 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 136 | ` proveedor: ProveedorGanadoTipo \| None ` | Declara el tipo ` ProveedorGanadoTipo \| None ` para ` proveedor `. |
| 139 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoCompraGanado `. |
| 140 | ` class ResultadoCompraGanado: ` | Define la clase ` ResultadoCompraGanado `. |
| 141 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 142 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 143 | ` compra: CompraGanadoTipo \| None ` | Declara el tipo ` CompraGanadoTipo \| None ` para ` compra `. |
| 146 | ` # ========================================== ` | Comentario o separador visual del código. |
| 147 | ` # CONVERSIÓN DE MODELOS A GRAPHQL ` | Comentario que describe ` CONVERSIÓN DE MODELOS A GRAPHQL `. |
| 148 | ` # ========================================== ` | Comentario o separador visual del código. |
| 150 | ` def convertir_proveedor( ` | Define la función ` convertir_proveedor ` con los parámetros ` proveedor `. |
| 151 | ` proveedor: ProveedorGanado, ` | Especifica el valor o tipo de ` proveedor ` mediante ` ProveedorGanado `. |
| 152 | ` ) -> ProveedorGanadoTipo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 153 | ` return ProveedorGanadoTipo( ` | Devuelve el resultado de ` ProveedorGanadoTipo ` al llamador. |
| 154 | ` id=strawberry.ID(str(proveedor.pk)), ` | Asigna o pasa ` strawberry.ID(str(proveedor.pk)) ` al nombre ` id `. |
| 155 | ` nombre=proveedor.nombre, ` | Asigna o pasa ` proveedor.nombre ` al nombre ` nombre `. |
| 156 | ` numero_documento=proveedor.numero_documento, ` | Asigna o pasa ` proveedor.numero_documento ` al nombre ` numero_documento `. |
| 157 | ` telefono=proveedor.telefono, ` | Asigna o pasa ` proveedor.telefono ` al nombre ` telefono `. |
| 158 | ` direccion=proveedor.direccion, ` | Asigna o pasa ` proveedor.direccion ` al nombre ` direccion `. |
| 159 | ` activo=proveedor.activo, ` | Asigna o pasa ` proveedor.activo ` al nombre ` activo `. |
| 160 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 163 | ` def convertir_compra( ` | Define la función ` convertir_compra ` con los parámetros ` compra `. |
| 164 | ` compra: CompraGanado, ` | Especifica el valor o tipo de ` compra ` mediante ` CompraGanado `. |
| 165 | ` ) -> CompraGanadoTipo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 166 | ` detalles_modelo = list(compra.detalles.all()) ` | Asigna ` list(compra.detalles.all()) ` a ` detalles_modelo `. |
| 168 | ` detalles = [ ` | Asigna ` [DetalleCompraGanadoTipo(id=strawberry.ID(str(detalle.pk)), ganado_id=strawberry.ID(str(detalle.ganado_id)), precio_compra=str(detalle… ` a ` detalles `. |
| 169 | ` DetalleCompraGanadoTipo( ` | Invoca ` DetalleCompraGanadoTipo ` con los argumentos indicados. |
| 170 | ` id=strawberry.ID(str(detalle.pk)), ` | Asigna o pasa ` strawberry.ID(str(detalle.pk)) ` al nombre ` id `. |
| 171 | ` ganado_id=strawberry.ID( ` | Asigna o pasa ` strawberry.ID( ` al nombre ` ganado_id `. |
| 172 | ` str(detalle.ganado_id) ` | Invoca ` str ` con los argumentos indicados. |
| 173 | ` ), ` | Delimita la estructura de la instrucción de la línea 168. |
| 174 | ` precio_compra=str(detalle.precio_compra), ` | Asigna o pasa ` str(detalle.precio_compra) ` al nombre ` precio_compra `. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
| 176 | ` for detalle in detalles_modelo ` | Recorre los elementos según ` detalle in detalles_modelo `. |
| 177 | ` ] ` | Delimita la estructura de la instrucción de la línea 168. |
| 179 | ` total = sum( ` | Asigna el resultado de ` sum ` a ` total `. |
| 180 | ` ( ` | Delimita la estructura de la instrucción de la línea 179. |
| 181 | ` detalle.precio_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 182 | ` for detalle in detalles_modelo ` | Recorre los elementos según ` detalle in detalles_modelo `. |
| 183 | ` ), ` | Delimita la estructura de la instrucción de la línea 179. |
| 184 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 185 | ` ) ` | Delimita la estructura de la instrucción de la línea 179. |
| 187 | ` return CompraGanadoTipo( ` | Devuelve el resultado de ` CompraGanadoTipo ` al llamador. |
| 188 | ` id=strawberry.ID(str(compra.pk)), ` | Asigna o pasa ` strawberry.ID(str(compra.pk)) ` al nombre ` id `. |
| 189 | ` proveedor_id=strawberry.ID( ` | Asigna o pasa ` strawberry.ID( ` al nombre ` proveedor_id `. |
| 190 | ` str(compra.proveedor_id) ` | Invoca ` str ` con los argumentos indicados. |
| 191 | ` ), ` | Delimita la estructura de la instrucción de la línea 187. |
| 192 | ` proveedor_nombre=compra.proveedor.nombre, ` | Asigna o pasa ` compra.proveedor.nombre ` al nombre ` proveedor_nombre `. |
| 193 | ` fecha_compra=compra.fecha_compra, ` | Asigna o pasa ` compra.fecha_compra ` al nombre ` fecha_compra `. |
| 194 | ` observaciones=compra.observaciones, ` | Asigna o pasa ` compra.observaciones ` al nombre ` observaciones `. |
| 195 | ` total=f"{total:.2f}", ` | Asigna o pasa ` f"{total:.2f}" ` al nombre ` total `. |
| 196 | ` detalles=detalles, ` | Asigna o pasa ` detalles ` al nombre ` detalles `. |
| 197 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 200 | ` # ========================================== ` | Comentario o separador visual del código. |
| 201 | ` # CONSULTAS GRAPHQL DE FINANZAS ` | Comentario que describe ` CONSULTAS GRAPHQL DE FINANZAS `. |
| 202 | ` # ========================================== ` | Comentario o separador visual del código. |
| 204 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasFinanzas `. |
| 205 | ` class ConsultasFinanzas: ` | Define la clase ` ConsultasFinanzas `. |
| 207 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` proveedores_ganado `. |
| 208 | ` def proveedores_ganado( ` | Define la función ` proveedores_ganado ` con los parámetros ` self, info `. |
| 209 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 208. |
| 210 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 211 | ` ) -> list[ProveedorGanadoTipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 208. |
| 213 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 215 | ` proveedores = ( ` | Asigna el resultado de ` ProveedorGanado.objects.all().order_by ` a ` proveedores `. |
| 216 | ` ProveedorGanado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 215. |
| 217 | ` .all() ` | Invoca ` .all ` con los argumentos indicados. |
| 218 | ` .order_by("nombre", "id") ` | Ordena la consulta por los campos indicados. |
| 219 | ` ) ` | Delimita la estructura de la instrucción de la línea 215. |
| 221 | ` return [ ` | Devuelve ` [convertir_proveedor(proveedor) for proveedor in proveedores] ` al llamador. |
| 222 | ` convertir_proveedor(proveedor) ` | Invoca ` convertir_proveedor ` con los argumentos indicados. |
| 223 | ` for proveedor in proveedores ` | Recorre los elementos según ` proveedor in proveedores `. |
| 224 | ` ] ` | Delimita la estructura de la instrucción de la línea 221. |
| 226 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` compras_ganado `. |
| 227 | ` def compras_ganado( ` | Define la función ` compras_ganado ` con los parámetros ` self, info `. |
| 228 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 227. |
| 229 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 230 | ` ) -> list[CompraGanadoTipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 227. |
| 232 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 234 | ` compras = ( ` | Asigna el resultado de ` CompraGanado.objects.select_related('proveedor').prefetch_related('detalles').order_by ` a ` compras `. |
| 235 | ` CompraGanado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 236 | ` .select_related("proveedor") ` | Incluye relaciones en la misma consulta. |
| 237 | ` .prefetch_related("detalles") ` | Precarga relaciones en consultas agrupadas. |
| 238 | ` .order_by("-fecha_compra", "-id") ` | Ordena la consulta por los campos indicados. |
| 239 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 241 | ` return [ ` | Devuelve ` [convertir_compra(compra) for compra in compras] ` al llamador. |
| 242 | ` convertir_compra(compra) ` | Invoca ` convertir_compra ` con los argumentos indicados. |
| 243 | ` for compra in compras ` | Recorre los elementos según ` compra in compras `. |
| 244 | ` ] ` | Delimita la estructura de la instrucción de la línea 241. |
| 247 | ` # ========================================== ` | Comentario o separador visual del código. |
| 248 | ` # MUTACIONES GRAPHQL DE FINANZAS ` | Comentario que describe ` MUTACIONES GRAPHQL DE FINANZAS `. |
| 249 | ` # ========================================== ` | Comentario o separador visual del código. |
| 251 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesFinanzas `. |
| 252 | ` class MutacionesFinanzas: ` | Define la clase ` MutacionesFinanzas `. |
| 254 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 255 | ` # REGISTRAR PROVEEDOR ` | Comentario que describe ` REGISTRAR PROVEEDOR `. |
| 256 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 258 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_proveedor_ganado `. |
| 259 | ` def registrar_proveedor_ganado( ` | Define la función ` registrar_proveedor_ganado ` con los parámetros ` self, info, datos `. |
| 260 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 261 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 262 | ` datos: NuevoProveedorGanadoInput, ` | Especifica el valor o tipo de ` datos ` mediante ` NuevoProveedorGanadoInput `. |
| 263 | ` ) -> ResultadoProveedorGanado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 265 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 267 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 268 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 269 | ` proveedor = ProveedorGanado( ` | Asigna el resultado de ` ProveedorGanado ` a ` proveedor `. |
| 270 | ` nombre=datos.nombre.strip(), ` | Asigna o pasa ` datos.nombre.strip() ` al nombre ` nombre `. |
| 271 | ` numero_documento=( ` | Asigna o pasa ` ( ` al nombre ` numero_documento `. |
| 272 | ` datos.numero_documento.strip() ` | Invoca ` datos.numero_documento.strip ` con los argumentos indicados. |
| 273 | ` if datos.numero_documento ` | Decide si ejecuta la rama según ` datos.numero_documento `. |
| 274 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 275 | ` ), ` | Delimita la estructura de la instrucción de la línea 269. |
| 276 | ` telefono=datos.telefono.strip(), ` | Asigna o pasa ` datos.telefono.strip() ` al nombre ` telefono `. |
| 277 | ` direccion=datos.direccion.strip(), ` | Asigna o pasa ` datos.direccion.strip() ` al nombre ` direccion `. |
| 278 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 279 | ` ) ` | Delimita la estructura de la instrucción de la línea 269. |
| 281 | ` proveedor.full_clean() ` | Ejecuta la validación del modelo. |
| 282 | ` proveedor.save() ` | Guarda los cambios de la instancia. |
| 284 | ` return ResultadoProveedorGanado( ` | Devuelve el resultado de ` ResultadoProveedorGanado ` al llamador. |
| 285 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 286 | ` mensaje="Proveedor registrado correctamente.", ` | Asigna o pasa ` "Proveedor registrado correctamente." ` al nombre ` mensaje `. |
| 287 | ` proveedor=convertir_proveedor(proveedor), ` | Asigna o pasa ` convertir_proveedor(proveedor) ` al nombre ` proveedor `. |
| 288 | ` ) ` | Delimita la estructura de la instrucción de la línea 284. |
| 290 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 291 | ` return ResultadoProveedorGanado( ` | Devuelve el resultado de ` ResultadoProveedorGanado ` al llamador. |
| 292 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 293 | ` mensaje="; ".join(error.messages), ` | Asigna o pasa ` "; ".join(error.messages) ` al nombre ` mensaje `. |
| 294 | ` proveedor=None, ` | Asigna o pasa ` None ` al nombre ` proveedor `. |
| 295 | ` ) ` | Delimita la estructura de la instrucción de la línea 291. |
| 297 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 298 | ` return ResultadoProveedorGanado( ` | Devuelve el resultado de ` ResultadoProveedorGanado ` al llamador. |
| 299 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 300 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 301 | ` "No se pudo guardar el proveedor. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 298. |
| 302 | ` "Verifica que el documento no esté repetido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 298. |
| 303 | ` ), ` | Delimita la estructura de la instrucción de la línea 298. |
| 304 | ` proveedor=None, ` | Asigna o pasa ` None ` al nombre ` proveedor `. |
| 305 | ` ) ` | Delimita la estructura de la instrucción de la línea 298. |
| 307 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 308 | ` # REGISTRAR COMPRA COMPLETA ` | Comentario que describe ` REGISTRAR COMPRA COMPLETA `. |
| 309 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 311 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_compra_ganado `. |
| 312 | ` def registrar_compra_ganado( ` | Define la función ` registrar_compra_ganado ` con los parámetros ` self, info, datos `. |
| 313 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 312. |
| 314 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 315 | ` datos: NuevaCompraGanadoInput, ` | Especifica el valor o tipo de ` datos ` mediante ` NuevaCompraGanadoInput `. |
| 316 | ` ) -> ResultadoCompraGanado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 312. |
| 318 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 320 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 321 | ` proveedor_id = validar_id( ` | Asigna el resultado de ` validar_id ` a ` proveedor_id `. |
| 322 | ` datos.proveedor_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 321. |
| 323 | ` ) ` | Delimita la estructura de la instrucción de la línea 321. |
| 325 | ` detalles = [ ` | Asigna ` [DetalleCompraEntrada(ganado_id=validar_id(detalle.ganado_id), precio_compra=detalle.precio_compra) for detalle in datos.detalles] ` a ` detalles `. |
| 326 | ` DetalleCompraEntrada( ` | Invoca ` DetalleCompraEntrada ` con los argumentos indicados. |
| 327 | ` ganado_id=validar_id( ` | Asigna o pasa ` validar_id( ` al nombre ` ganado_id `. |
| 328 | ` detalle.ganado_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 325. |
| 329 | ` ), ` | Delimita la estructura de la instrucción de la línea 325. |
| 330 | ` precio_compra=detalle.precio_compra, ` | Asigna o pasa ` detalle.precio_compra ` al nombre ` precio_compra `. |
| 331 | ` ) ` | Delimita la estructura de la instrucción de la línea 325. |
| 332 | ` for detalle in datos.detalles ` | Recorre los elementos según ` detalle in datos.detalles `. |
| 333 | ` ] ` | Delimita la estructura de la instrucción de la línea 325. |
| 335 | ` compra = registrar_compra_ganado( ` | Asigna el resultado de ` registrar_compra_ganado ` a ` compra `. |
| 336 | ` proveedor_id=proveedor_id, ` | Asigna o pasa ` proveedor_id ` al nombre ` proveedor_id `. |
| 337 | ` fecha_compra=datos.fecha_compra, ` | Asigna o pasa ` datos.fecha_compra ` al nombre ` fecha_compra `. |
| 338 | ` detalles=detalles, ` | Asigna o pasa ` detalles ` al nombre ` detalles `. |
| 339 | ` observaciones=datos.observaciones, ` | Asigna o pasa ` datos.observaciones ` al nombre ` observaciones `. |
| 340 | ` ) ` | Delimita la estructura de la instrucción de la línea 335. |
| 342 | ` compra = ( ` | Asigna el resultado de ` CompraGanado.objects.select_related('proveedor').prefetch_related('detalles').get ` a ` compra `. |
| 343 | ` CompraGanado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 342. |
| 344 | ` .select_related("proveedor") ` | Incluye relaciones en la misma consulta. |
| 345 | ` .prefetch_related("detalles") ` | Precarga relaciones en consultas agrupadas. |
| 346 | ` .get(pk=compra.pk) ` | Invoca ` .get ` con los argumentos indicados. |
| 347 | ` ) ` | Delimita la estructura de la instrucción de la línea 342. |
| 349 | ` return ResultadoCompraGanado( ` | Devuelve el resultado de ` ResultadoCompraGanado ` al llamador. |
| 350 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 351 | ` mensaje="Compra registrada correctamente.", ` | Asigna o pasa ` "Compra registrada correctamente." ` al nombre ` mensaje `. |
| 352 | ` compra=convertir_compra(compra), ` | Asigna o pasa ` convertir_compra(compra) ` al nombre ` compra `. |
| 353 | ` ) ` | Delimita la estructura de la instrucción de la línea 349. |
| 355 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 356 | ` return ResultadoCompraGanado( ` | Devuelve el resultado de ` ResultadoCompraGanado ` al llamador. |
| 357 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 358 | ` mensaje="; ".join(error.messages), ` | Asigna o pasa ` "; ".join(error.messages) ` al nombre ` mensaje `. |
| 359 | ` compra=None, ` | Asigna o pasa ` None ` al nombre ` compra `. |
| 360 | ` ) ` | Delimita la estructura de la instrucción de la línea 356. |
| 362 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 363 | ` return ResultadoCompraGanado( ` | Devuelve el resultado de ` ResultadoCompraGanado ` al llamador. |
| 364 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 365 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 366 | ` "No se pudo registrar la compra. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 367 | ` "Es posible que un animal ya tenga " ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 368 | ` "una adquisición registrada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 369 | ` ), ` | Delimita la estructura de la instrucción de la línea 363. |
| 370 | ` compra=None, ` | Asigna o pasa ` None ` al nombre ` compra `. |
| 371 | ` ) ` | Delimita la estructura de la instrucción de la línea 363. |
