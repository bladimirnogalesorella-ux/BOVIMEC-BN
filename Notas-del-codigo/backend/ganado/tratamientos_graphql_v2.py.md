# backend/ganado/tratamientos_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/tratamientos_graphql_v2.py)

248 líneas con contenido en el archivo de referencia.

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
| 14 | ` from ganado.models import ( ` | Importa ` Ganado, Lote, BajaGanado, TratamientoGanado ` desde ` ganado.models `. |
| 15 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` BajaGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` TratamientoGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 22 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 23 | ` # TIPOS GRAPHQL ` | Comentario que describe ` TIPOS GRAPHQL `. |
| 24 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 26 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` AnimalTratamientoV2 `. |
| 27 | ` class AnimalTratamientoV2: ` | Define la clase ` AnimalTratamientoV2 `. |
| 28 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 29 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 30 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 33 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` TratamientoV2 `. |
| 34 | ` class TratamientoV2: ` | Define la clase ` TratamientoV2 `. |
| 35 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 36 | ` ganado_codigo: str ` | Declara el tipo ` str ` para ` ganado_codigo `. |
| 37 | ` ganado_nombre: str ` | Declara el tipo ` str ` para ` ganado_nombre `. |
| 38 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 39 | ` tipo: str ` | Declara el tipo ` str ` para ` tipo `. |
| 40 | ` producto: str ` | Declara el tipo ` str ` para ` producto `. |
| 41 | ` dosis: str ` | Declara el tipo ` str ` para ` dosis `. |
| 42 | ` unidad: str ` | Declara el tipo ` str ` para ` unidad `. |
| 43 | ` proxima_aplicacion: date \| None ` | Declara el tipo ` date \| None ` para ` proxima_aplicacion `. |
| 44 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 47 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoTratamientoV2 `. |
| 48 | ` class ResultadoTratamientoV2: ` | Define la clase ` ResultadoTratamientoV2 `. |
| 49 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 50 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 53 | ` def validar_pk(valor): ` | Define la función ` validar_pk ` con los parámetros ` valor `. |
| 54 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 55 | ` pk = int(str(valor)) ` | Asigna ` int(str(valor)) ` a ` pk `. |
| 56 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 57 | ` raise ValueError("Identificador no válido.") ` | Lanza la excepción ` ValueError('Identificador no válido.') `. |
| 59 | ` if pk <= 0: ` | Ejecuta esta rama si se cumple ` pk <= 0 `. |
| 60 | ` raise ValueError("El identificador debe ser positivo.") ` | Lanza la excepción ` ValueError('El identificador debe ser positivo.') `. |
| 62 | ` return pk ` | Devuelve ` pk ` al llamador. |
| 65 | ` def error_resultado(mensaje): ` | Define la función ` error_resultado ` con los parámetros ` mensaje `. |
| 66 | ` return ResultadoTratamientoV2( ` | Devuelve el resultado de ` ResultadoTratamientoV2 ` al llamador. |
| 67 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 68 | ` mensaje=str(mensaje), ` | Asigna o pasa ` str(mensaje) ` al nombre ` mensaje `. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 66. |
| 72 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 73 | ` # CONSULTAS ` | Comentario que describe ` CONSULTAS `. |
| 74 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 76 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasTratamientosV2 `. |
| 77 | ` class ConsultasTratamientosV2: ` | Define la clase ` ConsultasTratamientosV2 `. |
| 79 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` animales_tratamiento_lote_v2 `. |
| 80 | ` def animales_tratamiento_lote_v2( ` | Define la función ` animales_tratamiento_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 81 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 82 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 83 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 84 | ` ) -> list[AnimalTratamientoV2]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 86 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 88 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 89 | ` pk = validar_pk(lote_id) ` | Asigna ` validar_pk(lote_id) ` a ` pk `. |
| 90 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 91 | ` raise GraphQLError(str(error)) ` | Lanza la excepción ` GraphQLError(str(error)) `. |
| 93 | ` if not Lote.objects.filter(pk=pk).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk).exists() `. |
| 94 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 96 | ` animales = ( ` | Asigna el resultado de ` Ganado.objects.filter(lote_actual_id=pk, baja_mortalidad__isnull=True).exclude(estado='VENDIDO').order_by ` a ` animales `. |
| 97 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 98 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 99 | ` lote_actual_id=pk, ` | Asigna o pasa ` pk ` al nombre ` lote_actual_id `. |
| 100 | ` baja_mortalidad__isnull=True, ` | Asigna o pasa ` True ` al nombre ` baja_mortalidad__isnull `. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 102 | ` .exclude( ` | Excluye los resultados que coinciden con los criterios indicados. |
| 103 | ` estado="VENDIDO", ` | Asigna o pasa ` "VENDIDO" ` al nombre ` estado `. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 105 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 108 | ` return [ ` | Devuelve ` [AnimalTratamientoV2(id=str(animal.pk), codigo=animal.codigo, nombre=animal.nombre_identificador) for animal in animales] ` al llamador. |
| 109 | ` AnimalTratamientoV2( ` | Invoca ` AnimalTratamientoV2 ` con los argumentos indicados. |
| 110 | ` id=str(animal.pk), ` | Asigna o pasa ` str(animal.pk) ` al nombre ` id `. |
| 111 | ` codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` codigo `. |
| 112 | ` nombre=animal.nombre_identificador, ` | Asigna o pasa ` animal.nombre_identificador ` al nombre ` nombre `. |
| 113 | ` ) ` | Delimita la estructura de la instrucción de la línea 108. |
| 114 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 115 | ` ] ` | Delimita la estructura de la instrucción de la línea 108. |
| 117 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` tratamientos_lote_v2 `. |
| 118 | ` def tratamientos_lote_v2( ` | Define la función ` tratamientos_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 119 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 120 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 121 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 122 | ` ) -> list[TratamientoV2]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 124 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 126 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 127 | ` pk = validar_pk(lote_id) ` | Asigna ` validar_pk(lote_id) ` a ` pk `. |
| 128 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 129 | ` raise GraphQLError(str(error)) ` | Lanza la excepción ` GraphQLError(str(error)) `. |
| 131 | ` if not Lote.objects.filter(pk=pk).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk).exists() `. |
| 132 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 134 | ` tratamientos = ( ` | Asigna el resultado de ` TratamientoGanado.objects.filter(lote_id=pk).select_related('ganado').order_by ` a ` tratamientos `. |
| 135 | ` TratamientoGanado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 134. |
| 136 | ` .filter(lote_id=pk) ` | Filtra los resultados con los criterios indicados. |
| 137 | ` .select_related("ganado") ` | Incluye relaciones en la misma consulta. |
| 138 | ` .order_by("-fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 139 | ` ) ` | Delimita la estructura de la instrucción de la línea 134. |
| 141 | ` return [ ` | Devuelve ` [TratamientoV2(id=str(registro.pk), ganado_codigo=registro.ganado.codigo, ganado_nombre=registro.ganado.nombre_identificador, fecha=re… ` al llamador. |
| 142 | ` TratamientoV2( ` | Invoca ` TratamientoV2 ` con los argumentos indicados. |
| 143 | ` id=str(registro.pk), ` | Asigna o pasa ` str(registro.pk) ` al nombre ` id `. |
| 144 | ` ganado_codigo=registro.ganado.codigo, ` | Asigna o pasa ` registro.ganado.codigo ` al nombre ` ganado_codigo `. |
| 145 | ` ganado_nombre=registro.ganado.nombre_identificador, ` | Asigna o pasa ` registro.ganado.nombre_identificador ` al nombre ` ganado_nombre `. |
| 146 | ` fecha=registro.fecha, ` | Asigna o pasa ` registro.fecha ` al nombre ` fecha `. |
| 147 | ` tipo=registro.tipo, ` | Asigna o pasa ` registro.tipo ` al nombre ` tipo `. |
| 148 | ` producto=registro.producto, ` | Asigna o pasa ` registro.producto ` al nombre ` producto `. |
| 149 | ` dosis=str(registro.dosis), ` | Asigna o pasa ` str(registro.dosis) ` al nombre ` dosis `. |
| 150 | ` unidad=registro.unidad, ` | Asigna o pasa ` registro.unidad ` al nombre ` unidad `. |
| 151 | ` proxima_aplicacion=registro.proxima_aplicacion, ` | Asigna o pasa ` registro.proxima_aplicacion ` al nombre ` proxima_aplicacion `. |
| 152 | ` observacion=registro.observacion, ` | Asigna o pasa ` registro.observacion ` al nombre ` observacion `. |
| 153 | ` ) ` | Delimita la estructura de la instrucción de la línea 141. |
| 154 | ` for registro in tratamientos ` | Recorre los elementos según ` registro in tratamientos `. |
| 155 | ` ] ` | Delimita la estructura de la instrucción de la línea 141. |
| 158 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 159 | ` # MUTACIONES ` | Comentario que describe ` MUTACIONES `. |
| 160 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 162 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesTratamientosV2 `. |
| 163 | ` class MutacionesTratamientosV2: ` | Define la clase ` MutacionesTratamientosV2 `. |
| 165 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_tratamiento_v2 `. |
| 166 | ` def registrar_tratamiento_v2( ` | Define la función ` registrar_tratamiento_v2 ` con los parámetros ` self, info, lote_id, ganado_id, fecha, tipo, producto, dosis, unidad, proxima_aplicacion, observacion `. |
| 167 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 168 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 169 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 170 | ` ganado_id: strawberry.ID, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` strawberry.ID `. |
| 171 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 172 | ` tipo: str, ` | Especifica el valor o tipo de ` tipo ` mediante ` str `. |
| 173 | ` producto: str, ` | Especifica el valor o tipo de ` producto ` mediante ` str `. |
| 174 | ` dosis: str, ` | Especifica el valor o tipo de ` dosis ` mediante ` str `. |
| 175 | ` unidad: str, ` | Especifica el valor o tipo de ` unidad ` mediante ` str `. |
| 176 | ` proxima_aplicacion: date \| None = None, ` | Especifica el valor o tipo de ` proxima_aplicacion ` mediante ` date \| None = None `. |
| 177 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 178 | ` ) -> ResultadoTratamientoV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 180 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 182 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 183 | ` pk_lote = validar_pk(lote_id) ` | Asigna ` validar_pk(lote_id) ` a ` pk_lote `. |
| 184 | ` pk_ganado = validar_pk(ganado_id) ` | Asigna ` validar_pk(ganado_id) ` a ` pk_ganado `. |
| 185 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 186 | ` return error_resultado(error) ` | Devuelve ` error_resultado(error) ` al llamador. |
| 188 | ` tipo = tipo.strip().upper() ` | Asigna ` tipo.strip().upper() ` a ` tipo `. |
| 189 | ` unidad = unidad.strip().upper() ` | Asigna ` unidad.strip().upper() ` a ` unidad `. |
| 190 | ` producto = producto.strip() ` | Asigna ` producto.strip() ` a ` producto `. |
| 191 | ` observacion = observacion.strip() ` | Asigna ` observacion.strip() ` a ` observacion `. |
| 193 | ` if tipo not in TratamientoGanado.Tipo.values: ` | Ejecuta esta rama si se cumple ` tipo not in TratamientoGanado.Tipo.values `. |
| 194 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 195 | ` "Tipo de tratamiento no válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 194. |
| 196 | ` ) ` | Delimita la estructura de la instrucción de la línea 194. |
| 198 | ` if unidad not in TratamientoGanado.Unidad.values: ` | Ejecuta esta rama si se cumple ` unidad not in TratamientoGanado.Unidad.values `. |
| 199 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 200 | ` "Unidad de dosis no válida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 201 | ` ) ` | Delimita la estructura de la instrucción de la línea 199. |
| 203 | ` if not producto or len(producto) > 120: ` | Ejecuta esta rama si se cumple ` not producto or len(producto) > 120 `. |
| 204 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 205 | ` "El producto debe tener entre 1 y 120 caracteres." ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 206 | ` ) ` | Delimita la estructura de la instrucción de la línea 204. |
| 208 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 209 | ` cantidad = Decimal(dosis) ` | Asigna ` Decimal(dosis) ` a ` cantidad `. |
| 210 | ` except (InvalidOperation, TypeError, ValueError): ` | Atiende ` (InvalidOperation, TypeError, ValueError) `. |
| 211 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 212 | ` "La dosis debe ser numérica." ` | Aporta un valor o parte de la instrucción iniciada en la línea 211. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 211. |
| 215 | ` if not cantidad.is_finite() or cantidad <= 0: ` | Ejecuta esta rama si se cumple ` not cantidad.is_finite() or cantidad <= 0 `. |
| 216 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 217 | ` "La dosis debe ser mayor que cero." ` | Aporta un valor o parte de la instrucción iniciada en la línea 216. |
| 218 | ` ) ` | Delimita la estructura de la instrucción de la línea 216. |
| 220 | ` if cantidad.as_tuple().exponent < -2: ` | Ejecuta esta rama si se cumple ` cantidad.as_tuple().exponent < -2 `. |
| 221 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 222 | ` "La dosis admite hasta dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 223 | ` ) ` | Delimita la estructura de la instrucción de la línea 221. |
| 225 | ` if fecha > timezone.localdate(): ` | Ejecuta esta rama si se cumple ` fecha > timezone.localdate() `. |
| 226 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 227 | ` "La fecha del tratamiento no puede ser futura." ` | Aporta un valor o parte de la instrucción iniciada en la línea 226. |
| 228 | ` ) ` | Delimita la estructura de la instrucción de la línea 226. |
| 230 | ` if ( ` | Ejecuta esta rama si se cumple ` proxima_aplicacion is not None and proxima_aplicacion < fecha `. |
| 231 | ` proxima_aplicacion is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 232 | ` and proxima_aplicacion < fecha ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 233 | ` ): ` | Delimita la estructura de la instrucción de la línea 230. |
| 234 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 235 | ` "La próxima aplicación no puede ser anterior " ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 236 | ` "al tratamiento." ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 237 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 239 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 240 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 242 | ` animal = ( ` | Asigna el resultado de ` Ganado.objects.select_for_update().filter(pk=pk_ganado).first ` a ` animal `. |
| 243 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 242. |
| 244 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 245 | ` .filter(pk=pk_ganado) ` | Filtra los resultados con los criterios indicados. |
| 246 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 247 | ` ) ` | Delimita la estructura de la instrucción de la línea 242. |
| 249 | ` if animal is None: ` | Ejecuta esta rama si se cumple ` animal is None `. |
| 250 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 251 | ` "El animal no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 252 | ` ) ` | Delimita la estructura de la instrucción de la línea 250. |
| 254 | ` if animal.lote_actual_id != pk_lote: ` | Ejecuta esta rama si se cumple ` animal.lote_actual_id != pk_lote `. |
| 255 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 256 | ` "El animal no pertenece actualmente al lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 255. |
| 257 | ` ) ` | Delimita la estructura de la instrucción de la línea 255. |
| 259 | ` if animal.estado == "VENDIDO": ` | Ejecuta esta rama si se cumple ` animal.estado == 'VENDIDO' `. |
| 260 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 261 | ` "No se puede tratar un animal vendido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 260. |
| 262 | ` ) ` | Delimita la estructura de la instrucción de la línea 260. |
| 264 | ` if BajaGanado.objects.filter( ` | Ejecuta esta rama si se cumple el resultado de ` BajaGanado.objects.filter(ganado_id=pk_ganado).exists `. |
| 265 | ` ganado_id=pk_ganado ` | Asigna o pasa ` pk_ganado ` al nombre ` ganado_id `. |
| 266 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 267 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 268 | ` "El animal tiene una baja por mortalidad." ` | Aporta un valor o parte de la instrucción iniciada en la línea 267. |
| 269 | ` ) ` | Delimita la estructura de la instrucción de la línea 267. |
| 271 | ` if ( ` | Ejecuta esta rama si se cumple ` animal.fecha_nacimiento and fecha < animal.fecha_nacimiento `. |
| 272 | ` animal.fecha_nacimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 271. |
| 273 | ` and fecha < animal.fecha_nacimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 271. |
| 274 | ` ): ` | Delimita la estructura de la instrucción de la línea 271. |
| 275 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 276 | ` "El tratamiento no puede ser anterior " ` | Aporta un valor o parte de la instrucción iniciada en la línea 275. |
| 277 | ` "al nacimiento del animal." ` | Aporta un valor o parte de la instrucción iniciada en la línea 275. |
| 278 | ` ) ` | Delimita la estructura de la instrucción de la línea 275. |
| 280 | ` registro = TratamientoGanado( ` | Asigna el resultado de ` TratamientoGanado ` a ` registro `. |
| 281 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 282 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 283 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 284 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 285 | ` producto=producto, ` | Asigna o pasa ` producto ` al nombre ` producto `. |
| 286 | ` dosis=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` dosis `. |
| 287 | ` unidad=unidad, ` | Asigna o pasa ` unidad ` al nombre ` unidad `. |
| 288 | ` proxima_aplicacion=proxima_aplicacion, ` | Asigna o pasa ` proxima_aplicacion ` al nombre ` proxima_aplicacion `. |
| 289 | ` observacion=observacion, ` | Asigna o pasa ` observacion ` al nombre ` observacion `. |
| 290 | ` registrado_por=usuario, ` | Asigna o pasa ` usuario ` al nombre ` registrado_por `. |
| 291 | ` ) ` | Delimita la estructura de la instrucción de la línea 280. |
| 293 | ` registro.full_clean() ` | Ejecuta la validación del modelo. |
| 294 | ` registro.save() ` | Guarda los cambios de la instancia. |
| 296 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 297 | ` return error_resultado(error) ` | Devuelve ` error_resultado(error) ` al llamador. |
| 299 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 300 | ` return error_resultado( ` | Devuelve el resultado de ` error_resultado ` al llamador. |
| 301 | ` "No fue posible registrar el tratamiento." ` | Aporta un valor o parte de la instrucción iniciada en la línea 300. |
| 302 | ` ) ` | Delimita la estructura de la instrucción de la línea 300. |
| 304 | ` return ResultadoTratamientoV2( ` | Devuelve el resultado de ` ResultadoTratamientoV2 ` al llamador. |
| 305 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 306 | ` mensaje="Tratamiento registrado correctamente.", ` | Asigna o pasa ` "Tratamiento registrado correctamente." ` al nombre ` mensaje `. |
| 307 | ` ) ` | Delimita la estructura de la instrucción de la línea 304. |
