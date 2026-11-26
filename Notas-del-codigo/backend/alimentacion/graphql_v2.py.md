# backend/alimentacion/graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/alimentacion/graphql_v2.py)

437 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 4 | ` from zoneinfo import ZoneInfo ` | Importa ` ZoneInfo ` desde ` zoneinfo `. |
| 6 | ` import strawberry ` | Importa ` strawberry `. |
| 7 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 8 | ` from django.db import IntegrityError, transaction ` | Importa ` IntegrityError, transaction ` desde ` django.db `. |
| 9 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 10 | ` from django.db.models.deletion import ProtectedError ` | Importa ` ProtectedError ` desde ` django.db.models.deletion `. |
| 11 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 12 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 13 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 15 | ` from alimentacion.models import ( ` | Importa ` Alimento, EntradaAlimento, ConsumoAlimento ` desde ` alimentacion.models `. |
| 16 | ` Alimento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` EntradaAlimento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 18 | ` ConsumoAlimento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 20 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 21 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 24 | ` ZONA_HORARIA_BOLIVIA = ZoneInfo("America/La_Paz") ` | Asigna ` ZoneInfo('America/La_Paz') ` a ` ZONA_HORARIA_BOLIVIA `. |
| 27 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 28 | ` # TIPOS GRAPHQL - ALIMENTACION ` | Comentario que describe ` TIPOS GRAPHQL - ALIMENTACION `. |
| 29 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 31 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` InventarioAlimentoV2 `. |
| 32 | ` class InventarioAlimentoV2: ` | Define la clase ` InventarioAlimentoV2 `. |
| 33 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 34 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 35 | ` stock_kg: str ` | Declara el tipo ` str ` para ` stock_kg `. |
| 38 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MovimientoAlimentoV2 `. |
| 39 | ` class MovimientoAlimentoV2: ` | Define la clase ` MovimientoAlimentoV2 `. |
| 40 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 41 | ` alimento_nombre: str ` | Declara el tipo ` str ` para ` alimento_nombre `. |
| 42 | ` cantidad_kg: str ` | Declara el tipo ` str ` para ` cantidad_kg `. |
| 43 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 44 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 47 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoAlimentacionV2 `. |
| 48 | ` class ResultadoAlimentacionV2: ` | Define la clase ` ResultadoAlimentacionV2 `. |
| 49 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 50 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 53 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 54 | ` # FUNCIONES AUXILIARES ` | Comentario que describe ` FUNCIONES AUXILIARES `. |
| 55 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 57 | ` def _pk(valor: strawberry.ID) -> int: ` | Define la función ` _pk ` con los parámetros ` valor `. |
| 58 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 59 | ` numero = int(str(valor)) ` | Asigna ` int(str(valor)) ` a ` numero `. |
| 60 | ` except (TypeError, ValueError): ` | Atiende ` (TypeError, ValueError) `. |
| 61 | ` raise GraphQLError("Identificador inválido.") ` | Lanza la excepción ` GraphQLError('Identificador inválido.') `. |
| 63 | ` if numero <= 0: ` | Ejecuta esta rama si se cumple ` numero <= 0 `. |
| 64 | ` raise GraphQLError("Identificador inválido.") ` | Lanza la excepción ` GraphQLError('Identificador inválido.') `. |
| 66 | ` return numero ` | Devuelve ` numero ` al llamador. |
| 69 | ` def _cantidad(valor: str) -> Decimal: ` | Define la función ` _cantidad ` con los parámetros ` valor `. |
| 70 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 71 | ` numero = Decimal(valor.strip().replace(",", ".")) ` | Asigna ` Decimal(valor.strip().replace(',', '.')) ` a ` numero `. |
| 72 | ` except (InvalidOperation, ValueError): ` | Atiende ` (InvalidOperation, ValueError) `. |
| 73 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 74 | ` "La cantidad debe ser un número válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 73. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 73. |
| 77 | ` if ( ` | Ejecuta esta rama si se cumple ` not numero.is_finite() or numero <= 0 or numero.as_tuple().exponent < -2 `. |
| 78 | ` not numero.is_finite() ` | Invoca ` numero.is_finite ` con los argumentos indicados. |
| 79 | ` or numero <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 80 | ` or numero.as_tuple().exponent < -2 ` | Invoca ` numero.as_tuple ` con los argumentos indicados. |
| 81 | ` ): ` | Delimita la estructura de la instrucción de la línea 77. |
| 82 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 83 | ` "La cantidad debe ser positiva " ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 84 | ` "y tener máximo dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 85 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 87 | ` return numero ` | Devuelve ` numero ` al llamador. |
| 90 | ` def _stock(alimento_id: int) -> Decimal: ` | Define la función ` _stock ` con los parámetros ` alimento_id `. |
| 91 | ` entradas = ( ` | Asigna ` EntradaAlimento.objects.filter(alimento_id=alimento_id).aggregate(total=Sum('cantidad_kg'))['total'] or Decimal('0') ` a ` entradas `. |
| 92 | ` EntradaAlimento.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 93 | ` .filter(alimento_id=alimento_id) ` | Filtra los resultados con los criterios indicados. |
| 94 | ` .aggregate(total=Sum("cantidad_kg"))["total"] ` | Calcula un resumen agregado de los registros. |
| 95 | ` or Decimal("0") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 96 | ` ) ` | Delimita la estructura de la instrucción de la línea 91. |
| 98 | ` consumos = ( ` | Asigna ` ConsumoAlimento.objects.filter(alimento_id=alimento_id).aggregate(total=Sum('cantidad_kg'))['total'] or Decimal('0') ` a ` consumos `. |
| 99 | ` ConsumoAlimento.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` .filter(alimento_id=alimento_id) ` | Filtra los resultados con los criterios indicados. |
| 101 | ` .aggregate(total=Sum("cantidad_kg"))["total"] ` | Calcula un resumen agregado de los registros. |
| 102 | ` or Decimal("0") ` | Invoca ` Decimal ` con los argumentos indicados. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 98. |
| 105 | ` return (entradas - consumos).quantize(Decimal("0.01")) ` | Devuelve ` (entradas - consumos).quantize(Decimal('0.01')) ` al llamador. |
| 108 | ` def _validar_fecha(fecha: date) -> None: ` | Define la función ` _validar_fecha ` con los parámetros ` fecha `. |
| 109 | ` if fecha > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA): ` | Ejecuta esta rama si se cumple ` fecha > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA) `. |
| 110 | ` raise ValidationError("La fecha no puede ser futura.") ` | Lanza la excepción ` ValidationError('La fecha no puede ser futura.') `. |
| 113 | ` def _guardar_entrada(alimento, cantidad, fecha, observacion, usuario): ` | Define la función ` _guardar_entrada ` con los parámetros ` alimento, cantidad, fecha, observacion, usuario `. |
| 114 | ` registro = EntradaAlimento( ` | Asigna el resultado de ` EntradaAlimento ` a ` registro `. |
| 115 | ` alimento=alimento, ` | Asigna o pasa ` alimento ` al nombre ` alimento `. |
| 116 | ` cantidad_kg=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad_kg `. |
| 117 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 118 | ` observacion=observacion.strip(), ` | Asigna o pasa ` observacion.strip() ` al nombre ` observacion `. |
| 119 | ` registrado_por=usuario, ` | Asigna o pasa ` usuario ` al nombre ` registrado_por `. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 114. |
| 121 | ` registro.full_clean() ` | Ejecuta la validación del modelo. |
| 122 | ` registro.save() ` | Guarda los cambios de la instancia. |
| 125 | ` def _bloquear_movimiento(registros, mensaje): ` | Define la función ` _bloquear_movimiento ` con los parámetros ` registros, mensaje `. |
| 126 | ` alimento_id = registros.values_list("alimento_id", flat=True).first() ` | Asigna ` registros.values_list('alimento_id', flat=True).first() ` a ` alimento_id `. |
| 127 | ` if alimento_id is None: ` | Ejecuta esta rama si se cumple ` alimento_id is None `. |
| 128 | ` raise ValidationError(mensaje) ` | Lanza la excepción ` ValidationError(mensaje) `. |
| 130 | ` if Alimento.objects.select_for_update().filter(pk=alimento_id).first() is None: ` | Ejecuta esta rama si se cumple ` Alimento.objects.select_for_update().filter(pk=alimento_id).first() is None `. |
| 131 | ` raise ValidationError(mensaje) ` | Lanza la excepción ` ValidationError(mensaje) `. |
| 132 | ` registro = registros.select_for_update().first() ` | Asigna ` registros.select_for_update().first() ` a ` registro `. |
| 133 | ` if registro is None: ` | Ejecuta esta rama si se cumple ` registro is None `. |
| 134 | ` raise ValidationError(mensaje) ` | Lanza la excepción ` ValidationError(mensaje) `. |
| 135 | ` return registro ` | Devuelve ` registro ` al llamador. |
| 138 | ` def _resultado_error( ` | Define la función ` _resultado_error ` con los parámetros ` error `. |
| 139 | ` error: ValidationError, ` | Especifica el valor o tipo de ` error ` mediante ` ValidationError `. |
| 140 | ` ) -> ResultadoAlimentacionV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 141 | ` if any('alimento_nombre_ci_unico' in str(m) for m in error.messages): ` | Ejecuta esta rama si se cumple ` any(('alimento_nombre_ci_unico' in str(m) for m in error.messages)) `. |
| 142 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 143 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 144 | ` mensaje='Ese alimento ya existe. Selecciónalo en Bodega.', ` | Asigna o pasa ` 'Ese alimento ya existe. Selecciónalo en Bodega.' ` al nombre ` mensaje `. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 147 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 148 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 149 | ` mensaje="; ".join(error.messages), ` | Asigna o pasa ` "; ".join(error.messages) ` al nombre ` mensaje `. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 153 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 154 | ` # CONSULTAS GRAPHQL ` | Comentario que describe ` CONSULTAS GRAPHQL `. |
| 155 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 157 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasAlimentacionV2 `. |
| 158 | ` class ConsultasAlimentacionV2: ` | Define la clase ` ConsultasAlimentacionV2 `. |
| 160 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 161 | ` # INVENTARIO DE ALIMENTOS ` | Comentario que describe ` INVENTARIO DE ALIMENTOS `. |
| 162 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 164 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` inventario_alimentos_v2 `. |
| 165 | ` def inventario_alimentos_v2( ` | Define la función ` inventario_alimentos_v2 ` con los parámetros ` self, info `. |
| 166 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 167 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 168 | ` ) -> list[InventarioAlimentoV2]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 170 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 172 | ` alimentos = ( ` | Asigna el resultado de ` Alimento.objects.filter(activo=True).order_by ` a ` alimentos `. |
| 173 | ` Alimento.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 172. |
| 174 | ` .filter(activo=True) ` | Filtra los resultados con los criterios indicados. |
| 175 | ` .order_by("nombre") ` | Ordena la consulta por los campos indicados. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 172. |
| 178 | ` return [ ` | Devuelve ` [InventarioAlimentoV2(id=strawberry.ID(str(alimento.pk)), nombre=alimento.nombre, stock_kg=f'{_stock(alimento.pk):.2f}') for alimento … ` al llamador. |
| 179 | ` InventarioAlimentoV2( ` | Invoca ` InventarioAlimentoV2 ` con los argumentos indicados. |
| 180 | ` id=strawberry.ID(str(alimento.pk)), ` | Asigna o pasa ` strawberry.ID(str(alimento.pk)) ` al nombre ` id `. |
| 181 | ` nombre=alimento.nombre, ` | Asigna o pasa ` alimento.nombre ` al nombre ` nombre `. |
| 182 | ` stock_kg=f"{_stock(alimento.pk):.2f}", ` | Asigna o pasa ` f"{_stock(alimento.pk):.2f}" ` al nombre ` stock_kg `. |
| 183 | ` ) ` | Delimita la estructura de la instrucción de la línea 178. |
| 184 | ` for alimento in alimentos ` | Recorre los elementos según ` alimento in alimentos `. |
| 185 | ` ] ` | Delimita la estructura de la instrucción de la línea 178. |
| 187 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 188 | ` # ENTRADAS A BODEGA ` | Comentario que describe ` ENTRADAS A BODEGA `. |
| 189 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 191 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` entradas_alimento_v2 `. |
| 192 | ` def entradas_alimento_v2( ` | Define la función ` entradas_alimento_v2 ` con los parámetros ` self, info `. |
| 193 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 195 | ` ) -> list[MovimientoAlimentoV2]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 197 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 199 | ` registros = ( ` | Asigna ` EntradaAlimento.objects.select_related('alimento').order_by('-fecha', '-id')[:100] ` a ` registros `. |
| 200 | ` EntradaAlimento.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 201 | ` .select_related("alimento") ` | Incluye relaciones en la misma consulta. |
| 202 | ` .order_by("-fecha", "-id")[:100] ` | Ordena la consulta por los campos indicados. |
| 203 | ` ) ` | Delimita la estructura de la instrucción de la línea 199. |
| 205 | ` return [ ` | Devuelve ` [MovimientoAlimentoV2(id=strawberry.ID(str(registro.pk)), alimento_nombre=registro.alimento.nombre, cantidad_kg=str(registro.cantidad_… ` al llamador. |
| 206 | ` MovimientoAlimentoV2( ` | Invoca ` MovimientoAlimentoV2 ` con los argumentos indicados. |
| 207 | ` id=strawberry.ID(str(registro.pk)), ` | Asigna o pasa ` strawberry.ID(str(registro.pk)) ` al nombre ` id `. |
| 208 | ` alimento_nombre=registro.alimento.nombre, ` | Asigna o pasa ` registro.alimento.nombre ` al nombre ` alimento_nombre `. |
| 209 | ` cantidad_kg=str(registro.cantidad_kg), ` | Asigna o pasa ` str(registro.cantidad_kg) ` al nombre ` cantidad_kg `. |
| 210 | ` fecha=registro.fecha, ` | Asigna o pasa ` registro.fecha ` al nombre ` fecha `. |
| 211 | ` observacion=registro.observacion, ` | Asigna o pasa ` registro.observacion ` al nombre ` observacion `. |
| 212 | ` ) ` | Delimita la estructura de la instrucción de la línea 205. |
| 213 | ` for registro in registros ` | Recorre los elementos según ` registro in registros `. |
| 214 | ` ] ` | Delimita la estructura de la instrucción de la línea 205. |
| 216 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 217 | ` # CONSUMOS POR LOTE ` | Comentario que describe ` CONSUMOS POR LOTE `. |
| 218 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 220 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` consumos_lote_v2 `. |
| 221 | ` def consumos_lote_v2( ` | Define la función ` consumos_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 222 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 223 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 224 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 225 | ` ) -> list[MovimientoAlimentoV2]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 221. |
| 227 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 229 | ` identificador = _pk(lote_id) ` | Asigna ` _pk(lote_id) ` a ` identificador `. |
| 231 | ` if not Lote.objects.filter( ` | Ejecuta esta rama si se cumple ` not Lote.objects.filter(pk=identificador).exists() `. |
| 232 | ` pk=identificador ` | Asigna o pasa ` identificador ` al nombre ` pk `. |
| 233 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 234 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 235 | ` "El lote no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 234. |
| 236 | ` ) ` | Delimita la estructura de la instrucción de la línea 234. |
| 238 | ` registros = ( ` | Asigna ` ConsumoAlimento.objects.filter(lote_id=identificador).select_related('alimento').order_by('-fecha', '-id')[:100] ` a ` registros `. |
| 239 | ` ConsumoAlimento.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 238. |
| 240 | ` .filter(lote_id=identificador) ` | Filtra los resultados con los criterios indicados. |
| 241 | ` .select_related("alimento") ` | Incluye relaciones en la misma consulta. |
| 242 | ` .order_by("-fecha", "-id")[:100] ` | Ordena la consulta por los campos indicados. |
| 243 | ` ) ` | Delimita la estructura de la instrucción de la línea 238. |
| 245 | ` return [ ` | Devuelve ` [MovimientoAlimentoV2(id=strawberry.ID(str(registro.pk)), alimento_nombre=registro.alimento.nombre, cantidad_kg=str(registro.cantidad_… ` al llamador. |
| 246 | ` MovimientoAlimentoV2( ` | Invoca ` MovimientoAlimentoV2 ` con los argumentos indicados. |
| 247 | ` id=strawberry.ID(str(registro.pk)), ` | Asigna o pasa ` strawberry.ID(str(registro.pk)) ` al nombre ` id `. |
| 248 | ` alimento_nombre=registro.alimento.nombre, ` | Asigna o pasa ` registro.alimento.nombre ` al nombre ` alimento_nombre `. |
| 249 | ` cantidad_kg=str(registro.cantidad_kg), ` | Asigna o pasa ` str(registro.cantidad_kg) ` al nombre ` cantidad_kg `. |
| 250 | ` fecha=registro.fecha, ` | Asigna o pasa ` registro.fecha ` al nombre ` fecha `. |
| 251 | ` observacion=registro.observacion, ` | Asigna o pasa ` registro.observacion ` al nombre ` observacion `. |
| 252 | ` ) ` | Delimita la estructura de la instrucción de la línea 245. |
| 253 | ` for registro in registros ` | Recorre los elementos según ` registro in registros `. |
| 254 | ` ] ` | Delimita la estructura de la instrucción de la línea 245. |
| 257 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 258 | ` # MUTACIONES GRAPHQL ` | Comentario que describe ` MUTACIONES GRAPHQL `. |
| 259 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 261 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MutacionesAlimentacionV2 `. |
| 262 | ` class MutacionesAlimentacionV2: ` | Define la clase ` MutacionesAlimentacionV2 `. |
| 264 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 265 | ` # CREAR ALIMENTO ` | Comentario que describe ` CREAR ALIMENTO `. |
| 266 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 268 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` crear_alimento_v2 `. |
| 269 | ` def crear_alimento_v2( ` | Define la función ` crear_alimento_v2 ` con los parámetros ` self, info, nombre, cantidad_inicial_kg, fecha, observacion `. |
| 270 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 269. |
| 271 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 272 | ` nombre: str, ` | Especifica el valor o tipo de ` nombre ` mediante ` str `. |
| 273 | ` cantidad_inicial_kg: str \| None = None, ` | Especifica el valor o tipo de ` cantidad_inicial_kg ` mediante ` str \| None = None `. |
| 274 | ` fecha: date \| None = None, ` | Especifica el valor o tipo de ` fecha ` mediante ` date \| None = None `. |
| 275 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 276 | ` ) -> ResultadoAlimentacionV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 269. |
| 278 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 280 | ` nombre = nombre.strip() ` | Asigna ` nombre.strip() ` a ` nombre `. |
| 282 | ` if not nombre: ` | Ejecuta esta rama si se cumple ` not nombre `. |
| 283 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 284 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 285 | ` mensaje="Escribe el nombre del alimento.", ` | Asigna o pasa ` "Escribe el nombre del alimento." ` al nombre ` mensaje `. |
| 286 | ` ) ` | Delimita la estructura de la instrucción de la línea 283. |
| 288 | ` if Alimento.objects.filter(nombre__iexact=nombre).exists(): ` | Ejecuta esta rama si se cumple ` Alimento.objects.filter(nombre__iexact=nombre).exists() `. |
| 289 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 290 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 291 | ` mensaje='Ese alimento ya existe. Selecciónalo para registrar una entrada.', ` | Asigna o pasa ` 'Ese alimento ya existe. Selecciónalo para registrar una entrada.' ` al nombre ` mensaje `. |
| 292 | ` ) ` | Delimita la estructura de la instrucción de la línea 289. |
| 294 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 295 | ` cantidad = None if cantidad_inicial_kg is None else _cantidad(cantidad_inicial_kg) ` | Asigna ` None if cantidad_inicial_kg is None else _cantidad(cantidad_inicial_kg) ` a ` cantidad `. |
| 296 | ` if cantidad is not None: ` | Ejecuta esta rama si se cumple ` cantidad is not None `. |
| 297 | ` fecha = fecha or timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA) ` | Asigna ` fecha or timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA) ` a ` fecha `. |
| 298 | ` _validar_fecha(fecha) ` | Invoca ` _validar_fecha ` con los argumentos indicados. |
| 300 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 301 | ` registro = Alimento( ` | Asigna el resultado de ` Alimento ` a ` registro `. |
| 302 | ` nombre=nombre, ` | Asigna o pasa ` nombre ` al nombre ` nombre `. |
| 303 | ` ) ` | Delimita la estructura de la instrucción de la línea 301. |
| 305 | ` registro.full_clean() ` | Ejecuta la validación del modelo. |
| 306 | ` registro.save() ` | Guarda los cambios de la instancia. |
| 307 | ` if cantidad is not None: ` | Ejecuta esta rama si se cumple ` cantidad is not None `. |
| 308 | ` _guardar_entrada(registro, cantidad, fecha, observacion, usuario) ` | Invoca ` _guardar_entrada ` con los argumentos indicados. |
| 310 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 311 | ` return _resultado_error(error) ` | Devuelve ` _resultado_error(error) ` al llamador. |
| 313 | ` except IntegrityError: ` | Atiende ` IntegrityError `. |
| 314 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 315 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 316 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 317 | ` "Ya existe un alimento " ` | Aporta un valor o parte de la instrucción iniciada en la línea 314. |
| 318 | ` "con ese nombre." ` | Aporta un valor o parte de la instrucción iniciada en la línea 314. |
| 319 | ` ), ` | Delimita la estructura de la instrucción de la línea 314. |
| 320 | ` ) ` | Delimita la estructura de la instrucción de la línea 314. |
| 322 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 323 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 324 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 325 | ` "Alimento creado y entrada registrada en bodega." ` | Aporta un valor o parte de la instrucción iniciada en la línea 322. |
| 326 | ` if cantidad is not None ` | Decide si ejecuta la rama según ` cantidad is not None `. |
| 327 | ` else "Alimento creado correctamente." ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 328 | ` ), ` | Delimita la estructura de la instrucción de la línea 322. |
| 329 | ` ) ` | Delimita la estructura de la instrucción de la línea 322. |
| 331 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 332 | ` # REGISTRAR ENTRADA A BODEGA ` | Comentario que describe ` REGISTRAR ENTRADA A BODEGA `. |
| 333 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 335 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_entrada_alimento_v2 `. |
| 336 | ` def registrar_entrada_alimento_v2( ` | Define la función ` registrar_entrada_alimento_v2 ` con los parámetros ` self, info, alimento_id, cantidad_kg, fecha, observacion `. |
| 337 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 336. |
| 338 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 339 | ` alimento_id: strawberry.ID, ` | Especifica el valor o tipo de ` alimento_id ` mediante ` strawberry.ID `. |
| 340 | ` cantidad_kg: str, ` | Especifica el valor o tipo de ` cantidad_kg ` mediante ` str `. |
| 341 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 342 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 343 | ` ) -> ResultadoAlimentacionV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 336. |
| 345 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 347 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 348 | ` cantidad = _cantidad(cantidad_kg) ` | Asigna ` _cantidad(cantidad_kg) ` a ` cantidad `. |
| 349 | ` _validar_fecha(fecha) ` | Invoca ` _validar_fecha ` con los argumentos indicados. |
| 350 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 352 | ` alimento = ( ` | Asigna el resultado de ` Alimento.objects.select_for_update().filter(pk=_pk(alimento_id), activo=True).first ` a ` alimento `. |
| 353 | ` Alimento.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 352. |
| 354 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 355 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 356 | ` pk=_pk(alimento_id), ` | Asigna o pasa ` _pk(alimento_id) ` al nombre ` pk `. |
| 357 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 358 | ` ) ` | Delimita la estructura de la instrucción de la línea 352. |
| 359 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 360 | ` ) ` | Delimita la estructura de la instrucción de la línea 352. |
| 362 | ` if alimento is None: ` | Ejecuta esta rama si se cumple ` alimento is None `. |
| 363 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 364 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 365 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 366 | ` "El alimento no existe " ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 367 | ` "o está inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 368 | ` ), ` | Delimita la estructura de la instrucción de la línea 363. |
| 369 | ` ) ` | Delimita la estructura de la instrucción de la línea 363. |
| 371 | ` _guardar_entrada(alimento, cantidad, fecha, observacion, usuario) ` | Invoca ` _guardar_entrada ` con los argumentos indicados. |
| 373 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 374 | ` return _resultado_error(error) ` | Devuelve ` _resultado_error(error) ` al llamador. |
| 376 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 377 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 378 | ` mensaje="Entrada registrada en bodega.", ` | Asigna o pasa ` "Entrada registrada en bodega." ` al nombre ` mensaje `. |
| 379 | ` ) ` | Delimita la estructura de la instrucción de la línea 376. |
| 381 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 382 | ` # REGISTRAR CONSUMO DE ALIMENTO ` | Comentario que describe ` REGISTRAR CONSUMO DE ALIMENTO `. |
| 383 | ` # -------------------------------------------------------- ` | Comentario o separador visual del código. |
| 385 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_consumo_alimento_v2 `. |
| 386 | ` def registrar_consumo_alimento_v2( ` | Define la función ` registrar_consumo_alimento_v2 ` con los parámetros ` self, info, lote_id, alimento_id, cantidad_kg, fecha, observacion `. |
| 387 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 386. |
| 388 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 389 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 390 | ` alimento_id: strawberry.ID, ` | Especifica el valor o tipo de ` alimento_id ` mediante ` strawberry.ID `. |
| 391 | ` cantidad_kg: str, ` | Especifica el valor o tipo de ` cantidad_kg ` mediante ` str `. |
| 392 | ` fecha: date, ` | Especifica el valor o tipo de ` fecha ` mediante ` date `. |
| 393 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 394 | ` ) -> ResultadoAlimentacionV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 386. |
| 396 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 398 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 399 | ` cantidad = _cantidad(cantidad_kg) ` | Asigna ` _cantidad(cantidad_kg) ` a ` cantidad `. |
| 400 | ` _validar_fecha(fecha) ` | Invoca ` _validar_fecha ` con los argumentos indicados. |
| 401 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 403 | ` # Bloqueamos el alimento mientras se registra ` | Comentario que describe ` Bloqueamos el alimento mientras se registra `. |
| 404 | ` # el consumo para evitar operaciones simultáneas ` | Comentario que describe ` el consumo para evitar operaciones simultáneas `. |
| 405 | ` # que utilicen el mismo stock. ` | Comentario que describe ` que utilicen el mismo stock. `. |
| 407 | ` alimento = ( ` | Asigna el resultado de ` Alimento.objects.select_for_update().filter(pk=_pk(alimento_id), activo=True).first ` a ` alimento `. |
| 408 | ` Alimento.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 407. |
| 409 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 410 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 411 | ` pk=_pk(alimento_id), ` | Asigna o pasa ` _pk(alimento_id) ` al nombre ` pk `. |
| 412 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 413 | ` ) ` | Delimita la estructura de la instrucción de la línea 407. |
| 414 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 415 | ` ) ` | Delimita la estructura de la instrucción de la línea 407. |
| 417 | ` if alimento is None: ` | Ejecuta esta rama si se cumple ` alimento is None `. |
| 418 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 419 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 420 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 421 | ` "El alimento no existe " ` | Aporta un valor o parte de la instrucción iniciada en la línea 418. |
| 422 | ` "o está inactivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 418. |
| 423 | ` ), ` | Delimita la estructura de la instrucción de la línea 418. |
| 424 | ` ) ` | Delimita la estructura de la instrucción de la línea 418. |
| 426 | ` lote = ( ` | Asigna el resultado de ` Lote.objects.select_for_update().filter(pk=_pk(lote_id)).first ` a ` lote `. |
| 427 | ` Lote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 426. |
| 428 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 429 | ` .filter(pk=_pk(lote_id)) ` | Filtra los resultados con los criterios indicados. |
| 430 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 431 | ` ) ` | Delimita la estructura de la instrucción de la línea 426. |
| 433 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 434 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 435 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 436 | ` mensaje="El lote no existe.", ` | Asigna o pasa ` "El lote no existe." ` al nombre ` mensaje `. |
| 437 | ` ) ` | Delimita la estructura de la instrucción de la línea 434. |
| 439 | ` lote.validar_disponible() ` | Invoca ` lote.validar_disponible ` con los argumentos indicados. |
| 440 | ` stock_disponible = _stock(alimento.pk) ` | Asigna ` _stock(alimento.pk) ` a ` stock_disponible `. |
| 442 | ` if cantidad > stock_disponible: ` | Ejecuta esta rama si se cumple ` cantidad > stock_disponible `. |
| 443 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 444 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 445 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 446 | ` "La cantidad supera " ` | Aporta un valor o parte de la instrucción iniciada en la línea 443. |
| 447 | ` "el stock disponible." ` | Aporta un valor o parte de la instrucción iniciada en la línea 443. |
| 448 | ` ), ` | Delimita la estructura de la instrucción de la línea 443. |
| 449 | ` ) ` | Delimita la estructura de la instrucción de la línea 443. |
| 451 | ` registro = ConsumoAlimento( ` | Asigna el resultado de ` ConsumoAlimento ` a ` registro `. |
| 452 | ` alimento=alimento, ` | Asigna o pasa ` alimento ` al nombre ` alimento `. |
| 453 | ` lote=lote, ` | Asigna o pasa ` lote ` al nombre ` lote `. |
| 454 | ` cantidad_kg=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad_kg `. |
| 455 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 456 | ` observacion=observacion.strip(), ` | Asigna o pasa ` observacion.strip() ` al nombre ` observacion `. |
| 457 | ` registrado_por=usuario, ` | Asigna o pasa ` usuario ` al nombre ` registrado_por `. |
| 458 | ` ) ` | Delimita la estructura de la instrucción de la línea 451. |
| 460 | ` registro.full_clean() ` | Ejecuta la validación del modelo. |
| 461 | ` registro.save() ` | Guarda los cambios de la instancia. |
| 463 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 464 | ` return _resultado_error(error) ` | Devuelve ` _resultado_error(error) ` al llamador. |
| 466 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 467 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 468 | ` mensaje="Consumo registrado correctamente.", ` | Asigna o pasa ` "Consumo registrado correctamente." ` al nombre ` mensaje `. |
| 469 | ` ) ` | Delimita la estructura de la instrucción de la línea 466. |
| 471 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` eliminar_entrada_alimento_v2 `. |
| 472 | ` def eliminar_entrada_alimento_v2( ` | Define la función ` eliminar_entrada_alimento_v2 ` con los parámetros ` self, info, entrada_id `. |
| 473 | ` self, info: Info, entrada_id: strawberry.ID, ` | Aporta un valor o parte de la instrucción iniciada en la línea 472. |
| 474 | ` ) -> ResultadoAlimentacionV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 472. |
| 475 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 476 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 477 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 478 | ` entrada = _bloquear_movimiento( ` | Asigna el resultado de ` _bloquear_movimiento ` a ` entrada `. |
| 479 | ` EntradaAlimento.objects.filter(pk=_pk(entrada_id)), ` | Filtra los resultados con los criterios indicados. |
| 480 | ` "La entrada ya no existe.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 478. |
| 481 | ` ) ` | Delimita la estructura de la instrucción de la línea 478. |
| 482 | ` disponible = _stock(entrada.alimento_id) ` | Asigna ` _stock(entrada.alimento_id) ` a ` disponible `. |
| 483 | ` if entrada.cantidad_kg > disponible: ` | Ejecuta esta rama si se cumple ` entrada.cantidad_kg > disponible `. |
| 484 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 485 | ` f"Esta entrada tiene {entrada.cantidad_kg:.2f} kg y quedan " ` | Aporta un valor o parte de la instrucción iniciada en la línea 484. |
| 486 | ` f"{disponible:.2f} kg en bodega. Eliminarla dejaría el stock " ` | Aporta un valor o parte de la instrucción iniciada en la línea 484. |
| 487 | ` "en negativo.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 484. |
| 488 | ` ) ` | Delimita la estructura de la instrucción de la línea 484. |
| 489 | ` entrada.delete() ` | Elimina el registro o elemento indicado. |
| 490 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 491 | ` return _resultado_error(error) ` | Devuelve ` _resultado_error(error) ` al llamador. |
| 492 | ` return ResultadoAlimentacionV2(exito=True, mensaje="Entrada eliminada.") ` | Devuelve ` ResultadoAlimentacionV2(exito=True, mensaje='Entrada eliminada.') ` al llamador. |
| 494 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` eliminar_consumo_alimento_v2 `. |
| 495 | ` def eliminar_consumo_alimento_v2( ` | Define la función ` eliminar_consumo_alimento_v2 ` con los parámetros ` self, info, lote_id, consumo_id `. |
| 496 | ` self, info: Info, lote_id: strawberry.ID, consumo_id: strawberry.ID, ` | Aporta un valor o parte de la instrucción iniciada en la línea 495. |
| 497 | ` ) -> ResultadoAlimentacionV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 495. |
| 498 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 499 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 500 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 501 | ` consumo = _bloquear_movimiento( ` | Asigna el resultado de ` _bloquear_movimiento ` a ` consumo `. |
| 502 | ` ConsumoAlimento.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 503 | ` pk=_pk(consumo_id), lote_id=_pk(lote_id), ` | Asigna o pasa ` _pk(consumo_id), lote_id=_pk(lote_id) ` al nombre ` pk `. |
| 504 | ` ), ` | Delimita la estructura de la instrucción de la línea 501. |
| 505 | ` "El consumo ya no existe en este lote.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 501. |
| 506 | ` ) ` | Delimita la estructura de la instrucción de la línea 501. |
| 507 | ` lote = Lote.objects.select_for_update().get(pk=consumo.lote_id) ` | Asigna ` Lote.objects.select_for_update().get(pk=consumo.lote_id) ` a ` lote `. |
| 508 | ` lote.validar_disponible() ` | Invoca ` lote.validar_disponible ` con los argumentos indicados. |
| 509 | ` consumo.delete() ` | Elimina el registro o elemento indicado. |
| 510 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 511 | ` return _resultado_error(error) ` | Devuelve ` _resultado_error(error) ` al llamador. |
| 512 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 513 | ` exito=True, mensaje="Consumo eliminado. Los kilos volvieron a bodega.", ` | Asigna o pasa ` True, mensaje="Consumo eliminado. Los kilos volvieron a bodega." ` al nombre ` exito `. |
| 514 | ` ) ` | Delimita la estructura de la instrucción de la línea 512. |
| 516 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` eliminar_alimento_v2 `. |
| 517 | ` def eliminar_alimento_v2( ` | Define la función ` eliminar_alimento_v2 ` con los parámetros ` self, info, alimento_id `. |
| 518 | ` self, info: Info, alimento_id: strawberry.ID, ` | Aporta un valor o parte de la instrucción iniciada en la línea 517. |
| 519 | ` ) -> ResultadoAlimentacionV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 517. |
| 520 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 521 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 522 | ` with transaction.atomic(): ` | Ejecuta el bloque bajo el contexto de ` transaction.atomic() `. |
| 523 | ` alimento = Alimento.objects.select_for_update().filter(pk=_pk(alimento_id)).first() ` | Asigna ` Alimento.objects.select_for_update().filter(pk=_pk(alimento_id)).first() ` a ` alimento `. |
| 524 | ` if alimento is None: ` | Ejecuta esta rama si se cumple ` alimento is None `. |
| 525 | ` raise ValidationError("El alimento ya no existe.") ` | Lanza la excepción ` ValidationError('El alimento ya no existe.') `. |
| 526 | ` alimento.delete() ` | Elimina el registro o elemento indicado. |
| 527 | ` except ProtectedError: ` | Atiende ` ProtectedError `. |
| 528 | ` return ResultadoAlimentacionV2( ` | Devuelve el resultado de ` ResultadoAlimentacionV2 ` al llamador. |
| 529 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 530 | ` mensaje="El alimento tiene entradas o consumos registrados y no se puede eliminar.", ` | Asigna o pasa ` "El alimento tiene entradas o consumos registrados y no se puede eliminar." ` al nombre ` mensaje `. |
| 531 | ` ) ` | Delimita la estructura de la instrucción de la línea 528. |
| 532 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 533 | ` return _resultado_error(error) ` | Devuelve ` _resultado_error(error) ` al llamador. |
| 534 | ` return ResultadoAlimentacionV2(exito=True, mensaje="Alimento eliminado.") ` | Devuelve ` ResultadoAlimentacionV2(exito=True, mensaje='Alimento eliminado.') ` al llamador. |
