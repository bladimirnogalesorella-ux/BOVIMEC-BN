# backend/ganado/mortalidad_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/mortalidad_graphql_v2.py)

228 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 4 | ` import strawberry ` | Importa ` strawberry `. |
| 6 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 7 | ` from django.db import IntegrityError, transaction ` | Importa ` IntegrityError, transaction ` desde ` django.db `. |
| 8 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 9 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 10 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 12 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 14 | ` from ganado.models import ( ` | Importa ` BajaGanado, Ganado, Lote, MovimientoLote ` desde ` ganado.models `. |
| 15 | ` BajaGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` MovimientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 22 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 23 | ` # TIPOS GRAPHQL ` | Comentario que describe ` TIPOS GRAPHQL `. |
| 24 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 26 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` AnimalMortalidadV2Type `. |
| 27 | ` class AnimalMortalidadV2Type: ` | Define la clase ` AnimalMortalidadV2Type `. |
| 28 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 29 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 30 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 33 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` BajaMortalidadV2Type `. |
| 34 | ` class BajaMortalidadV2Type: ` | Define la clase ` BajaMortalidadV2Type `. |
| 35 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 36 | ` ganado_codigo: str ` | Declara el tipo ` str ` para ` ganado_codigo `. |
| 37 | ` ganado_nombre: str ` | Declara el tipo ` str ` para ` ganado_nombre `. |
| 38 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 39 | ` causa: str ` | Declara el tipo ` str ` para ` causa `. |
| 40 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 43 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoMortalidadV2 `. |
| 44 | ` class ResultadoMortalidadV2: ` | Define la clase ` ResultadoMortalidadV2 `. |
| 45 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 46 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 49 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 50 | ` # VALIDACIONES ` | Comentario que describe ` VALIDACIONES `. |
| 51 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 53 | ` def validar_id(valor): ` | Define la función ` validar_id ` con los parámetros ` valor `. |
| 54 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 55 | ` numero = int(str(valor)) ` | Asigna ` int(str(valor)) ` a ` numero `. |
| 56 | ` except (ValueError, TypeError): ` | Atiende ` (ValueError, TypeError) `. |
| 57 | ` raise ValueError("El identificador no es válido.") ` | Lanza la excepción ` ValueError('El identificador no es válido.') `. |
| 59 | ` if numero <= 0: ` | Ejecuta esta rama si se cumple ` numero <= 0 `. |
| 60 | ` raise ValueError("El identificador debe ser positivo.") ` | Lanza la excepción ` ValueError('El identificador debe ser positivo.') `. |
| 62 | ` return numero ` | Devuelve ` numero ` al llamador. |
| 65 | ` def resultado_error(mensaje): ` | Define la función ` resultado_error ` con los parámetros ` mensaje `. |
| 66 | ` return ResultadoMortalidadV2( ` | Devuelve el resultado de ` ResultadoMortalidadV2 ` al llamador. |
| 67 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 68 | ` mensaje=mensaje, ` | Asigna o pasa ` mensaje ` al nombre ` mensaje `. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 66. |
| 72 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 73 | ` # CONSULTAS GRAPHQL ` | Comentario que describe ` CONSULTAS GRAPHQL `. |
| 74 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 76 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasMortalidadV2 `. |
| 77 | ` class ConsultasMortalidadV2: ` | Define la clase ` ConsultasMortalidadV2 `. |
| 79 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` animales_disponibles_mortalidad_v2 `. |
| 80 | ` def animales_disponibles_mortalidad_v2( ` | Define la función ` animales_disponibles_mortalidad_v2 ` con los parámetros ` self, info, lote_id `. |
| 81 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 82 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 83 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 84 | ` ) -> list[AnimalMortalidadV2Type]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 86 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 88 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 89 | ` pk_lote = validar_id(lote_id) ` | Asigna ` validar_id(lote_id) ` a ` pk_lote `. |
| 90 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 91 | ` raise GraphQLError(str(error)) ` | Lanza la excepción ` GraphQLError(str(error)) `. |
| 93 | ` if not Lote.objects.filter(pk=pk_lote).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk_lote).exists() `. |
| 94 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 96 | ` animales = ( ` | Asigna el resultado de ` Ganado.objects.filter(lote_actual_id=pk_lote, estado='DISPONIBLE', baja_mortalidad__isnull=True).order_by ` a ` animales `. |
| 97 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 98 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 99 | ` lote_actual_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_actual_id `. |
| 100 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 101 | ` baja_mortalidad__isnull=True, ` | Asigna o pasa ` True ` al nombre ` baja_mortalidad__isnull `. |
| 102 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 103 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 106 | ` return [ ` | Devuelve ` [AnimalMortalidadV2Type(id=str(animal.pk), codigo=animal.codigo, nombre=animal.nombre_identificador) for animal in animales] ` al llamador. |
| 107 | ` AnimalMortalidadV2Type( ` | Invoca ` AnimalMortalidadV2Type ` con los argumentos indicados. |
| 108 | ` id=str(animal.pk), ` | Asigna o pasa ` str(animal.pk) ` al nombre ` id `. |
| 109 | ` codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` codigo `. |
| 110 | ` nombre=animal.nombre_identificador, ` | Asigna o pasa ` animal.nombre_identificador ` al nombre ` nombre `. |
| 111 | ` ) ` | Delimita la estructura de la instrucción de la línea 106. |
| 112 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 113 | ` ] ` | Delimita la estructura de la instrucción de la línea 106. |
| 115 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` bajas_mortalidad_lote_v2 `. |
| 116 | ` def bajas_mortalidad_lote_v2( ` | Define la función ` bajas_mortalidad_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 117 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 118 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 119 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 120 | ` ) -> list[BajaMortalidadV2Type]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 116. |
| 122 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 124 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 125 | ` pk_lote = validar_id(lote_id) ` | Asigna ` validar_id(lote_id) ` a ` pk_lote `. |
| 126 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 127 | ` raise GraphQLError(str(error)) ` | Lanza la excepción ` GraphQLError(str(error)) `. |
| 129 | ` if not Lote.objects.filter(pk=pk_lote).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=pk_lote).exists() `. |
| 130 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 132 | ` bajas = ( ` | Asigna el resultado de ` BajaGanado.objects.filter(lote_id=pk_lote).select_related('ganado').order_by ` a ` bajas `. |
| 133 | ` BajaGanado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 132. |
| 134 | ` .filter(lote_id=pk_lote) ` | Filtra los resultados con los criterios indicados. |
| 135 | ` .select_related("ganado") ` | Incluye relaciones en la misma consulta. |
| 136 | ` .order_by("-fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 132. |
| 139 | ` return [ ` | Devuelve ` [BajaMortalidadV2Type(id=str(baja.pk), ganado_codigo=baja.ganado.codigo, ganado_nombre=baja.ganado.nombre_identificador, fecha=baja.fe… ` al llamador. |
| 140 | ` BajaMortalidadV2Type( ` | Invoca ` BajaMortalidadV2Type ` con los argumentos indicados. |
| 141 | ` id=str(baja.pk), ` | Asigna o pasa ` str(baja.pk) ` al nombre ` id `. |
| 142 | ` ganado_codigo=baja.ganado.codigo, ` | Asigna o pasa ` baja.ganado.codigo ` al nombre ` ganado_codigo `. |
| 143 | ` ganado_nombre=baja.ganado.nombre_identificador, ` | Asigna o pasa ` baja.ganado.nombre_identificador ` al nombre ` ganado_nombre `. |
| 144 | ` fecha=baja.fecha, ` | Asigna o pasa ` baja.fecha ` al nombre ` fecha `. |
| 145 | ` causa=baja.causa, ` | Asigna o pasa ` baja.causa ` al nombre ` causa `. |
| 146 | ` observacion=baja.observacion, ` | Asigna o pasa ` baja.observacion ` al nombre ` observacion `. |
| 147 | ` ) ` | Delimita la estructura de la instrucción de la línea 139. |
| 148 | ` for baja in bajas ` | Recorre los elementos según ` baja in bajas `. |
| 149 | ` ] ` | Delimita la estructura de la instrucción de la línea 139. |
| 152 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 153 | ` # MUTACIONES GRAPHQL ` | Comentario que describe ` MUTACIONES GRAPHQL `. |
| 154 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 156 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesMortalidadV2 `. |
| 157 | ` class MutacionesMortalidadV2: ` | Define la clase ` MutacionesMortalidadV2 `. |
| 159 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_baja_mortalidad_v2 `. |
| 160 | ` def registrar_baja_mortalidad_v2( ` | Define la función ` registrar_baja_mortalidad_v2 ` con los parámetros ` self, info, lote_id, ganado_id, fecha, causa, observacion `. |
| 161 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 160. |
| 162 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 163 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 164 | ` ganado_id: strawberry.ID, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` strawberry.ID `. |
| 165 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 166 | ` causa: str, ` | Especifica el valor o tipo de ` causa ` mediante ` str `. |
| 167 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 168 | ` ) -> ResultadoMortalidadV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 160. |
| 170 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 172 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 173 | ` pk_lote = validar_id(lote_id) ` | Asigna ` validar_id(lote_id) ` a ` pk_lote `. |
| 174 | ` pk_ganado = validar_id(ganado_id) ` | Asigna ` validar_id(ganado_id) ` a ` pk_ganado `. |
| 175 | ` except ValueError as error: ` | Atiende ` ValueError ` y la guarda como ` error `. |
| 176 | ` return resultado_error(str(error)) ` | Devuelve ` resultado_error(str(error)) ` al llamador. |
| 178 | ` causa = causa.strip() ` | Asigna ` causa.strip() ` a ` causa `. |
| 179 | ` observacion = observacion.strip() ` | Asigna ` observacion.strip() ` a ` observacion `. |
| 181 | ` if not causa: ` | Ejecuta esta rama si se cumple ` not causa `. |
| 182 | ` return resultado_error( ` | Devuelve el resultado de ` resultado_error ` al llamador. |
| 183 | ` "Debes especificar la causa de la baja." ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 184 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 186 | ` if len(causa) > 150: ` | Ejecuta esta rama si se cumple ` len(causa) > 150 `. |
| 187 | ` return resultado_error( ` | Devuelve el resultado de ` resultado_error ` al llamador. |
| 188 | ` "La causa no puede superar 150 caracteres." ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 189 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 191 | ` if fecha > timezone.localdate(): ` | Ejecuta esta rama si se cumple ` fecha > timezone.localdate() `. |
| 192 | ` return resultado_error( ` | Devuelve el resultado de ` resultado_error ` al llamador. |
| 193 | ` "La fecha de baja no puede ser futura." ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 196 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 197 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 199 | ` animal = ( ` | Asigna el resultado de ` Ganado.objects.select_for_update().filter(pk=pk_ganado).first ` a ` animal `. |
| 200 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 201 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 202 | ` .filter(pk=pk_ganado) ` | Filtra los resultados con los criterios indicados. |
| 203 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 204 | ` ) ` | Delimita la estructura de la instrucción de la línea 199. |
| 206 | ` if animal is None: ` | Ejecuta esta rama si se cumple ` animal is None `. |
| 207 | ` return resultado_error( ` | Devuelve el resultado de ` resultado_error ` al llamador. |
| 208 | ` "El animal no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 207. |
| 209 | ` ) ` | Delimita la estructura de la instrucción de la línea 207. |
| 211 | ` if animal.lote_actual_id != pk_lote: ` | Ejecuta esta rama si se cumple ` animal.lote_actual_id != pk_lote `. |
| 212 | ` return resultado_error( ` | Devuelve el resultado de ` resultado_error ` al llamador. |
| 213 | ` "El animal no pertenece actualmente " ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 214 | ` "al lote seleccionado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 215 | ` ) ` | Delimita la estructura de la instrucción de la línea 212. |
| 217 | ` if BajaGanado.objects.filter( ` | Ejecuta esta rama si se cumple el resultado de ` BajaGanado.objects.filter(ganado_id=pk_ganado).exists `. |
| 218 | ` ganado_id=pk_ganado ` | Asigna o pasa ` pk_ganado ` al nombre ` ganado_id `. |
| 219 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 220 | ` return resultado_error( ` | Devuelve el resultado de ` resultado_error ` al llamador. |
| 221 | ` "Este animal ya tiene una baja registrada." ` | Aporta un valor o parte de la instrucción iniciada en la línea 220. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 220. |
| 224 | ` if animal.estado != "DISPONIBLE": ` | Ejecuta esta rama si se cumple ` animal.estado != 'DISPONIBLE' `. |
| 225 | ` return resultado_error( ` | Devuelve el resultado de ` resultado_error ` al llamador. |
| 226 | ` "No se puede registrar la baja de " ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 227 | ` "un animal reservado, vendido o " ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 228 | ` "no disponible." ` | Aporta un valor o parte de la instrucción iniciada en la línea 225. |
| 229 | ` ) ` | Delimita la estructura de la instrucción de la línea 225. |
| 231 | ` # 1. GUARDAR REGISTRO HISTÓRICO ` | Comentario que describe ` 1. GUARDAR REGISTRO HISTÓRICO `. |
| 232 | ` baja = BajaGanado( ` | Asigna el resultado de ` BajaGanado ` a ` baja `. |
| 233 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 234 | ` lote_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_id `. |
| 235 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 236 | ` causa=causa, ` | Asigna o pasa ` causa ` al nombre ` causa `. |
| 237 | ` observacion=observacion, ` | Asigna o pasa ` observacion ` al nombre ` observacion `. |
| 238 | ` registrado_por=usuario, ` | Asigna o pasa ` usuario ` al nombre ` registrado_por `. |
| 239 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 241 | ` baja.full_clean() ` | Ejecuta la validación del modelo. |
| 242 | ` baja.save() ` | Guarda los cambios de la instancia. |
| 244 | ` # 2. GUARDAR MOVIMIENTO DE SALIDA ` | Comentario que describe ` 2. GUARDAR MOVIMIENTO DE SALIDA `. |
| 245 | ` movimiento = MovimientoLote( ` | Asigna el resultado de ` MovimientoLote ` a ` movimiento `. |
| 246 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 247 | ` lote_origen_id=pk_lote, ` | Asigna o pasa ` pk_lote ` al nombre ` lote_origen_id `. |
| 248 | ` lote_destino=None, ` | Asigna o pasa ` None ` al nombre ` lote_destino `. |
| 249 | ` tipo_movimiento=MovimientoLote.Tipo.SALIDA, ` | Asigna o pasa ` MovimientoLote.Tipo.SALIDA ` al nombre ` tipo_movimiento `. |
| 250 | ` motivo="Baja por mortalidad", ` | Asigna o pasa ` "Baja por mortalidad" ` al nombre ` motivo `. |
| 251 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 252 | ` ) ` | Delimita la estructura de la instrucción de la línea 245. |
| 254 | ` movimiento.full_clean() ` | Ejecuta la validación del modelo. |
| 255 | ` movimiento.save() ` | Guarda los cambios de la instancia. |
| 257 | ` # 3. RETIRAR GANADO DEL LOTE ` | Comentario que describe ` 3. RETIRAR GANADO DEL LOTE `. |
| 258 | ` animal.estado = "NO_DISPONIBLE" ` | Asigna ` 'NO_DISPONIBLE' ` a ` animal.estado `. |
| 259 | ` animal.publicado = False ` | Asigna ` False ` a ` animal.publicado `. |
| 260 | ` animal.lote_actual = None ` | Asigna ` None ` a ` animal.lote_actual `. |
| 262 | ` animal.full_clean() ` | Ejecuta la validación del modelo. |
| 264 | ` animal.save( ` | Guarda los cambios de la instancia. |
| 265 | ` update_fields=[ ` | Asigna o pasa ` [ ` al nombre ` update_fields `. |
| 266 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 264. |
| 267 | ` "publicado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 264. |
| 268 | ` "lote_actual", ` | Aporta un valor o parte de la instrucción iniciada en la línea 264. |
| 269 | ` ] ` | Delimita la estructura de la instrucción de la línea 264. |
| 270 | ` ) ` | Delimita la estructura de la instrucción de la línea 264. |
| 272 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 273 | ` return resultado_error(str(error)) ` | Devuelve ` resultado_error(str(error)) ` al llamador. |
| 275 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 276 | ` return resultado_error( ` | Devuelve el resultado de ` resultado_error ` al llamador. |
| 277 | ` "No se pudo registrar la baja. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 278 | ` "Comprueba que el animal no tenga " ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 279 | ` "una baja previa." ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 280 | ` ) ` | Delimita la estructura de la instrucción de la línea 276. |
| 282 | ` return ResultadoMortalidadV2( ` | Devuelve el resultado de ` ResultadoMortalidadV2 ` al llamador. |
| 283 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 284 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 285 | ` "Baja registrada correctamente. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 282. |
| 286 | ` "El animal fue retirado del lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 282. |
| 287 | ` ), ` | Delimita la estructura de la instrucción de la línea 282. |
| 288 | ` ) ` | Delimita la estructura de la instrucción de la línea 282. |
