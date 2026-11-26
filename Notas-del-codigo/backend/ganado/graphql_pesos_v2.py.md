# backend/ganado/graphql_pesos_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/graphql_pesos_v2.py)

166 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 5 | ` import strawberry ` | Importa ` strawberry `. |
| 7 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 8 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 9 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 10 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 12 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 13 | ` from ganado.models import Ganado, Lote, Pesaje ` | Importa ` Ganado, Lote, Pesaje ` desde ` ganado.models `. |
| 16 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` AnimalPesosV2 `. |
| 17 | ` class AnimalPesosV2: ` | Define la clase ` AnimalPesosV2 `. |
| 18 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 19 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 20 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 23 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` PesajeV2 `. |
| 24 | ` class PesajeV2: ` | Define la clase ` PesajeV2 `. |
| 25 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 26 | ` ganado_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` ganado_id `. |
| 27 | ` ganado_codigo: str ` | Declara el tipo ` str ` para ` ganado_codigo `. |
| 28 | ` ganado_nombre: str ` | Declara el tipo ` str ` para ` ganado_nombre `. |
| 29 | ` peso: str ` | Declara el tipo ` str ` para ` peso `. |
| 30 | ` fecha_pesaje: date ` | Declara el tipo ` date ` para ` fecha_pesaje `. |
| 31 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 34 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoPesajeV2 `. |
| 35 | ` class ResultadoPesajeV2: ` | Define la clase ` ResultadoPesajeV2 `. |
| 36 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 37 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 38 | ` pesaje_id: strawberry.ID \| None ` | Declara el tipo ` strawberry.ID \| None ` para ` pesaje_id `. |
| 41 | ` def validar_id(valor): ` | Define la función ` validar_id ` con los parámetros ` valor `. |
| 42 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 43 | ` numero = int(str(valor)) ` | Asigna ` int(str(valor)) ` a ` numero `. |
| 44 | ` except (ValueError, TypeError): ` | Atiende ` (ValueError, TypeError) `. |
| 45 | ` raise GraphQLError("Identificador inválido.") ` | Lanza la excepción ` GraphQLError('Identificador inválido.') `. |
| 47 | ` if numero <= 0: ` | Ejecuta esta rama si se cumple ` numero <= 0 `. |
| 48 | ` raise GraphQLError("Identificador inválido.") ` | Lanza la excepción ` GraphQLError('Identificador inválido.') `. |
| 50 | ` return numero ` | Devuelve ` numero ` al llamador. |
| 53 | ` def convertir_pesaje(pesaje): ` | Define la función ` convertir_pesaje ` con los parámetros ` pesaje `. |
| 54 | ` return PesajeV2( ` | Devuelve el resultado de ` PesajeV2 ` al llamador. |
| 55 | ` id=strawberry.ID(str(pesaje.pk)), ` | Asigna o pasa ` strawberry.ID(str(pesaje.pk)) ` al nombre ` id `. |
| 56 | ` ganado_id=strawberry.ID(str(pesaje.ganado_id)), ` | Asigna o pasa ` strawberry.ID(str(pesaje.ganado_id)) ` al nombre ` ganado_id `. |
| 57 | ` ganado_codigo=pesaje.ganado.codigo, ` | Asigna o pasa ` pesaje.ganado.codigo ` al nombre ` ganado_codigo `. |
| 58 | ` ganado_nombre=pesaje.ganado.nombre_identificador, ` | Asigna o pasa ` pesaje.ganado.nombre_identificador ` al nombre ` ganado_nombre `. |
| 59 | ` peso=str(pesaje.peso), ` | Asigna o pasa ` str(pesaje.peso) ` al nombre ` peso `. |
| 60 | ` fecha_pesaje=pesaje.fecha_pesaje, ` | Asigna o pasa ` pesaje.fecha_pesaje ` al nombre ` fecha_pesaje `. |
| 61 | ` observacion=pesaje.observacion, ` | Asigna o pasa ` pesaje.observacion ` al nombre ` observacion `. |
| 62 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 65 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasPesosV2 `. |
| 66 | ` class ConsultasPesosV2: ` | Define la clase ` ConsultasPesosV2 `. |
| 68 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` animales_lote_pesos_v2 `. |
| 69 | ` def animales_lote_pesos_v2( ` | Define la función ` animales_lote_pesos_v2 ` con los parámetros ` self, info, lote_id `. |
| 70 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 72 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 73 | ` ) -> list[AnimalPesosV2]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 75 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 76 | ` identificador = validar_id(lote_id) ` | Asigna ` validar_id(lote_id) ` a ` identificador `. |
| 78 | ` if not Lote.objects.filter(pk=identificador).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=identificador).exists() `. |
| 79 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 81 | ` animales = ( ` | Asigna el resultado de ` Ganado.objects.filter(lote_actual_id=identificador).order_by ` a ` animales `. |
| 82 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 81. |
| 83 | ` .filter(lote_actual_id=identificador) ` | Filtra los resultados con los criterios indicados. |
| 84 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 85 | ` ) ` | Delimita la estructura de la instrucción de la línea 81. |
| 87 | ` return [ ` | Devuelve ` [AnimalPesosV2(id=strawberry.ID(str(animal.pk)), codigo=animal.codigo, nombre=animal.nombre_identificador) for animal in animales] ` al llamador. |
| 88 | ` AnimalPesosV2( ` | Invoca ` AnimalPesosV2 ` con los argumentos indicados. |
| 89 | ` id=strawberry.ID(str(animal.pk)), ` | Asigna o pasa ` strawberry.ID(str(animal.pk)) ` al nombre ` id `. |
| 90 | ` codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` codigo `. |
| 91 | ` nombre=animal.nombre_identificador, ` | Asigna o pasa ` animal.nombre_identificador ` al nombre ` nombre `. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 93 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 94 | ` ] ` | Delimita la estructura de la instrucción de la línea 87. |
| 96 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` pesajes_lote_v2 `. |
| 97 | ` def pesajes_lote_v2( ` | Define la función ` pesajes_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 98 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 99 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 100 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 101 | ` ) -> list[PesajeV2]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 103 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 104 | ` identificador = validar_id(lote_id) ` | Asigna ` validar_id(lote_id) ` a ` identificador `. |
| 106 | ` if not Lote.objects.filter(pk=identificador).exists(): ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=identificador).exists() `. |
| 107 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 109 | ` registros = ( ` | Asigna el resultado de ` Pesaje.objects.filter(ganado__lote_actual_id=identificador).select_related('ganado').order_by ` a ` registros `. |
| 110 | ` Pesaje.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 111 | ` .filter(ganado__lote_actual_id=identificador) ` | Filtra los resultados con los criterios indicados. |
| 112 | ` .select_related("ganado") ` | Incluye relaciones en la misma consulta. |
| 113 | ` .order_by("-fecha_pesaje", "-id") ` | Ordena la consulta por los campos indicados. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 116 | ` return [ ` | Devuelve ` [convertir_pesaje(registro) for registro in registros] ` al llamador. |
| 117 | ` convertir_pesaje(registro) ` | Invoca ` convertir_pesaje ` con los argumentos indicados. |
| 118 | ` for registro in registros ` | Recorre los elementos según ` registro in registros `. |
| 119 | ` ] ` | Delimita la estructura de la instrucción de la línea 116. |
| 122 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesPesosV2 `. |
| 123 | ` class MutacionesPesosV2: ` | Define la clase ` MutacionesPesosV2 `. |
| 125 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_pesaje_v2 `. |
| 126 | ` def registrar_pesaje_v2( ` | Define la función ` registrar_pesaje_v2 ` con los parámetros ` self, info, lote_id, ganado_id, peso, fecha_pesaje, observacion `. |
| 127 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 128 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 129 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 130 | ` ganado_id: strawberry.ID, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` strawberry.ID `. |
| 131 | ` peso: str, ` | Especifica el valor o tipo de ` peso ` mediante ` str `. |
| 132 | ` fecha_pesaje: date, ` | Especifica el valor o tipo de ` fecha_pesaje ` mediante ` date `. |
| 133 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 134 | ` ) -> ResultadoPesajeV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 136 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 138 | ` identificador_lote = validar_id(lote_id) ` | Asigna ` validar_id(lote_id) ` a ` identificador_lote `. |
| 139 | ` identificador_ganado = validar_id(ganado_id) ` | Asigna ` validar_id(ganado_id) ` a ` identificador_ganado `. |
| 141 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 142 | ` peso_decimal = Decimal(peso) ` | Asigna ` Decimal(peso) ` a ` peso_decimal `. |
| 143 | ` except (InvalidOperation, ValueError, TypeError): ` | Atiende ` (InvalidOperation, ValueError, TypeError) `. |
| 144 | ` return ResultadoPesajeV2( ` | Devuelve el resultado de ` ResultadoPesajeV2 ` al llamador. |
| 145 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 146 | ` mensaje="El peso no es válido.", ` | Asigna o pasa ` "El peso no es válido." ` al nombre ` mensaje `. |
| 147 | ` pesaje_id=None, ` | Asigna o pasa ` None ` al nombre ` pesaje_id `. |
| 148 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 150 | ` if ( ` | Ejecuta esta rama si se cumple ` not peso_decimal.is_finite() or peso_decimal <= 0 or peso_decimal.as_tuple().exponent < -2 `. |
| 151 | ` not peso_decimal.is_finite() ` | Invoca ` peso_decimal.is_finite ` con los argumentos indicados. |
| 152 | ` or peso_decimal <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 153 | ` or peso_decimal.as_tuple().exponent < -2 ` | Invoca ` peso_decimal.as_tuple ` con los argumentos indicados. |
| 154 | ` ): ` | Delimita la estructura de la instrucción de la línea 150. |
| 155 | ` return ResultadoPesajeV2( ` | Devuelve el resultado de ` ResultadoPesajeV2 ` al llamador. |
| 156 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 157 | ` mensaje="Ingresa un peso positivo con máximo dos decimales.", ` | Asigna o pasa ` "Ingresa un peso positivo con máximo dos decimales." ` al nombre ` mensaje `. |
| 158 | ` pesaje_id=None, ` | Asigna o pasa ` None ` al nombre ` pesaje_id `. |
| 159 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 161 | ` if fecha_pesaje > date.today(): ` | Ejecuta esta rama si se cumple ` fecha_pesaje > date.today() `. |
| 162 | ` return ResultadoPesajeV2( ` | Devuelve el resultado de ` ResultadoPesajeV2 ` al llamador. |
| 163 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 164 | ` mensaje="La fecha del pesaje no puede ser futura.", ` | Asigna o pasa ` "La fecha del pesaje no puede ser futura." ` al nombre ` mensaje `. |
| 165 | ` pesaje_id=None, ` | Asigna o pasa ` None ` al nombre ` pesaje_id `. |
| 166 | ` ) ` | Delimita la estructura de la instrucción de la línea 162. |
| 168 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 169 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 171 | ` animal = ( ` | Asigna el resultado de ` Ganado.objects.select_for_update().filter(pk=identificador_ganado, lote_actual_id=identificador_lote).first ` a ` animal `. |
| 172 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 173 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 174 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 175 | ` pk=identificador_ganado, ` | Asigna o pasa ` identificador_ganado ` al nombre ` pk `. |
| 176 | ` lote_actual_id=identificador_lote, ` | Asigna o pasa ` identificador_lote ` al nombre ` lote_actual_id `. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 171. |
| 178 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 179 | ` ) ` | Delimita la estructura de la instrucción de la línea 171. |
| 181 | ` if animal is None: ` | Ejecuta esta rama si se cumple ` animal is None `. |
| 182 | ` return ResultadoPesajeV2( ` | Devuelve el resultado de ` ResultadoPesajeV2 ` al llamador. |
| 183 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 184 | ` mensaje="El animal no pertenece actualmente a este lote.", ` | Asigna o pasa ` "El animal no pertenece actualmente a este lote." ` al nombre ` mensaje `. |
| 185 | ` pesaje_id=None, ` | Asigna o pasa ` None ` al nombre ` pesaje_id `. |
| 186 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 188 | ` registro = Pesaje( ` | Asigna el resultado de ` Pesaje ` a ` registro `. |
| 189 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 190 | ` peso=peso_decimal, ` | Asigna o pasa ` peso_decimal ` al nombre ` peso `. |
| 191 | ` fecha_pesaje=fecha_pesaje, ` | Asigna o pasa ` fecha_pesaje ` al nombre ` fecha_pesaje `. |
| 192 | ` observacion=observacion.strip(), ` | Asigna o pasa ` observacion.strip() ` al nombre ` observacion `. |
| 193 | ` ) ` | Delimita la estructura de la instrucción de la línea 188. |
| 195 | ` registro.full_clean() ` | Ejecuta la validación del modelo. |
| 196 | ` registro.save() ` | Guarda los cambios de la instancia. |
| 198 | ` return ResultadoPesajeV2( ` | Devuelve el resultado de ` ResultadoPesajeV2 ` al llamador. |
| 199 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 200 | ` mensaje="Peso registrado correctamente.", ` | Asigna o pasa ` "Peso registrado correctamente." ` al nombre ` mensaje `. |
| 201 | ` pesaje_id=strawberry.ID(str(registro.pk)), ` | Asigna o pasa ` strawberry.ID(str(registro.pk)) ` al nombre ` pesaje_id `. |
| 202 | ` ) ` | Delimita la estructura de la instrucción de la línea 198. |
| 204 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 205 | ` return ResultadoPesajeV2( ` | Devuelve el resultado de ` ResultadoPesajeV2 ` al llamador. |
| 206 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 207 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 208 | ` pesaje_id=None, ` | Asigna o pasa ` None ` al nombre ` pesaje_id `. |
| 209 | ` ) ` | Delimita la estructura de la instrucción de la línea 205. |
