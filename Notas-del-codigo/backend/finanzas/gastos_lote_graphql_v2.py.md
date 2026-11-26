# backend/finanzas/gastos_lote_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/finanzas/gastos_lote_graphql_v2.py)

202 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 5 | ` import strawberry ` | Importa ` strawberry `. |
| 7 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 8 | ` from django.db import IntegrityError, transaction ` | Importa ` IntegrityError, transaction ` desde ` django.db `. |
| 9 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 10 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 11 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 13 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 14 | ` from finanzas.models import ( ` | Importa ` CategoriaGasto, GastoOperativo, DistribucionGasto ` desde ` finanzas.models `. |
| 15 | ` CategoriaGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 19 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 22 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CategoriaGastoLoteV2 `. |
| 23 | ` class CategoriaGastoLoteV2: ` | Define la clase ` CategoriaGastoLoteV2 `. |
| 24 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 25 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 28 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` GastoAsignadoLoteV2 `. |
| 29 | ` class GastoAsignadoLoteV2: ` | Define la clase ` GastoAsignadoLoteV2 `. |
| 30 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 31 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 32 | ` categoria: str ` | Declara el tipo ` str ` para ` categoria `. |
| 33 | ` concepto: str ` | Declara el tipo ` str ` para ` concepto `. |
| 34 | ` descripcion: str ` | Declara el tipo ` str ` para ` descripcion `. |
| 35 | ` monto_asignado: str ` | Declara el tipo ` str ` para ` monto_asignado `. |
| 38 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResumenGastosLoteV2 `. |
| 39 | ` class ResumenGastosLoteV2: ` | Define la clase ` ResumenGastosLoteV2 `. |
| 40 | ` total_asignado: str ` | Declara el tipo ` str ` para ` total_asignado `. |
| 41 | ` cantidad_registros: int ` | Declara el tipo ` int ` para ` cantidad_registros `. |
| 42 | ` registros: list[GastoAsignadoLoteV2] ` | Declara el tipo ` list[GastoAsignadoLoteV2] ` para ` registros `. |
| 45 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoGastoLoteV2 `. |
| 46 | ` class ResultadoGastoLoteV2: ` | Define la clase ` ResultadoGastoLoteV2 `. |
| 47 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 48 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 51 | ` def identificador(valor): ` | Define la función ` identificador ` con los parámetros ` valor `. |
| 52 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 53 | ` pk = int(str(valor)) ` | Asigna ` int(str(valor)) ` a ` pk `. |
| 54 | ` except (ValueError, TypeError): ` | Atiende ` (ValueError, TypeError) `. |
| 55 | ` raise ValueError("El identificador no es válido.") ` | Lanza la excepción ` ValueError('El identificador no es válido.') `. |
| 57 | ` if pk <= 0: ` | Ejecuta esta rama si se cumple ` pk <= 0 `. |
| 58 | ` raise ValueError("El identificador no es válido.") ` | Lanza la excepción ` ValueError('El identificador no es válido.') `. |
| 60 | ` return pk ` | Devuelve ` pk ` al llamador. |
| 63 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasGastosLoteV2 `. |
| 64 | ` class ConsultasGastosLoteV2: ` | Define la clase ` ConsultasGastosLoteV2 `. |
| 66 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` categorias_gasto_lote_v2 `. |
| 67 | ` def categorias_gasto_lote_v2( ` | Define la función ` categorias_gasto_lote_v2 ` con los parámetros ` self, info `. |
| 68 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 69 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 70 | ` ) -> list[CategoriaGastoLoteV2]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 71 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 73 | ` categorias = ( ` | Asigna el resultado de ` CategoriaGasto.objects.filter(activo=True).order_by ` a ` categorias `. |
| 74 | ` CategoriaGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 75 | ` .filter(activo=True) ` | Filtra los resultados con los criterios indicados. |
| 76 | ` .order_by("nombre") ` | Ordena la consulta por los campos indicados. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 73. |
| 79 | ` return [ ` | Devuelve ` [CategoriaGastoLoteV2(id=str(categoria.pk), nombre=categoria.nombre) for categoria in categorias] ` al llamador. |
| 80 | ` CategoriaGastoLoteV2( ` | Invoca ` CategoriaGastoLoteV2 ` con los argumentos indicados. |
| 81 | ` id=str(categoria.pk), ` | Asigna o pasa ` str(categoria.pk) ` al nombre ` id `. |
| 82 | ` nombre=categoria.nombre, ` | Asigna o pasa ` categoria.nombre ` al nombre ` nombre `. |
| 83 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 84 | ` for categoria in categorias ` | Recorre los elementos según ` categoria in categorias `. |
| 85 | ` ] ` | Delimita la estructura de la instrucción de la línea 79. |
| 87 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` gastos_asignados_lote_v2 `. |
| 88 | ` def gastos_asignados_lote_v2( ` | Define la función ` gastos_asignados_lote_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 89 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 88. |
| 90 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 91 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 92 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 93 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 94 | ` ) -> ResumenGastosLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 88. |
| 96 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 98 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 99 | ` pk = identificador(lote_id) ` | Asigna ` identificador(lote_id) ` a ` pk `. |
| 100 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 101 | ` raise GraphQLError(str(error)) ` | Lanza la excepción ` GraphQLError(str(error)) `. |
| 103 | ` if fecha_inicio > fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio > fecha_fin `. |
| 104 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 105 | ` "La fecha inicial supera la fecha final." ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 108 | ` if not Lote.objects.filter(pk=pk).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk).exists() `. |
| 109 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 111 | ` asignaciones = list( ` | Asigna el resultado de ` list ` a ` asignaciones `. |
| 112 | ` DistribucionGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 113 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 114 | ` lote_id=pk, ` | Asigna o pasa ` pk ` al nombre ` lote_id `. |
| 115 | ` gasto__fecha_gasto__range=( ` | Asigna o pasa ` ( ` al nombre ` gasto__fecha_gasto__range `. |
| 116 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 117 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 118 | ` ), ` | Delimita la estructura de la instrucción de la línea 111. |
| 119 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 120 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 121 | ` "gasto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 122 | ` "gasto__categoria", ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 123 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 124 | ` .order_by("-gasto__fecha_gasto", "-id") ` | Ordena la consulta por los campos indicados. |
| 125 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 127 | ` total = sum( ` | Asigna el resultado de ` sum ` a ` total `. |
| 128 | ` ( ` | Delimita la estructura de la instrucción de la línea 127. |
| 129 | ` registro.monto_asignado ` | Aporta un valor o parte de la instrucción iniciada en la línea 127. |
| 130 | ` for registro in asignaciones ` | Recorre los elementos según ` registro in asignaciones `. |
| 131 | ` ), ` | Delimita la estructura de la instrucción de la línea 127. |
| 132 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 135 | ` registros = [ ` | Asigna ` [GastoAsignadoLoteV2(id=str(asignacion.pk), fecha=asignacion.gasto.fecha_gasto, categoria=asignacion.gasto.categoria.nombre, concepto=… ` a ` registros `. |
| 136 | ` GastoAsignadoLoteV2( ` | Invoca ` GastoAsignadoLoteV2 ` con los argumentos indicados. |
| 137 | ` id=str(asignacion.pk), ` | Asigna o pasa ` str(asignacion.pk) ` al nombre ` id `. |
| 138 | ` fecha=asignacion.gasto.fecha_gasto, ` | Asigna o pasa ` asignacion.gasto.fecha_gasto ` al nombre ` fecha `. |
| 139 | ` categoria=asignacion.gasto.categoria.nombre, ` | Asigna o pasa ` asignacion.gasto.categoria.nombre ` al nombre ` categoria `. |
| 140 | ` concepto=asignacion.gasto.concepto, ` | Asigna o pasa ` asignacion.gasto.concepto ` al nombre ` concepto `. |
| 141 | ` descripcion=asignacion.gasto.descripcion or "", ` | Asigna o pasa ` asignacion.gasto.descripcion or "" ` al nombre ` descripcion `. |
| 142 | ` monto_asignado=f"{asignacion.monto_asignado:.2f}", ` | Asigna o pasa ` f"{asignacion.monto_asignado:.2f}" ` al nombre ` monto_asignado `. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 144 | ` for asignacion in asignaciones ` | Recorre los elementos según ` asignacion in asignaciones `. |
| 145 | ` ] ` | Delimita la estructura de la instrucción de la línea 135. |
| 147 | ` return ResumenGastosLoteV2( ` | Devuelve el resultado de ` ResumenGastosLoteV2 ` al llamador. |
| 148 | ` total_asignado=f"{total:.2f}", ` | Asigna o pasa ` f"{total:.2f}" ` al nombre ` total_asignado `. |
| 149 | ` cantidad_registros=len(registros), ` | Asigna o pasa ` len(registros) ` al nombre ` cantidad_registros `. |
| 150 | ` registros=registros, ` | Asigna o pasa ` registros ` al nombre ` registros `. |
| 151 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 154 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesGastosLoteV2 `. |
| 155 | ` class MutacionesGastosLoteV2: ` | Define la clase ` MutacionesGastosLoteV2 `. |
| 157 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_gasto_lote_v2 `. |
| 158 | ` def registrar_gasto_lote_v2( ` | Define la función ` registrar_gasto_lote_v2 ` con los parámetros ` self, info, lote_id, categoria_id, fecha, concepto, monto, descripcion `. |
| 159 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 160 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 161 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 162 | ` categoria_id: strawberry.ID, ` | Especifica el valor o tipo de ` categoria_id ` mediante ` strawberry.ID `. |
| 163 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 164 | ` concepto: str, ` | Especifica el valor o tipo de ` concepto ` mediante ` str `. |
| 165 | ` monto: str, ` | Especifica el valor o tipo de ` monto ` mediante ` str `. |
| 166 | ` descripcion: str = "", ` | Especifica el valor o tipo de ` descripcion ` mediante ` str = "" `. |
| 167 | ` ) -> ResultadoGastoLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 158. |
| 169 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 171 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 172 | ` pk_lote = identificador(lote_id) ` | Asigna ` identificador(lote_id) ` a ` pk_lote `. |
| 173 | ` pk_categoria = identificador(categoria_id) ` | Asigna ` identificador(categoria_id) ` a ` pk_categoria `. |
| 174 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 175 | ` return ResultadoGastoLoteV2( ` | Devuelve el resultado de ` ResultadoGastoLoteV2 ` al llamador. |
| 176 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 177 | ` mensaje=str(error), ` | Asigna o pasa ` str(error) ` al nombre ` mensaje `. |
| 178 | ` ) ` | Delimita la estructura de la instrucción de la línea 175. |
| 180 | ` concepto = concepto.strip() ` | Asigna ` concepto.strip() ` a ` concepto `. |
| 181 | ` descripcion = descripcion.strip() ` | Asigna ` descripcion.strip() ` a ` descripcion `. |
| 183 | ` if not concepto: ` | Ejecuta esta rama si se cumple ` not concepto `. |
| 184 | ` return ResultadoGastoLoteV2( ` | Devuelve el resultado de ` ResultadoGastoLoteV2 ` al llamador. |
| 185 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 186 | ` mensaje="El concepto es obligatorio.", ` | Asigna o pasa ` "El concepto es obligatorio." ` al nombre ` mensaje `. |
| 187 | ` ) ` | Delimita la estructura de la instrucción de la línea 184. |
| 189 | ` if fecha > timezone.localdate(): ` | Ejecuta esta rama si se cumple ` fecha > timezone.localdate() `. |
| 190 | ` return ResultadoGastoLoteV2( ` | Devuelve el resultado de ` ResultadoGastoLoteV2 ` al llamador. |
| 191 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 192 | ` mensaje="La fecha no puede ser futura.", ` | Asigna o pasa ` "La fecha no puede ser futura." ` al nombre ` mensaje `. |
| 193 | ` ) ` | Delimita la estructura de la instrucción de la línea 190. |
| 195 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 196 | ` importe = Decimal(monto) ` | Asigna ` Decimal(monto) ` a ` importe `. |
| 197 | ` except (InvalidOperation, ValueError, TypeError): ` | Atiende ` (InvalidOperation, ValueError, TypeError) `. |
| 198 | ` return ResultadoGastoLoteV2( ` | Devuelve el resultado de ` ResultadoGastoLoteV2 ` al llamador. |
| 199 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 200 | ` mensaje="Monto inválido.", ` | Asigna o pasa ` "Monto inválido." ` al nombre ` mensaje `. |
| 201 | ` ) ` | Delimita la estructura de la instrucción de la línea 198. |
| 203 | ` if ( ` | Ejecuta esta rama si se cumple ` not importe.is_finite() or importe <= 0 or importe.as_tuple().exponent < -2 `. |
| 204 | ` not importe.is_finite() ` | Invoca ` importe.is_finite ` con los argumentos indicados. |
| 205 | ` or importe <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 206 | ` or importe.as_tuple().exponent < -2 ` | Invoca ` importe.as_tuple ` con los argumentos indicados. |
| 207 | ` ): ` | Delimita la estructura de la instrucción de la línea 203. |
| 208 | ` return ResultadoGastoLoteV2( ` | Devuelve el resultado de ` ResultadoGastoLoteV2 ` al llamador. |
| 209 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 210 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 211 | ` "El monto debe ser positivo " ` | Aporta un valor o parte de la instrucción iniciada en la línea 208. |
| 212 | ` "y tener máximo dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 208. |
| 213 | ` ), ` | Delimita la estructura de la instrucción de la línea 208. |
| 214 | ` ) ` | Delimita la estructura de la instrucción de la línea 208. |
| 216 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 217 | ` from finanzas.services.gastos_services import ( ` | Importa ` DistribucionGastoEntrada, registrar_gasto_operativo ` desde ` finanzas.services.gastos_services `. |
| 218 | ` DistribucionGastoEntrada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 217. |
| 219 | ` registrar_gasto_operativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 217. |
| 220 | ` ) ` | Delimita la estructura de la instrucción de la línea 217. |
| 222 | ` registrar_gasto_operativo( ` | Invoca ` registrar_gasto_operativo ` con los argumentos indicados. |
| 223 | ` categoria_id=pk_categoria, ` | Asigna o pasa ` pk_categoria ` al nombre ` categoria_id `. |
| 224 | ` fecha_gasto=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha_gasto `. |
| 225 | ` concepto=concepto, ` | Asigna o pasa ` concepto ` al nombre ` concepto `. |
| 226 | ` monto=importe, ` | Asigna o pasa ` importe ` al nombre ` monto `. |
| 227 | ` descripcion=descripcion, ` | Asigna o pasa ` descripcion ` al nombre ` descripcion `. |
| 228 | ` distribuciones=[ ` | Asigna o pasa ` [ ` al nombre ` distribuciones `. |
| 229 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 230 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 231 | ` ganado_id=None, ` | Asigna o pasa ` None ` al nombre ` ganado_id `. |
| 232 | ` monto_asignado=importe, ` | Asigna o pasa ` importe ` al nombre ` monto_asignado `. |
| 233 | ` ) ` | Delimita la estructura de la instrucción de la línea 222. |
| 234 | ` ], ` | Delimita la estructura de la instrucción de la línea 222. |
| 235 | ` ) ` | Delimita la estructura de la instrucción de la línea 222. |
| 237 | ` except (ValidationError, IntegrityError) as error: ` | Atiende ` (ValidationError, IntegrityError) ` y la guarda como ` error `. |
| 238 | ` return ResultadoGastoLoteV2( ` | Devuelve el resultado de ` ResultadoGastoLoteV2 ` al llamador. |
| 239 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 240 | ` mensaje=f"No se pudo guardar: {error}", ` | Asigna o pasa ` f"No se pudo guardar: {error}" ` al nombre ` mensaje `. |
| 241 | ` ) ` | Delimita la estructura de la instrucción de la línea 238. |
| 243 | ` return ResultadoGastoLoteV2( ` | Devuelve el resultado de ` ResultadoGastoLoteV2 ` al llamador. |
| 244 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 245 | ` mensaje="Gasto registrado correctamente.", ` | Asigna o pasa ` "Gasto registrado correctamente." ` al nombre ` mensaje `. |
| 246 | ` ) ` | Delimita la estructura de la instrucción de la línea 243. |
