# backend/finanzas/graphql_gastos.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/finanzas/graphql_gastos.py)

407 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` import strawberry ` | Importa ` strawberry `. |
| 6 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 8 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 9 | ` from django.db import IntegrityError, transaction ` | Importa ` IntegrityError, transaction ` desde ` django.db `. |
| 11 | ` from finanzas.graphql import ( ` | Importa ` exigir_administrador, validar_id ` desde ` finanzas.graphql `. |
| 12 | ` exigir_administrador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 13 | ` validar_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 11. |
| 16 | ` from finanzas.modelos_gastos import ( ` | Importa ` CategoriaGasto, GastoOperativo ` desde ` finanzas.modelos_gastos `. |
| 17 | ` CategoriaGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 18 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 16. |
| 21 | ` from finanzas.services.adquisiciones_cabezas_services import ( ` | Importa ` registrar_gasto_y_compra_cabezas ` desde ` finanzas.services.adquisiciones_cabezas_services `. |
| 22 | ` registrar_gasto_y_compra_cabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 21. |
| 25 | ` from finanzas.services.gastos_services import ( ` | Importa ` DistribucionGastoEntrada, registrar_gasto_operativo como crear_gasto_en_bd, reemplazar_distribuciones_gasto como actualizar_distribuci… ` desde ` finanzas.services.gastos_services `. |
| 26 | ` DistribucionGastoEntrada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 27 | ` registrar_gasto_operativo as crear_gasto_en_bd, ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 28 | ` reemplazar_distribuciones_gasto as actualizar_distribuciones_en_bd, ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 29 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 32 | ` # ========================================== ` | Comentario o separador visual del código. |
| 33 | ` # TIPOS GRAPHQL ` | Comentario que describe ` TIPOS GRAPHQL `. |
| 34 | ` # ========================================== ` | Comentario o separador visual del código. |
| 36 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CategoriaGastoTipo `. |
| 37 | ` class CategoriaGastoTipo: ` | Define la clase ` CategoriaGastoTipo `. |
| 38 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 39 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 40 | ` descripcion: str ` | Declara el tipo ` str ` para ` descripcion `. |
| 41 | ` activo: bool ` | Declara el tipo ` bool ` para ` activo `. |
| 44 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` DistribucionGastoTipo `. |
| 45 | ` class DistribucionGastoTipo: ` | Define la clase ` DistribucionGastoTipo `. |
| 46 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 47 | ` ganado_id: strawberry.ID \| None ` | Declara el tipo ` strawberry.ID \| None ` para ` ganado_id `. |
| 48 | ` lote_id: strawberry.ID \| None ` | Declara el tipo ` strawberry.ID \| None ` para ` lote_id `. |
| 49 | ` monto_asignado: str ` | Declara el tipo ` str ` para ` monto_asignado `. |
| 52 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` GastoOperativoTipo `. |
| 53 | ` class GastoOperativoTipo: ` | Define la clase ` GastoOperativoTipo `. |
| 54 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 55 | ` categoria_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` categoria_id `. |
| 56 | ` categoria_nombre: str ` | Declara el tipo ` str ` para ` categoria_nombre `. |
| 57 | ` fecha_gasto: date ` | Declara el tipo ` date ` para ` fecha_gasto `. |
| 58 | ` concepto: str ` | Declara el tipo ` str ` para ` concepto `. |
| 59 | ` descripcion: str ` | Declara el tipo ` str ` para ` descripcion `. |
| 60 | ` monto: str ` | Declara el tipo ` str ` para ` monto `. |
| 61 | ` monto_asignado: str ` | Declara el tipo ` str ` para ` monto_asignado `. |
| 62 | ` monto_sin_asignar: str ` | Declara el tipo ` str ` para ` monto_sin_asignar `. |
| 63 | ` distribuciones: list[DistribucionGastoTipo] ` | Declara el tipo ` list[DistribucionGastoTipo] ` para ` distribuciones `. |
| 66 | ` # ========================================== ` | Comentario o separador visual del código. |
| 67 | ` # ENTRADAS GRAPHQL ` | Comentario que describe ` ENTRADAS GRAPHQL `. |
| 68 | ` # ========================================== ` | Comentario o separador visual del código. |
| 70 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` NuevaCategoriaGastoInput `. |
| 71 | ` class NuevaCategoriaGastoInput: ` | Define la clase ` NuevaCategoriaGastoInput `. |
| 72 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 73 | ` descripcion: str = "" ` | Asigna ` '' ` a ` descripcion `. |
| 76 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` DistribucionGastoInput `. |
| 77 | ` class DistribucionGastoInput: ` | Define la clase ` DistribucionGastoInput `. |
| 78 | ` monto_asignado: str ` | Declara el tipo ` str ` para ` monto_asignado `. |
| 79 | ` ganado_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` ganado_id `. |
| 80 | ` lote_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` lote_id `. |
| 83 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` AdquisicionCabezasInput `. |
| 84 | ` class AdquisicionCabezasInput: ` | Define la clase ` AdquisicionCabezasInput `. |
| 85 | ` lote_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` lote_id `. |
| 86 | ` tipo: str ` | Declara el tipo ` str ` para ` tipo `. |
| 87 | ` cantidad: int ` | Declara el tipo ` int ` para ` cantidad `. |
| 88 | ` precio_unitario: str ` | Declara el tipo ` str ` para ` precio_unitario `. |
| 89 | ` proveedor_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` proveedor_id `. |
| 92 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` NuevoGastoOperativoInput `. |
| 93 | ` class NuevoGastoOperativoInput: ` | Define la clase ` NuevoGastoOperativoInput `. |
| 94 | ` categoria_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` categoria_id `. |
| 95 | ` fecha_gasto: date ` | Declara el tipo ` date ` para ` fecha_gasto `. |
| 96 | ` concepto: str ` | Declara el tipo ` str ` para ` concepto `. |
| 97 | ` monto: str ` | Declara el tipo ` str ` para ` monto `. |
| 98 | ` distribuciones: list[DistribucionGastoInput] ` | Declara el tipo ` list[DistribucionGastoInput] ` para ` distribuciones `. |
| 99 | ` descripcion: str = "" ` | Asigna ` '' ` a ` descripcion `. |
| 100 | ` adquisicion: AdquisicionCabezasInput \| None = None ` | Asigna ` None ` a ` adquisicion `. |
| 103 | ` # ========================================== ` | Comentario o separador visual del código. |
| 104 | ` # RESULTADOS DE MUTACIONES ` | Comentario que describe ` RESULTADOS DE MUTACIONES `. |
| 105 | ` # ========================================== ` | Comentario o separador visual del código. |
| 107 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoCategoriaGasto `. |
| 108 | ` class ResultadoCategoriaGasto: ` | Define la clase ` ResultadoCategoriaGasto `. |
| 109 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 110 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 111 | ` categoria: CategoriaGastoTipo \| None ` | Declara el tipo ` CategoriaGastoTipo \| None ` para ` categoria `. |
| 114 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoGastoOperativo `. |
| 115 | ` class ResultadoGastoOperativo: ` | Define la clase ` ResultadoGastoOperativo `. |
| 116 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 117 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 118 | ` gasto: GastoOperativoTipo \| None ` | Declara el tipo ` GastoOperativoTipo \| None ` para ` gasto `. |
| 121 | ` # ========================================== ` | Comentario o separador visual del código. |
| 122 | ` # FUNCIONES DE CONVERSIÓN ` | Comentario que describe ` FUNCIONES DE CONVERSIÓN `. |
| 123 | ` # ========================================== ` | Comentario o separador visual del código. |
| 125 | ` def convertir_categoria( ` | Define la función ` convertir_categoria ` con los parámetros ` categoria `. |
| 126 | ` categoria: CategoriaGasto, ` | Especifica el valor o tipo de ` categoria ` mediante ` CategoriaGasto `. |
| 127 | ` ) -> CategoriaGastoTipo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 129 | ` return CategoriaGastoTipo( ` | Devuelve el resultado de ` CategoriaGastoTipo ` al llamador. |
| 130 | ` id=strawberry.ID(str(categoria.pk)), ` | Asigna o pasa ` strawberry.ID(str(categoria.pk)) ` al nombre ` id `. |
| 131 | ` nombre=categoria.nombre, ` | Asigna o pasa ` categoria.nombre ` al nombre ` nombre `. |
| 132 | ` descripcion=categoria.descripcion, ` | Asigna o pasa ` categoria.descripcion ` al nombre ` descripcion `. |
| 133 | ` activo=categoria.activo, ` | Asigna o pasa ` categoria.activo ` al nombre ` activo `. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 129. |
| 137 | ` def convertir_gasto( ` | Define la función ` convertir_gasto ` con los parámetros ` gasto `. |
| 138 | ` gasto: GastoOperativo, ` | Especifica el valor o tipo de ` gasto ` mediante ` GastoOperativo `. |
| 139 | ` ) -> GastoOperativoTipo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 141 | ` distribuciones_modelo = list( ` | Asigna el resultado de ` list ` a ` distribuciones_modelo `. |
| 142 | ` gasto.distribuciones.all() ` | Invoca ` gasto.distribuciones.all ` con los argumentos indicados. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 141. |
| 145 | ` distribuciones = [] ` | Asigna ` [] ` a ` distribuciones `. |
| 147 | ` total_asignado = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` total_asignado `. |
| 149 | ` for distribucion in distribuciones_modelo: ` | Recorre ` distribuciones_modelo ` y asigna cada elemento a ` distribucion `. |
| 151 | ` total_asignado += distribucion.monto_asignado ` | Actualiza ` total_asignado ` usando su valor anterior y ` distribucion.monto_asignado `. |
| 153 | ` distribuciones.append( ` | Añade el elemento indicado al final de la colección. |
| 154 | ` DistribucionGastoTipo( ` | Invoca ` DistribucionGastoTipo ` con los argumentos indicados. |
| 155 | ` id=strawberry.ID( ` | Asigna o pasa ` strawberry.ID( ` al nombre ` id `. |
| 156 | ` str(distribucion.pk) ` | Invoca ` str ` con los argumentos indicados. |
| 157 | ` ), ` | Delimita la estructura de la instrucción de la línea 153. |
| 158 | ` ganado_id=( ` | Asigna o pasa ` ( ` al nombre ` ganado_id `. |
| 159 | ` strawberry.ID( ` | Invoca ` strawberry.ID ` con los argumentos indicados. |
| 160 | ` str(distribucion.ganado_id) ` | Invoca ` str ` con los argumentos indicados. |
| 161 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 162 | ` if distribucion.ganado_id is not None ` | Decide si ejecuta la rama según ` distribucion.ganado_id is not None `. |
| 163 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 164 | ` ), ` | Delimita la estructura de la instrucción de la línea 153. |
| 165 | ` lote_id=( ` | Asigna o pasa ` ( ` al nombre ` lote_id `. |
| 166 | ` strawberry.ID( ` | Invoca ` strawberry.ID ` con los argumentos indicados. |
| 167 | ` str(distribucion.lote_id) ` | Invoca ` str ` con los argumentos indicados. |
| 168 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 169 | ` if distribucion.lote_id is not None ` | Decide si ejecuta la rama según ` distribucion.lote_id is not None `. |
| 170 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 171 | ` ), ` | Delimita la estructura de la instrucción de la línea 153. |
| 172 | ` monto_asignado=( ` | Asigna o pasa ` ( ` al nombre ` monto_asignado `. |
| 173 | ` f"{distribucion.monto_asignado:.2f}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 153. |
| 174 | ` ), ` | Delimita la estructura de la instrucción de la línea 153. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 178 | ` monto_sin_asignar = ( ` | Asigna ` gasto.monto - total_asignado ` a ` monto_sin_asignar `. |
| 179 | ` gasto.monto - total_asignado ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 180 | ` ) ` | Delimita la estructura de la instrucción de la línea 178. |
| 182 | ` return GastoOperativoTipo( ` | Devuelve el resultado de ` GastoOperativoTipo ` al llamador. |
| 183 | ` id=strawberry.ID(str(gasto.pk)), ` | Asigna o pasa ` strawberry.ID(str(gasto.pk)) ` al nombre ` id `. |
| 184 | ` categoria_id=strawberry.ID( ` | Asigna o pasa ` strawberry.ID( ` al nombre ` categoria_id `. |
| 185 | ` str(gasto.categoria_id) ` | Invoca ` str ` con los argumentos indicados. |
| 186 | ` ), ` | Delimita la estructura de la instrucción de la línea 182. |
| 187 | ` categoria_nombre=gasto.categoria.nombre, ` | Asigna o pasa ` gasto.categoria.nombre ` al nombre ` categoria_nombre `. |
| 188 | ` fecha_gasto=gasto.fecha_gasto, ` | Asigna o pasa ` gasto.fecha_gasto ` al nombre ` fecha_gasto `. |
| 189 | ` concepto=gasto.concepto, ` | Asigna o pasa ` gasto.concepto ` al nombre ` concepto `. |
| 190 | ` descripcion=gasto.descripcion, ` | Asigna o pasa ` gasto.descripcion ` al nombre ` descripcion `. |
| 191 | ` monto=f"{gasto.monto:.2f}", ` | Asigna o pasa ` f"{gasto.monto:.2f}" ` al nombre ` monto `. |
| 192 | ` monto_asignado=f"{total_asignado:.2f}", ` | Asigna o pasa ` f"{total_asignado:.2f}" ` al nombre ` monto_asignado `. |
| 193 | ` monto_sin_asignar=f"{monto_sin_asignar:.2f}", ` | Asigna o pasa ` f"{monto_sin_asignar:.2f}" ` al nombre ` monto_sin_asignar `. |
| 194 | ` distribuciones=distribuciones, ` | Asigna o pasa ` distribuciones ` al nombre ` distribuciones `. |
| 195 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 198 | ` def convertir_distribuciones_entrada( ` | Define la función ` convertir_distribuciones_entrada ` con los parámetros ` entradas `. |
| 199 | ` entradas: list[DistribucionGastoInput], ` | Especifica el valor o tipo de ` entradas ` mediante ` list[DistribucionGastoInput] `. |
| 200 | ` ) -> list[DistribucionGastoEntrada]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 198. |
| 202 | ` resultado = [] ` | Asigna ` [] ` a ` resultado `. |
| 204 | ` for entrada in entradas: ` | Recorre ` entradas ` y asigna cada elemento a ` entrada `. |
| 206 | ` ganado_id = ( ` | Asigna ` validar_id(entrada.ganado_id) if entrada.ganado_id is not None else None ` a ` ganado_id `. |
| 207 | ` validar_id(entrada.ganado_id) ` | Invoca ` validar_id ` con los argumentos indicados. |
| 208 | ` if entrada.ganado_id is not None ` | Decide si ejecuta la rama según ` entrada.ganado_id is not None `. |
| 209 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 210 | ` ) ` | Delimita la estructura de la instrucción de la línea 206. |
| 212 | ` lote_id = ( ` | Asigna ` validar_id(entrada.lote_id) if entrada.lote_id is not None else None ` a ` lote_id `. |
| 213 | ` validar_id(entrada.lote_id) ` | Invoca ` validar_id ` con los argumentos indicados. |
| 214 | ` if entrada.lote_id is not None ` | Decide si ejecuta la rama según ` entrada.lote_id is not None `. |
| 215 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 216 | ` ) ` | Delimita la estructura de la instrucción de la línea 212. |
| 218 | ` resultado.append( ` | Añade el elemento indicado al final de la colección. |
| 219 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 220 | ` ganado_id=ganado_id, ` | Asigna o pasa ` ganado_id ` al nombre ` ganado_id `. |
| 221 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 222 | ` monto_asignado=entrada.monto_asignado, ` | Asigna o pasa ` entrada.monto_asignado ` al nombre ` monto_asignado `. |
| 223 | ` ) ` | Delimita la estructura de la instrucción de la línea 218. |
| 224 | ` ) ` | Delimita la estructura de la instrucción de la línea 218. |
| 226 | ` return resultado ` | Devuelve ` resultado ` al llamador. |
| 229 | ` def recuperar_gasto(gasto_id: int): ` | Define la función ` recuperar_gasto ` con los parámetros ` gasto_id `. |
| 230 | ` return ( ` | Devuelve el resultado de ` GastoOperativo.objects.select_related('categoria').prefetch_related('distribuciones').get ` al llamador. |
| 231 | ` GastoOperativo.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 232 | ` .select_related("categoria") ` | Incluye relaciones en la misma consulta. |
| 233 | ` .prefetch_related("distribuciones") ` | Precarga relaciones en consultas agrupadas. |
| 234 | ` .get(pk=gasto_id) ` | Invoca ` .get ` con los argumentos indicados. |
| 235 | ` ) ` | Delimita la estructura de la instrucción de la línea 230. |
| 238 | ` def mensaje_validacion(error: ValidationError) -> str: ` | Define la función ` mensaje_validacion ` con los parámetros ` error `. |
| 239 | ` return "; ".join(error.messages) ` | Devuelve ` '; '.join(error.messages) ` al llamador. |
| 242 | ` # ========================================== ` | Comentario o separador visual del código. |
| 243 | ` # CONSULTAS GRAPHQL ` | Comentario que describe ` CONSULTAS GRAPHQL `. |
| 244 | ` # ========================================== ` | Comentario o separador visual del código. |
| 246 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasGastos `. |
| 247 | ` class ConsultasGastos: ` | Define la clase ` ConsultasGastos `. |
| 249 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 250 | ` # LISTAR CATEGORÍAS ` | Comentario que describe ` LISTAR CATEGORÍAS `. |
| 251 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 253 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` categorias_gasto `. |
| 254 | ` def categorias_gasto( ` | Define la función ` categorias_gasto ` con los parámetros ` self, info `. |
| 255 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 254. |
| 256 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 257 | ` ) -> list[CategoriaGastoTipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 254. |
| 259 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 261 | ` categorias = ( ` | Asigna el resultado de ` CategoriaGasto.objects.all().order_by ` a ` categorias `. |
| 262 | ` CategoriaGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 261. |
| 263 | ` .all() ` | Invoca ` .all ` con los argumentos indicados. |
| 264 | ` .order_by("nombre", "id") ` | Ordena la consulta por los campos indicados. |
| 265 | ` ) ` | Delimita la estructura de la instrucción de la línea 261. |
| 267 | ` return [ ` | Devuelve ` [convertir_categoria(categoria) for categoria in categorias] ` al llamador. |
| 268 | ` convertir_categoria(categoria) ` | Invoca ` convertir_categoria ` con los argumentos indicados. |
| 269 | ` for categoria in categorias ` | Recorre los elementos según ` categoria in categorias `. |
| 270 | ` ] ` | Delimita la estructura de la instrucción de la línea 267. |
| 272 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 273 | ` # LISTAR GASTOS ` | Comentario que describe ` LISTAR GASTOS `. |
| 274 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 276 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` gastos_operativos `. |
| 277 | ` def gastos_operativos( ` | Define la función ` gastos_operativos ` con los parámetros ` self, info `. |
| 278 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 277. |
| 279 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 280 | ` ) -> list[GastoOperativoTipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 277. |
| 282 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 284 | ` gastos = ( ` | Asigna el resultado de ` GastoOperativo.objects.select_related('categoria').prefetch_related('distribuciones').order_by ` a ` gastos `. |
| 285 | ` GastoOperativo.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 284. |
| 286 | ` .select_related("categoria") ` | Incluye relaciones en la misma consulta. |
| 287 | ` .prefetch_related("distribuciones") ` | Precarga relaciones en consultas agrupadas. |
| 288 | ` .order_by("-fecha_gasto", "-id") ` | Ordena la consulta por los campos indicados. |
| 289 | ` ) ` | Delimita la estructura de la instrucción de la línea 284. |
| 291 | ` return [ ` | Devuelve ` [convertir_gasto(gasto) for gasto in gastos] ` al llamador. |
| 292 | ` convertir_gasto(gasto) ` | Invoca ` convertir_gasto ` con los argumentos indicados. |
| 293 | ` for gasto in gastos ` | Recorre los elementos según ` gasto in gastos `. |
| 294 | ` ] ` | Delimita la estructura de la instrucción de la línea 291. |
| 296 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 297 | ` # CONSULTAR UN GASTO ` | Comentario que describe ` CONSULTAR UN GASTO `. |
| 298 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 300 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` gasto_operativo `. |
| 301 | ` def gasto_operativo( ` | Define la función ` gasto_operativo ` con los parámetros ` self, info, gasto_id `. |
| 302 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 301. |
| 303 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 304 | ` gasto_id: strawberry.ID, ` | Especifica el valor o tipo de ` gasto_id ` mediante ` strawberry.ID `. |
| 305 | ` ) -> GastoOperativoTipo \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 301. |
| 307 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 309 | ` identificador = validar_id(gasto_id) ` | Asigna ` validar_id(gasto_id) ` a ` identificador `. |
| 311 | ` gasto = ( ` | Asigna el resultado de ` GastoOperativo.objects.select_related('categoria').prefetch_related('distribuciones').filter(pk=identificador).first ` a ` gasto `. |
| 312 | ` GastoOperativo.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 313 | ` .select_related("categoria") ` | Incluye relaciones en la misma consulta. |
| 314 | ` .prefetch_related("distribuciones") ` | Precarga relaciones en consultas agrupadas. |
| 315 | ` .filter(pk=identificador) ` | Filtra los resultados con los criterios indicados. |
| 316 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 317 | ` ) ` | Delimita la estructura de la instrucción de la línea 311. |
| 319 | ` if gasto is None: ` | Ejecuta esta rama si se cumple ` gasto is None `. |
| 320 | ` return None ` | Devuelve ` None ` al llamador. |
| 322 | ` return convertir_gasto(gasto) ` | Devuelve ` convertir_gasto(gasto) ` al llamador. |
| 325 | ` # ========================================== ` | Comentario o separador visual del código. |
| 326 | ` # MUTACIONES GRAPHQL ` | Comentario que describe ` MUTACIONES GRAPHQL `. |
| 327 | ` # ========================================== ` | Comentario o separador visual del código. |
| 329 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesGastos `. |
| 330 | ` class MutacionesGastos: ` | Define la clase ` MutacionesGastos `. |
| 332 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 333 | ` # REGISTRAR CATEGORÍA ` | Comentario que describe ` REGISTRAR CATEGORÍA `. |
| 334 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 336 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_categoria_gasto `. |
| 337 | ` def registrar_categoria_gasto( ` | Define la función ` registrar_categoria_gasto ` con los parámetros ` self, info, datos `. |
| 338 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 337. |
| 339 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 340 | ` datos: NuevaCategoriaGastoInput, ` | Especifica el valor o tipo de ` datos ` mediante ` NuevaCategoriaGastoInput `. |
| 341 | ` ) -> ResultadoCategoriaGasto: ` | Aporta un valor o parte de la instrucción iniciada en la línea 337. |
| 343 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 345 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 346 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 347 | ` categoria = CategoriaGasto( ` | Asigna el resultado de ` CategoriaGasto ` a ` categoria `. |
| 348 | ` nombre=datos.nombre.strip(), ` | Asigna o pasa ` datos.nombre.strip() ` al nombre ` nombre `. |
| 349 | ` descripcion=datos.descripcion.strip(), ` | Asigna o pasa ` datos.descripcion.strip() ` al nombre ` descripcion `. |
| 350 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 351 | ` ) ` | Delimita la estructura de la instrucción de la línea 347. |
| 353 | ` categoria.full_clean() ` | Ejecuta la validación del modelo. |
| 354 | ` categoria.save() ` | Guarda los cambios de la instancia. |
| 356 | ` return ResultadoCategoriaGasto( ` | Devuelve el resultado de ` ResultadoCategoriaGasto ` al llamador. |
| 357 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 358 | ` mensaje="Categoría registrada correctamente.", ` | Asigna o pasa ` "Categoría registrada correctamente." ` al nombre ` mensaje `. |
| 359 | ` categoria=convertir_categoria(categoria), ` | Asigna o pasa ` convertir_categoria(categoria) ` al nombre ` categoria `. |
| 360 | ` ) ` | Delimita la estructura de la instrucción de la línea 356. |
| 362 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 363 | ` return ResultadoCategoriaGasto( ` | Devuelve el resultado de ` ResultadoCategoriaGasto ` al llamador. |
| 364 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 365 | ` mensaje=mensaje_validacion(error), ` | Asigna o pasa ` mensaje_validacion(error) ` al nombre ` mensaje `. |
| 366 | ` categoria=None, ` | Asigna o pasa ` None ` al nombre ` categoria `. |
| 367 | ` ) ` | Delimita la estructura de la instrucción de la línea 363. |
| 369 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 370 | ` return ResultadoCategoriaGasto( ` | Devuelve el resultado de ` ResultadoCategoriaGasto ` al llamador. |
| 371 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 372 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 373 | ` "No se pudo registrar la categoría. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 370. |
| 374 | ` "Verifica que el nombre no esté repetido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 370. |
| 375 | ` ), ` | Delimita la estructura de la instrucción de la línea 370. |
| 376 | ` categoria=None, ` | Asigna o pasa ` None ` al nombre ` categoria `. |
| 377 | ` ) ` | Delimita la estructura de la instrucción de la línea 370. |
| 379 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 380 | ` # REGISTRAR GASTO COMPLETO ` | Comentario que describe ` REGISTRAR GASTO COMPLETO `. |
| 381 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 383 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_gasto_operativo `. |
| 384 | ` def registrar_gasto_operativo( ` | Define la función ` registrar_gasto_operativo ` con los parámetros ` self, info, datos `. |
| 385 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 384. |
| 386 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 387 | ` datos: NuevoGastoOperativoInput, ` | Especifica el valor o tipo de ` datos ` mediante ` NuevoGastoOperativoInput `. |
| 388 | ` ) -> ResultadoGastoOperativo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 384. |
| 390 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 392 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 393 | ` distribuciones = ( ` | Asigna el resultado de ` convertir_distribuciones_entrada ` a ` distribuciones `. |
| 394 | ` convertir_distribuciones_entrada( ` | Invoca ` convertir_distribuciones_entrada ` con los argumentos indicados. |
| 395 | ` datos.distribuciones ` | Aporta un valor o parte de la instrucción iniciada en la línea 393. |
| 396 | ` ) ` | Delimita la estructura de la instrucción de la línea 393. |
| 397 | ` ) ` | Delimita la estructura de la instrucción de la línea 393. |
| 399 | ` categoria_id = validar_id( ` | Asigna el resultado de ` validar_id ` a ` categoria_id `. |
| 400 | ` datos.categoria_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 399. |
| 401 | ` ) ` | Delimita la estructura de la instrucción de la línea 399. |
| 403 | ` if datos.adquisicion is None: ` | Ejecuta esta rama si se cumple ` datos.adquisicion is None `. |
| 404 | ` gasto = crear_gasto_en_bd( ` | Asigna el resultado de ` crear_gasto_en_bd ` a ` gasto `. |
| 405 | ` categoria_id=categoria_id, ` | Asigna o pasa ` categoria_id ` al nombre ` categoria_id `. |
| 406 | ` fecha_gasto=datos.fecha_gasto, ` | Asigna o pasa ` datos.fecha_gasto ` al nombre ` fecha_gasto `. |
| 407 | ` concepto=datos.concepto, ` | Asigna o pasa ` datos.concepto ` al nombre ` concepto `. |
| 408 | ` monto=datos.monto, ` | Asigna o pasa ` datos.monto ` al nombre ` monto `. |
| 409 | ` descripcion=datos.descripcion, ` | Asigna o pasa ` datos.descripcion ` al nombre ` descripcion `. |
| 410 | ` distribuciones=distribuciones, ` | Asigna o pasa ` distribuciones ` al nombre ` distribuciones `. |
| 411 | ` ) ` | Delimita la estructura de la instrucción de la línea 404. |
| 412 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 413 | ` entrada = datos.adquisicion ` | Asigna ` datos.adquisicion ` a ` entrada `. |
| 415 | ` proveedor_id = ( ` | Asigna ` validar_id(entrada.proveedor_id) if entrada.proveedor_id is not None else None ` a ` proveedor_id `. |
| 416 | ` validar_id(entrada.proveedor_id) ` | Invoca ` validar_id ` con los argumentos indicados. |
| 417 | ` if entrada.proveedor_id is not None ` | Decide si ejecuta la rama según ` entrada.proveedor_id is not None `. |
| 418 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 419 | ` ) ` | Delimita la estructura de la instrucción de la línea 415. |
| 421 | ` gasto, compra = ( ` | Asigna el resultado de ` registrar_gasto_y_compra_cabezas ` a ` (gasto, compra) `. |
| 422 | ` registrar_gasto_y_compra_cabezas( ` | Invoca ` registrar_gasto_y_compra_cabezas ` con los argumentos indicados. |
| 423 | ` categoria_id=categoria_id, ` | Asigna o pasa ` categoria_id ` al nombre ` categoria_id `. |
| 424 | ` fecha_gasto=datos.fecha_gasto, ` | Asigna o pasa ` datos.fecha_gasto ` al nombre ` fecha_gasto `. |
| 425 | ` concepto=datos.concepto, ` | Asigna o pasa ` datos.concepto ` al nombre ` concepto `. |
| 426 | ` monto=datos.monto, ` | Asigna o pasa ` datos.monto ` al nombre ` monto `. |
| 427 | ` descripcion=datos.descripcion, ` | Asigna o pasa ` datos.descripcion ` al nombre ` descripcion `. |
| 428 | ` distribuciones=distribuciones, ` | Asigna o pasa ` distribuciones ` al nombre ` distribuciones `. |
| 429 | ` lote_id=validar_id( ` | Asigna o pasa ` validar_id( ` al nombre ` lote_id `. |
| 430 | ` entrada.lote_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 421. |
| 431 | ` ), ` | Delimita la estructura de la instrucción de la línea 421. |
| 432 | ` tipo=entrada.tipo, ` | Asigna o pasa ` entrada.tipo ` al nombre ` tipo `. |
| 433 | ` cantidad=entrada.cantidad, ` | Asigna o pasa ` entrada.cantidad ` al nombre ` cantidad `. |
| 434 | ` precio_unitario=( ` | Asigna o pasa ` ( ` al nombre ` precio_unitario `. |
| 435 | ` entrada.precio_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 421. |
| 436 | ` ), ` | Delimita la estructura de la instrucción de la línea 421. |
| 437 | ` proveedor_id=proveedor_id, ` | Asigna o pasa ` proveedor_id ` al nombre ` proveedor_id `. |
| 438 | ` ) ` | Delimita la estructura de la instrucción de la línea 421. |
| 439 | ` ) ` | Delimita la estructura de la instrucción de la línea 421. |
| 441 | ` gasto = recuperar_gasto(gasto.pk) ` | Asigna ` recuperar_gasto(gasto.pk) ` a ` gasto `. |
| 443 | ` return ResultadoGastoOperativo( ` | Devuelve el resultado de ` ResultadoGastoOperativo ` al llamador. |
| 444 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 445 | ` mensaje="Gasto registrado correctamente.", ` | Asigna o pasa ` "Gasto registrado correctamente." ` al nombre ` mensaje `. |
| 446 | ` gasto=convertir_gasto(gasto), ` | Asigna o pasa ` convertir_gasto(gasto) ` al nombre ` gasto `. |
| 447 | ` ) ` | Delimita la estructura de la instrucción de la línea 443. |
| 449 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 450 | ` return ResultadoGastoOperativo( ` | Devuelve el resultado de ` ResultadoGastoOperativo ` al llamador. |
| 451 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 452 | ` mensaje=mensaje_validacion(error), ` | Asigna o pasa ` mensaje_validacion(error) ` al nombre ` mensaje `. |
| 453 | ` gasto=None, ` | Asigna o pasa ` None ` al nombre ` gasto `. |
| 454 | ` ) ` | Delimita la estructura de la instrucción de la línea 450. |
| 456 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 457 | ` return ResultadoGastoOperativo( ` | Devuelve el resultado de ` ResultadoGastoOperativo ` al llamador. |
| 458 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 459 | ` mensaje="No se pudo guardar el gasto.", ` | Asigna o pasa ` "No se pudo guardar el gasto." ` al nombre ` mensaje `. |
| 460 | ` gasto=None, ` | Asigna o pasa ` None ` al nombre ` gasto `. |
| 461 | ` ) ` | Delimita la estructura de la instrucción de la línea 457. |
| 463 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 464 | ` # REEMPLAZAR DISTRIBUCIONES ` | Comentario que describe ` REEMPLAZAR DISTRIBUCIONES `. |
| 465 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 467 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` reemplazar_distribuciones_gasto `. |
| 468 | ` def reemplazar_distribuciones_gasto( ` | Define la función ` reemplazar_distribuciones_gasto ` con los parámetros ` self, info, gasto_id, distribuciones `. |
| 469 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 468. |
| 470 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 471 | ` gasto_id: strawberry.ID, ` | Especifica el valor o tipo de ` gasto_id ` mediante ` strawberry.ID `. |
| 472 | ` distribuciones: list[DistribucionGastoInput], ` | Especifica el valor o tipo de ` distribuciones ` mediante ` list[DistribucionGastoInput] `. |
| 473 | ` ) -> ResultadoGastoOperativo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 468. |
| 475 | ` exigir_administrador(info) ` | Invoca ` exigir_administrador ` con los argumentos indicados. |
| 477 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 478 | ` identificador = validar_id(gasto_id) ` | Asigna ` validar_id(gasto_id) ` a ` identificador `. |
| 480 | ` entradas = convertir_distribuciones_entrada( ` | Asigna el resultado de ` convertir_distribuciones_entrada ` a ` entradas `. |
| 481 | ` distribuciones ` | Aporta un valor o parte de la instrucción iniciada en la línea 480. |
| 482 | ` ) ` | Delimita la estructura de la instrucción de la línea 480. |
| 484 | ` actualizar_distribuciones_en_bd( ` | Invoca ` actualizar_distribuciones_en_bd ` con los argumentos indicados. |
| 485 | ` gasto_id=identificador, ` | Asigna o pasa ` identificador ` al nombre ` gasto_id `. |
| 486 | ` distribuciones=entradas, ` | Asigna o pasa ` entradas ` al nombre ` distribuciones `. |
| 487 | ` ) ` | Delimita la estructura de la instrucción de la línea 484. |
| 489 | ` gasto = recuperar_gasto(identificador) ` | Asigna ` recuperar_gasto(identificador) ` a ` gasto `. |
| 491 | ` return ResultadoGastoOperativo( ` | Devuelve el resultado de ` ResultadoGastoOperativo ` al llamador. |
| 492 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 493 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 494 | ` "Distribuciones actualizadas correctamente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 491. |
| 495 | ` ), ` | Delimita la estructura de la instrucción de la línea 491. |
| 496 | ` gasto=convertir_gasto(gasto), ` | Asigna o pasa ` convertir_gasto(gasto) ` al nombre ` gasto `. |
| 497 | ` ) ` | Delimita la estructura de la instrucción de la línea 491. |
| 499 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 500 | ` return ResultadoGastoOperativo( ` | Devuelve el resultado de ` ResultadoGastoOperativo ` al llamador. |
| 501 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 502 | ` mensaje=mensaje_validacion(error), ` | Asigna o pasa ` mensaje_validacion(error) ` al nombre ` mensaje `. |
| 503 | ` gasto=None, ` | Asigna o pasa ` None ` al nombre ` gasto `. |
| 504 | ` ) ` | Delimita la estructura de la instrucción de la línea 500. |
| 506 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 507 | ` return ResultadoGastoOperativo( ` | Devuelve el resultado de ` ResultadoGastoOperativo ` al llamador. |
| 508 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 509 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 510 | ` "No se pudieron actualizar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 507. |
| 511 | ` "las distribuciones." ` | Aporta un valor o parte de la instrucción iniciada en la línea 507. |
| 512 | ` ), ` | Delimita la estructura de la instrucción de la línea 507. |
| 513 | ` gasto=None, ` | Asigna o pasa ` None ` al nombre ` gasto `. |
| 514 | ` ) ` | Delimita la estructura de la instrucción de la línea 507. |
