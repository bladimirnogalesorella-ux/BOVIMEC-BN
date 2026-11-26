# backend/finanzas/services/gastos_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../backend/finanzas/services/gastos_services.py)

309 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from dataclasses import dataclass ` | Importa ` dataclass ` desde ` dataclasses `. |
| 3 | ` from datetime import date, datetime ` | Importa ` date, datetime ` desde ` datetime `. |
| 4 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 6 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 7 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 8 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 10 | ` from ganado.models import Ganado, Lote ` | Importa ` Ganado, Lote ` desde ` ganado.models `. |
| 12 | ` from finanzas.modelos_gastos import ( ` | Importa ` CategoriaGasto, GastoOperativo, DistribucionGasto ` desde ` finanzas.modelos_gastos `. |
| 13 | ` CategoriaGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 14 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 15 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 12. |
| 18 | ` from finanzas.services.calculos import convertir_importe ` | Importa ` convertir_importe ` desde ` finanzas.services.calculos `. |
| 21 | ` # ========================================== ` | Comentario o separador visual del código. |
| 22 | ` # DATOS DE ENTRADA ` | Comentario que describe ` DATOS DE ENTRADA `. |
| 23 | ` # ========================================== ` | Comentario o separador visual del código. |
| 25 | ` @dataclass(frozen=True) ` | Aplica ` dataclass(frozen=True) ` como decorador a ` DistribucionGastoEntrada `. |
| 26 | ` class DistribucionGastoEntrada: ` | Define la clase ` DistribucionGastoEntrada `. |
| 27 | ` monto_asignado: Decimal \| str \| int ` | Declara el tipo ` Decimal \| str \| int ` para ` monto_asignado `. |
| 28 | ` ganado_id: int \| None = None ` | Asigna ` None ` a ` ganado_id `. |
| 29 | ` lote_id: int \| None = None ` | Asigna ` None ` a ` lote_id `. |
| 32 | ` # ========================================== ` | Comentario o separador visual del código. |
| 33 | ` # VALIDACIONES GENERALES ` | Comentario que describe ` VALIDACIONES GENERALES `. |
| 34 | ` # ========================================== ` | Comentario o separador visual del código. |
| 36 | ` def validar_id(valor, nombre="Identificador"): ` | Define la función ` validar_id ` con los parámetros ` valor, nombre `. |
| 37 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(valor, bool) or not isinstance(valor, int) or valor <= 0 `. |
| 38 | ` isinstance(valor, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 39 | ` or not isinstance(valor, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 40 | ` or valor <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 41 | ` ): ` | Delimita la estructura de la instrucción de la línea 37. |
| 42 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 43 | ` f"{nombre} debe ser un entero positivo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 44 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 46 | ` return valor ` | Devuelve ` valor ` al llamador. |
| 49 | ` def validar_monto_positivo(valor): ` | Define la función ` validar_monto_positivo ` con los parámetros ` valor `. |
| 50 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 51 | ` monto = convertir_importe(valor) ` | Asigna ` convertir_importe(valor) ` a ` monto `. |
| 52 | ` except (ValueError, ArithmeticError, InvalidOperation): ` | Atiende ` (ValueError, ArithmeticError, InvalidOperation) `. |
| 53 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 54 | ` "El monto ingresado no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 55 | ` ) from None ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 57 | ` if monto <= 0: ` | Ejecuta esta rama si se cumple ` monto <= 0 `. |
| 58 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 59 | ` "El monto debe ser mayor a cero." ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 62 | ` return monto ` | Devuelve ` monto ` al llamador. |
| 65 | ` def validar_distribuciones(distribuciones): ` | Define la función ` validar_distribuciones ` con los parámetros ` distribuciones `. |
| 66 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 67 | ` Valida importes, destinos y duplicados. ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 69 | ` Retorna: ` | Especifica el valor o tipo de ` Retorna ` con el contenido que sigue. |
| 70 | ` lista de tuplas (tipo, id, monto) ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 71 | ` total distribuido ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 72 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 74 | ` if not isinstance(distribuciones, (list, tuple)): ` | Ejecuta esta rama si se cumple ` not isinstance(distribuciones, (list, tuple)) `. |
| 75 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 76 | ` "Las distribuciones deben ser una lista." ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 79 | ` validadas = [] ` | Asigna ` [] ` a ` validadas `. |
| 80 | ` destinos_utilizados = set() ` | Asigna ` set() ` a ` destinos_utilizados `. |
| 81 | ` total = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` total `. |
| 83 | ` for distribucion in distribuciones: ` | Recorre ` distribuciones ` y asigna cada elemento a ` distribucion `. |
| 84 | ` if not isinstance( ` | Ejecuta esta rama si se cumple ` not isinstance(distribucion, DistribucionGastoEntrada) `. |
| 85 | ` distribucion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` DistribucionGastoEntrada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 87 | ` ): ` | Delimita la estructura de la instrucción de la línea 84. |
| 88 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 89 | ` "El formato de distribución no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 88. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 88. |
| 92 | ` tiene_ganado = distribucion.ganado_id is not None ` | Asigna ` distribucion.ganado_id is not None ` a ` tiene_ganado `. |
| 93 | ` tiene_lote = distribucion.lote_id is not None ` | Asigna ` distribucion.lote_id is not None ` a ` tiene_lote `. |
| 95 | ` if tiene_ganado == tiene_lote: ` | Ejecuta esta rama si se cumple ` tiene_ganado == tiene_lote `. |
| 96 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 97 | ` "Cada distribución debe indicar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 98 | ` "un animal o un lote, pero no ambos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 101 | ` if tiene_ganado: ` | Ejecuta esta rama si se cumple ` tiene_ganado `. |
| 102 | ` tipo = "ganado" ` | Asigna ` 'ganado' ` a ` tipo `. |
| 103 | ` destino_id = validar_id( ` | Asigna el resultado de ` validar_id ` a ` destino_id `. |
| 104 | ` distribucion.ganado_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 105 | ` "ID del animal", ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 107 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 108 | ` tipo = "lote" ` | Asigna ` 'lote' ` a ` tipo `. |
| 109 | ` destino_id = validar_id( ` | Asigna el resultado de ` validar_id ` a ` destino_id `. |
| 110 | ` distribucion.lote_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 111 | ` "ID del lote", ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 112 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 114 | ` destino = (tipo, destino_id) ` | Asigna ` (tipo, destino_id) ` a ` destino `. |
| 116 | ` if destino in destinos_utilizados: ` | Ejecuta esta rama si se cumple ` destino in destinos_utilizados `. |
| 117 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 118 | ` f"El destino {tipo} #{destino_id} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 119 | ` "está repetido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 122 | ` monto = validar_monto_positivo( ` | Asigna el resultado de ` validar_monto_positivo ` a ` monto `. |
| 123 | ` distribucion.monto_asignado ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 126 | ` destinos_utilizados.add(destino) ` | Invoca ` destinos_utilizados.add ` con los argumentos indicados. |
| 127 | ` validadas.append((tipo, destino_id, monto)) ` | Añade el elemento indicado al final de la colección. |
| 128 | ` total += monto ` | Actualiza ` total ` usando su valor anterior y ` monto `. |
| 130 | ` return validadas, total ` | Devuelve ` (validadas, total) ` al llamador. |
| 133 | ` # ========================================== ` | Comentario o separador visual del código. |
| 134 | ` # COMPROBAR DESTINOS EXISTENTES ` | Comentario que describe ` COMPROBAR DESTINOS EXISTENTES `. |
| 135 | ` # ========================================== ` | Comentario o separador visual del código. |
| 137 | ` def comprobar_destinos_existentes(validadas): ` | Define la función ` comprobar_destinos_existentes ` con los parámetros ` validadas `. |
| 138 | ` ids_ganado = { ` | Asigna ` {identificador for tipo, identificador, _ in validadas if tipo == 'ganado'} ` a ` ids_ganado `. |
| 139 | ` identificador ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 140 | ` for tipo, identificador, _ in validadas ` | Recorre los elementos según ` tipo, identificador, _ in validadas `. |
| 141 | ` if tipo == "ganado" ` | Decide si ejecuta la rama según ` tipo == "ganado" `. |
| 142 | ` } ` | Delimita la estructura de la instrucción de la línea 138. |
| 144 | ` ids_lotes = { ` | Asigna ` {identificador for tipo, identificador, _ in validadas if tipo == 'lote'} ` a ` ids_lotes `. |
| 145 | ` identificador ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` for tipo, identificador, _ in validadas ` | Recorre los elementos según ` tipo, identificador, _ in validadas `. |
| 147 | ` if tipo == "lote" ` | Decide si ejecuta la rama según ` tipo == "lote" `. |
| 148 | ` } ` | Delimita la estructura de la instrucción de la línea 144. |
| 150 | ` ganado_existente = set( ` | Asigna el resultado de ` set ` a ` ganado_existente `. |
| 151 | ` Ganado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 152 | ` pk__in=ids_ganado ` | Asigna o pasa ` ids_ganado ` al nombre ` pk__in `. |
| 153 | ` ).values_list("pk", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 154 | ` ) ` | Delimita la estructura de la instrucción de la línea 150. |
| 156 | ` lotes_existentes = Lote.objects.in_bulk(ids_lotes) ` | Asigna ` Lote.objects.in_bulk(ids_lotes) ` a ` lotes_existentes `. |
| 157 | ` for lote in lotes_existentes.values(): ` | Recorre ` lotes_existentes.values() ` y asigna cada elemento a ` lote `. |
| 158 | ` lote.validar_disponible() ` | Invoca ` lote.validar_disponible ` con los argumentos indicados. |
| 160 | ` faltantes_ganado = ids_ganado - ganado_existente ` | Asigna ` ids_ganado - ganado_existente ` a ` faltantes_ganado `. |
| 161 | ` faltantes_lotes = ids_lotes - lotes_existentes.keys() ` | Asigna ` ids_lotes - lotes_existentes.keys() ` a ` faltantes_lotes `. |
| 163 | ` if faltantes_ganado: ` | Ejecuta esta rama si se cumple ` faltantes_ganado `. |
| 164 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 165 | ` "No existen los animales: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 164. |
| 166 | ` + ", ".join( ` | Invoca ` .join ` con los argumentos indicados. |
| 167 | ` str(id_) for id_ in sorted(faltantes_ganado) ` | Invoca ` str ` con los argumentos indicados. |
| 168 | ` ) ` | Delimita la estructura de la instrucción de la línea 164. |
| 169 | ` ) ` | Delimita la estructura de la instrucción de la línea 164. |
| 171 | ` if faltantes_lotes: ` | Ejecuta esta rama si se cumple ` faltantes_lotes `. |
| 172 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 173 | ` "No existen los lotes: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 172. |
| 174 | ` + ", ".join( ` | Invoca ` .join ` con los argumentos indicados. |
| 175 | ` str(id_) for id_ in sorted(faltantes_lotes) ` | Invoca ` str ` con los argumentos indicados. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 172. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 172. |
| 180 | ` # ========================================== ` | Comentario o separador visual del código. |
| 181 | ` # GUARDAR DISTRIBUCIONES ` | Comentario que describe ` GUARDAR DISTRIBUCIONES `. |
| 182 | ` # ========================================== ` | Comentario o separador visual del código. |
| 184 | ` def guardar_distribuciones(gasto, validadas): ` | Define la función ` guardar_distribuciones ` con los parámetros ` gasto, validadas `. |
| 185 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 186 | ` Función interna. ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 188 | ` Se llama dentro de una transacción atómica. ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 189 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 185. |
| 191 | ` for tipo, identificador, monto in validadas: ` | Recorre ` validadas ` y asigna cada elemento a ` (tipo, identificador, monto) `. |
| 192 | ` distribucion = DistribucionGasto( ` | Asigna el resultado de ` DistribucionGasto ` a ` distribucion `. |
| 193 | ` gasto=gasto, ` | Asigna o pasa ` gasto ` al nombre ` gasto `. |
| 194 | ` monto_asignado=monto, ` | Asigna o pasa ` monto ` al nombre ` monto_asignado `. |
| 195 | ` ganado_id=( ` | Asigna o pasa ` ( ` al nombre ` ganado_id `. |
| 196 | ` identificador ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 197 | ` if tipo == "ganado" ` | Decide si ejecuta la rama según ` tipo == "ganado" `. |
| 198 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 199 | ` ), ` | Delimita la estructura de la instrucción de la línea 192. |
| 200 | ` lote_id=( ` | Asigna o pasa ` ( ` al nombre ` lote_id `. |
| 201 | ` identificador ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 202 | ` if tipo == "lote" ` | Decide si ejecuta la rama según ` tipo == "lote" `. |
| 203 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 204 | ` ), ` | Delimita la estructura de la instrucción de la línea 192. |
| 205 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 207 | ` distribucion.full_clean() ` | Ejecuta la validación del modelo. |
| 208 | ` distribucion.save() ` | Guarda los cambios de la instancia. |
| 211 | ` # ========================================== ` | Comentario o separador visual del código. |
| 212 | ` # REGISTRAR GASTO OPERATIVO ` | Comentario que describe ` REGISTRAR GASTO OPERATIVO `. |
| 213 | ` # ========================================== ` | Comentario o separador visual del código. |
| 215 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_gasto_operativo `. |
| 216 | ` def registrar_gasto_operativo( ` | Define la función ` registrar_gasto_operativo ` con los parámetros ` categoria_id, fecha_gasto, concepto, monto, descripcion, distribuciones `. |
| 217 | ` *, ` | Aporta un valor o parte de la instrucción iniciada en la línea 216. |
| 218 | ` categoria_id: int, ` | Especifica el valor o tipo de ` categoria_id ` mediante ` int `. |
| 219 | ` fecha_gasto: date, ` | Especifica el valor o tipo de ` fecha_gasto ` mediante ` date `. |
| 220 | ` concepto: str, ` | Especifica el valor o tipo de ` concepto ` mediante ` str `. |
| 221 | ` monto: Decimal \| str \| int, ` | Especifica el valor o tipo de ` monto ` mediante ` Decimal \| str \| int `. |
| 222 | ` descripcion: str = "", ` | Especifica el valor o tipo de ` descripcion ` mediante ` str = "" `. |
| 223 | ` distribuciones=None, ` | Asigna o pasa ` None ` al nombre ` distribuciones `. |
| 224 | ` ) -> GastoOperativo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 216. |
| 226 | ` validar_id(categoria_id, "ID de categoría") ` | Invoca ` validar_id ` con los argumentos indicados. |
| 228 | ` if ( ` | Ejecuta esta rama si se cumple ` not isinstance(fecha_gasto, date) or isinstance(fecha_gasto, datetime) `. |
| 229 | ` not isinstance(fecha_gasto, date) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 230 | ` or isinstance(fecha_gasto, datetime) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 231 | ` ): ` | Delimita la estructura de la instrucción de la línea 228. |
| 232 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 233 | ` "La fecha del gasto no es válida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 232. |
| 234 | ` ) ` | Delimita la estructura de la instrucción de la línea 232. |
| 236 | ` if not isinstance(concepto, str): ` | Ejecuta esta rama si se cumple ` not isinstance(concepto, str) `. |
| 237 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 238 | ` "El concepto debe ser texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 239 | ` ) ` | Delimita la estructura de la instrucción de la línea 237. |
| 241 | ` concepto = concepto.strip() ` | Asigna ` concepto.strip() ` a ` concepto `. |
| 243 | ` if not concepto: ` | Ejecuta esta rama si se cumple ` not concepto `. |
| 244 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 245 | ` "El concepto es obligatorio." ` | Aporta un valor o parte de la instrucción iniciada en la línea 244. |
| 246 | ` ) ` | Delimita la estructura de la instrucción de la línea 244. |
| 248 | ` if not isinstance(descripcion, str): ` | Ejecuta esta rama si se cumple ` not isinstance(descripcion, str) `. |
| 249 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 250 | ` "La descripción debe ser texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 249. |
| 251 | ` ) ` | Delimita la estructura de la instrucción de la línea 249. |
| 253 | ` monto_validado = validar_monto_positivo(monto) ` | Asigna ` validar_monto_positivo(monto) ` a ` monto_validado `. |
| 255 | ` categoria = CategoriaGasto.objects.filter( ` | Asigna el resultado de ` CategoriaGasto.objects.filter(pk=categoria_id, activo=True).first ` a ` categoria `. |
| 256 | ` pk=categoria_id, ` | Asigna o pasa ` categoria_id ` al nombre ` pk `. |
| 257 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 258 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 260 | ` if categoria is None: ` | Ejecuta esta rama si se cumple ` categoria is None `. |
| 261 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 262 | ` "La categoría no existe o está inactiva." ` | Aporta un valor o parte de la instrucción iniciada en la línea 261. |
| 263 | ` ) ` | Delimita la estructura de la instrucción de la línea 261. |
| 265 | ` if distribuciones is None: ` | Ejecuta esta rama si se cumple ` distribuciones is None `. |
| 266 | ` distribuciones = [] ` | Asigna ` [] ` a ` distribuciones `. |
| 268 | ` validadas, total_distribuido = ( ` | Asigna ` validar_distribuciones(distribuciones) ` a ` (validadas, total_distribuido) `. |
| 269 | ` validar_distribuciones(distribuciones) ` | Invoca ` validar_distribuciones ` con los argumentos indicados. |
| 270 | ` ) ` | Delimita la estructura de la instrucción de la línea 268. |
| 272 | ` if total_distribuido > monto_validado: ` | Ejecuta esta rama si se cumple ` total_distribuido > monto_validado `. |
| 273 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 274 | ` "El total distribuido no puede " ` | Aporta un valor o parte de la instrucción iniciada en la línea 273. |
| 275 | ` "superar el monto del gasto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 273. |
| 276 | ` ) ` | Delimita la estructura de la instrucción de la línea 273. |
| 278 | ` comprobar_destinos_existentes(validadas) ` | Invoca ` comprobar_destinos_existentes ` con los argumentos indicados. |
| 280 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 281 | ` # CREAR GASTO ` | Comentario que describe ` CREAR GASTO `. |
| 282 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 284 | ` gasto = GastoOperativo( ` | Asigna el resultado de ` GastoOperativo ` a ` gasto `. |
| 285 | ` categoria=categoria, ` | Asigna o pasa ` categoria ` al nombre ` categoria `. |
| 286 | ` fecha_gasto=fecha_gasto, ` | Asigna o pasa ` fecha_gasto ` al nombre ` fecha_gasto `. |
| 287 | ` concepto=concepto, ` | Asigna o pasa ` concepto ` al nombre ` concepto `. |
| 288 | ` descripcion=descripcion.strip(), ` | Asigna o pasa ` descripcion.strip() ` al nombre ` descripcion `. |
| 289 | ` monto=monto_validado, ` | Asigna o pasa ` monto_validado ` al nombre ` monto `. |
| 290 | ` ) ` | Delimita la estructura de la instrucción de la línea 284. |
| 292 | ` gasto.full_clean() ` | Ejecuta la validación del modelo. |
| 293 | ` gasto.save() ` | Guarda los cambios de la instancia. |
| 295 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 296 | ` # CREAR DISTRIBUCIONES ` | Comentario que describe ` CREAR DISTRIBUCIONES `. |
| 297 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 299 | ` guardar_distribuciones(gasto, validadas) ` | Invoca ` guardar_distribuciones ` con los argumentos indicados. |
| 301 | ` return gasto ` | Devuelve ` gasto ` al llamador. |
| 304 | ` # ========================================== ` | Comentario o separador visual del código. |
| 305 | ` # REEMPLAZAR DISTRIBUCIONES ` | Comentario que describe ` REEMPLAZAR DISTRIBUCIONES `. |
| 306 | ` # ========================================== ` | Comentario o separador visual del código. |
| 308 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` reemplazar_distribuciones_gasto `. |
| 309 | ` def reemplazar_distribuciones_gasto( ` | Define la función ` reemplazar_distribuciones_gasto ` con los parámetros ` gasto_id, distribuciones `. |
| 310 | ` *, ` | Aporta un valor o parte de la instrucción iniciada en la línea 309. |
| 311 | ` gasto_id: int, ` | Especifica el valor o tipo de ` gasto_id ` mediante ` int `. |
| 312 | ` distribuciones: list[DistribucionGastoEntrada], ` | Especifica el valor o tipo de ` distribuciones ` mediante ` list[DistribucionGastoEntrada] `. |
| 313 | ` ) -> GastoOperativo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 309. |
| 315 | ` validar_id(gasto_id, "ID del gasto") ` | Invoca ` validar_id ` con los argumentos indicados. |
| 317 | ` # Bloquea el gasto hasta terminar. ` | Comentario que describe ` Bloquea el gasto hasta terminar. `. |
| 318 | ` # Evita dos actualizaciones simultáneas ` | Comentario que describe ` Evita dos actualizaciones simultáneas `. |
| 319 | ` # a través de este servicio. ` | Comentario que describe ` a través de este servicio. `. |
| 321 | ` gasto = ( ` | Asigna el resultado de ` GastoOperativo.objects.select_for_update().filter(pk=gasto_id).first ` a ` gasto `. |
| 322 | ` GastoOperativo.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 321. |
| 323 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 324 | ` .filter(pk=gasto_id) ` | Filtra los resultados con los criterios indicados. |
| 325 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 326 | ` ) ` | Delimita la estructura de la instrucción de la línea 321. |
| 328 | ` if gasto is None: ` | Ejecuta esta rama si se cumple ` gasto is None `. |
| 329 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 330 | ` "El gasto indicado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 329. |
| 331 | ` ) ` | Delimita la estructura de la instrucción de la línea 329. |
| 333 | ` # Proteger compras colectivas conciliadas. ` | Comentario que describe ` Proteger compras colectivas conciliadas. `. |
| 334 | ` from finanzas.models import CompraCabezasLote ` | Importa ` CompraCabezasLote ` desde ` finanzas.models `. |
| 336 | ` if CompraCabezasLote.objects.filter( ` | Ejecuta esta rama si se cumple el resultado de ` CompraCabezasLote.objects.filter(gasto_origen_id=gasto_id).exists `. |
| 337 | ` gasto_origen_id=gasto_id ` | Asigna o pasa ` gasto_id ` al nombre ` gasto_origen_id `. |
| 338 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 339 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 340 | ` "Este gasto respalda una compra colectiva. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 339. |
| 341 | ` "No se pueden reemplazar sus distribuciones." ` | Aporta un valor o parte de la instrucción iniciada en la línea 339. |
| 342 | ` ) ` | Delimita la estructura de la instrucción de la línea 339. |
| 344 | ` validadas, total_distribuido = ( ` | Asigna ` validar_distribuciones(distribuciones) ` a ` (validadas, total_distribuido) `. |
| 345 | ` validar_distribuciones(distribuciones) ` | Invoca ` validar_distribuciones ` con los argumentos indicados. |
| 346 | ` ) ` | Delimita la estructura de la instrucción de la línea 344. |
| 348 | ` if total_distribuido > gasto.monto: ` | Ejecuta esta rama si se cumple ` total_distribuido > gasto.monto `. |
| 349 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 350 | ` "Las distribuciones superan " ` | Aporta un valor o parte de la instrucción iniciada en la línea 349. |
| 351 | ` "el monto registrado del gasto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 349. |
| 352 | ` ) ` | Delimita la estructura de la instrucción de la línea 349. |
| 354 | ` comprobar_destinos_existentes(validadas) ` | Invoca ` comprobar_destinos_existentes ` con los argumentos indicados. |
| 356 | ` # Las operaciones siguientes son atómicas: ` | Comentario que describe ` Las operaciones siguientes son atómicas: `. |
| 357 | ` # si falla la nueva distribución, ` | Comentario que describe ` si falla la nueva distribución, `. |
| 358 | ` # se restauran las anteriores. ` | Comentario que describe ` se restauran las anteriores. `. |
| 360 | ` DistribucionGasto.objects.filter( ` | Elimina el registro o elemento indicado. |
| 361 | ` gasto_id=gasto_id ` | Asigna o pasa ` gasto_id ` al nombre ` gasto_id `. |
| 362 | ` ).delete() ` | Elimina el registro o elemento indicado. |
| 364 | ` guardar_distribuciones(gasto, validadas) ` | Invoca ` guardar_distribuciones ` con los argumentos indicados. |
| 366 | ` return gasto ` | Devuelve ` gasto ` al llamador. |
| 369 | ` # ========================================== ` | Comentario o separador visual del código. |
| 370 | ` # RESUMEN DEL GASTO ` | Comentario que describe ` RESUMEN DEL GASTO `. |
| 371 | ` # ========================================== ` | Comentario o separador visual del código. |
| 373 | ` def obtener_resumen_gasto(gasto_id: int): ` | Define la función ` obtener_resumen_gasto ` con los parámetros ` gasto_id `. |
| 374 | ` validar_id(gasto_id, "ID del gasto") ` | Invoca ` validar_id ` con los argumentos indicados. |
| 376 | ` gasto = GastoOperativo.objects.filter( ` | Asigna el resultado de ` GastoOperativo.objects.filter(pk=gasto_id).first ` a ` gasto `. |
| 377 | ` pk=gasto_id ` | Asigna o pasa ` gasto_id ` al nombre ` pk `. |
| 378 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 380 | ` if gasto is None: ` | Ejecuta esta rama si se cumple ` gasto is None `. |
| 381 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 382 | ` "El gasto indicado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 383 | ` ) ` | Delimita la estructura de la instrucción de la línea 381. |
| 385 | ` resultado = ( ` | Asigna el resultado de ` DistribucionGasto.objects.filter(gasto_id=gasto_id).aggregate ` a ` resultado `. |
| 386 | ` DistribucionGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 385. |
| 387 | ` .filter(gasto_id=gasto_id) ` | Filtra los resultados con los criterios indicados. |
| 388 | ` .aggregate( ` | Calcula un resumen agregado de los registros. |
| 389 | ` total=Sum("monto_asignado") ` | Asigna o pasa ` Sum("monto_asignado") ` al nombre ` total `. |
| 390 | ` ) ` | Delimita la estructura de la instrucción de la línea 385. |
| 391 | ` ) ` | Delimita la estructura de la instrucción de la línea 385. |
| 393 | ` asignado = resultado["total"] or Decimal("0.00") ` | Asigna ` resultado['total'] or Decimal('0.00') ` a ` asignado `. |
| 395 | ` return { ` | Devuelve ` {'gasto_id': gasto.id, 'monto_total': gasto.monto, 'monto_asignado': asignado, 'monto_sin_asignar': gasto.monto - asignado} ` al llamador. |
| 396 | ` "gasto_id": gasto.id, ` | Especifica el valor o tipo de ` gasto_id ` mediante ` gasto.id `. |
| 397 | ` "monto_total": gasto.monto, ` | Especifica el valor o tipo de ` monto_total ` mediante ` gasto.monto `. |
| 398 | ` "monto_asignado": asignado, ` | Especifica el valor o tipo de ` monto_asignado ` mediante ` asignado `. |
| 399 | ` "monto_sin_asignar": gasto.monto - asignado, ` | Especifica el valor o tipo de ` monto_sin_asignar ` mediante ` gasto.monto - asignado `. |
| 400 | ` } ` | Delimita la estructura de la instrucción de la línea 395. |
