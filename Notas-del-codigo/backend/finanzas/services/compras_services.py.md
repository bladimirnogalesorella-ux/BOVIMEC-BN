# backend/finanzas/services/compras_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../backend/finanzas/services/compras_services.py)

190 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from dataclasses import dataclass ` | Importa ` dataclass ` desde ` dataclasses `. |
| 3 | ` from datetime import date, datetime ` | Importa ` date, datetime ` desde ` datetime `. |
| 4 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from typing import Sequence ` | Importa ` Sequence ` desde ` typing `. |
| 7 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 8 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 9 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 11 | ` from ganado.models import Ganado ` | Importa ` Ganado ` desde ` ganado.models `. |
| 13 | ` from finanzas.models import ( ` | Importa ` ProveedorGanado, CompraGanado, DetalleCompraGanado ` desde ` finanzas.models `. |
| 14 | ` ProveedorGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` CompraGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 16 | ` DetalleCompraGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 17 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 19 | ` from finanzas.services.calculos import ( ` | Importa ` importe_no_negativo ` desde ` finanzas.services.calculos `. |
| 20 | ` importe_no_negativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 19. |
| 24 | ` # ========================================== ` | Comentario o separador visual del código. |
| 25 | ` # DATOS DE ENTRADA ` | Comentario que describe ` DATOS DE ENTRADA `. |
| 26 | ` # ========================================== ` | Comentario o separador visual del código. |
| 28 | ` @dataclass(frozen=True) ` | Aplica ` dataclass(frozen=True) ` como decorador a ` DetalleCompraEntrada `. |
| 29 | ` class DetalleCompraEntrada: ` | Define la clase ` DetalleCompraEntrada `. |
| 30 | ` ganado_id: int ` | Declara el tipo ` int ` para ` ganado_id `. |
| 31 | ` precio_compra: Decimal \| str \| int ` | Declara el tipo ` Decimal \| str \| int ` para ` precio_compra `. |
| 34 | ` # ========================================== ` | Comentario o separador visual del código. |
| 35 | ` # VALIDAR DETALLES DE LA COMPRA ` | Comentario que describe ` VALIDAR DETALLES DE LA COMPRA `. |
| 36 | ` # ========================================== ` | Comentario o separador visual del código. |
| 38 | ` def validar_detalles_compra( ` | Define la función ` validar_detalles_compra ` con los parámetros ` detalles `. |
| 39 | ` detalles: Sequence[DetalleCompraEntrada], ` | Especifica el valor o tipo de ` detalles ` mediante ` Sequence[DetalleCompraEntrada] `. |
| 40 | ` ) -> list[tuple[int, Decimal]]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 42 | ` if not detalles: ` | Ejecuta esta rama si se cumple ` not detalles `. |
| 43 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 44 | ` "La compra debe contener al menos un animal." ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 47 | ` ids_utilizados = set() ` | Asigna ` set() ` a ` ids_utilizados `. |
| 48 | ` detalles_validados = [] ` | Asigna ` [] ` a ` detalles_validados `. |
| 50 | ` for detalle in detalles: ` | Recorre ` detalles ` y asigna cada elemento a ` detalle `. |
| 52 | ` if not isinstance(detalle, DetalleCompraEntrada): ` | Ejecuta esta rama si se cumple ` not isinstance(detalle, DetalleCompraEntrada) `. |
| 53 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 54 | ` "El formato del detalle no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 53. |
| 57 | ` ganado_id = detalle.ganado_id ` | Asigna ` detalle.ganado_id ` a ` ganado_id `. |
| 59 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(ganado_id, bool) or not isinstance(ganado_id, int) or ganado_id <= 0 `. |
| 60 | ` isinstance(ganado_id, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 61 | ` or not isinstance(ganado_id, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 62 | ` or ganado_id <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 63 | ` ): ` | Delimita la estructura de la instrucción de la línea 59. |
| 64 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 65 | ` "El identificador del animal no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 66 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 68 | ` if ganado_id in ids_utilizados: ` | Ejecuta esta rama si se cumple ` ganado_id in ids_utilizados `. |
| 69 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 70 | ` f"El animal #{ganado_id} está repetido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 73 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 74 | ` precio = importe_no_negativo( ` | Asigna el resultado de ` importe_no_negativo ` a ` precio `. |
| 75 | ` detalle.precio_compra ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 76 | ` ) ` | Delimita la estructura de la instrucción de la línea 74. |
| 77 | ` except (ValueError, ArithmeticError) as error: ` | Atiende ` (ValueError, ArithmeticError) ` y la guarda como ` error `. |
| 78 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 79 | ` f"Precio inválido del animal " ` | Aporta un valor o parte de la instrucción iniciada en la línea 78. |
| 80 | ` f"#{ganado_id}: {error}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 78. |
| 81 | ` ) from error ` | Aporta un valor o parte de la instrucción iniciada en la línea 78. |
| 83 | ` ids_utilizados.add(ganado_id) ` | Invoca ` ids_utilizados.add ` con los argumentos indicados. |
| 85 | ` detalles_validados.append( ` | Añade el elemento indicado al final de la colección. |
| 86 | ` (ganado_id, precio) ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 89 | ` return detalles_validados ` | Devuelve ` detalles_validados ` al llamador. |
| 92 | ` # ========================================== ` | Comentario o separador visual del código. |
| 93 | ` # REGISTRAR COMPRA COMPLETA ` | Comentario que describe ` REGISTRAR COMPRA COMPLETA `. |
| 94 | ` # ========================================== ` | Comentario o separador visual del código. |
| 96 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_compra_ganado `. |
| 97 | ` def registrar_compra_ganado( ` | Define la función ` registrar_compra_ganado ` con los parámetros ` proveedor_id, fecha_compra, detalles, observaciones `. |
| 98 | ` *, ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 99 | ` proveedor_id: int, ` | Especifica el valor o tipo de ` proveedor_id ` mediante ` int `. |
| 100 | ` fecha_compra: date, ` | Especifica el valor o tipo de ` fecha_compra ` mediante ` date `. |
| 101 | ` detalles: Sequence[DetalleCompraEntrada], ` | Especifica el valor o tipo de ` detalles ` mediante ` Sequence[DetalleCompraEntrada] `. |
| 102 | ` observaciones: str = "", ` | Especifica el valor o tipo de ` observaciones ` mediante ` str = "" `. |
| 103 | ` ) -> CompraGanado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 105 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 106 | ` # VALIDACIONES GENERALES ` | Comentario que describe ` VALIDACIONES GENERALES `. |
| 107 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 109 | ` if ( ` | Ejecuta esta rama si se cumple ` isinstance(proveedor_id, bool) or not isinstance(proveedor_id, int) or proveedor_id <= 0 `. |
| 110 | ` isinstance(proveedor_id, bool) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 111 | ` or not isinstance(proveedor_id, int) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 112 | ` or proveedor_id <= 0 ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 113 | ` ): ` | Delimita la estructura de la instrucción de la línea 109. |
| 114 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 115 | ` "El identificador del proveedor no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 116 | ` ) ` | Delimita la estructura de la instrucción de la línea 114. |
| 118 | ` if ( ` | Ejecuta esta rama si se cumple ` not isinstance(fecha_compra, date) or isinstance(fecha_compra, datetime) `. |
| 119 | ` not isinstance(fecha_compra, date) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 120 | ` or isinstance(fecha_compra, datetime) ` | Invoca ` isinstance ` con los argumentos indicados. |
| 121 | ` ): ` | Delimita la estructura de la instrucción de la línea 118. |
| 122 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 123 | ` "La fecha de compra no es válida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 126 | ` if not isinstance(observaciones, str): ` | Ejecuta esta rama si se cumple ` not isinstance(observaciones, str) `. |
| 127 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 128 | ` "Las observaciones deben ser texto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 127. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 131 | ` detalles_validados = validar_detalles_compra( ` | Asigna el resultado de ` validar_detalles_compra ` a ` detalles_validados `. |
| 132 | ` detalles ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 135 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 136 | ` # CONSULTAR PROVEEDOR ` | Comentario que describe ` CONSULTAR PROVEEDOR `. |
| 137 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 139 | ` proveedor = ProveedorGanado.objects.filter( ` | Asigna el resultado de ` ProveedorGanado.objects.filter(pk=proveedor_id).first ` a ` proveedor `. |
| 140 | ` pk=proveedor_id ` | Asigna o pasa ` proveedor_id ` al nombre ` pk `. |
| 141 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 143 | ` if proveedor is None: ` | Ejecuta esta rama si se cumple ` proveedor is None `. |
| 144 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 145 | ` f"No existe el proveedor #{proveedor_id}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 148 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 149 | ` # CONSULTAR Y BLOQUEAR ANIMALES ` | Comentario que describe ` CONSULTAR Y BLOQUEAR ANIMALES `. |
| 150 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 152 | ` ids_animales = [ ` | Asigna ` [ganado_id for ganado_id, _ in detalles_validados] ` a ` ids_animales `. |
| 153 | ` ganado_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 154 | ` for ganado_id, _ in detalles_validados ` | Recorre los elementos según ` ganado_id, _ in detalles_validados `. |
| 155 | ` ] ` | Delimita la estructura de la instrucción de la línea 152. |
| 157 | ` animales = { ` | Asigna ` {animal.pk: animal for animal in Ganado.objects.select_for_update().filter(pk__in=ids_animales).order_by('pk')} ` a ` animales `. |
| 158 | ` animal.pk: animal ` | Especifica el valor o tipo de ` animal.pk ` mediante ` animal `. |
| 159 | ` for animal in ( ` | Recorre los elementos según ` animal in ( `. |
| 160 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 161 | ` .select_for_update() ` | Bloquea las filas seleccionadas dentro de la transacción. |
| 162 | ` .filter(pk__in=ids_animales) ` | Filtra los resultados con los criterios indicados. |
| 163 | ` .order_by("pk") ` | Ordena la consulta por los campos indicados. |
| 164 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 165 | ` } ` | Delimita la estructura de la instrucción de la línea 157. |
| 167 | ` for ganado_id in ids_animales: ` | Recorre ` ids_animales ` y asigna cada elemento a ` ganado_id `. |
| 168 | ` if ganado_id not in animales: ` | Ejecuta esta rama si se cumple ` ganado_id not in animales `. |
| 169 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 170 | ` f"No existe el animal #{ganado_id}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 171 | ` ) ` | Delimita la estructura de la instrucción de la línea 169. |
| 173 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 174 | ` # IMPEDIR ADQUISICIONES DUPLICADAS ` | Comentario que describe ` IMPEDIR ADQUISICIONES DUPLICADAS `. |
| 175 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 177 | ` duplicados = list( ` | Asigna el resultado de ` list ` a ` duplicados `. |
| 178 | ` DetalleCompraGanado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 179 | ` ganado_id__in=ids_animales ` | Asigna o pasa ` ids_animales ` al nombre ` ganado_id__in `. |
| 180 | ` ).values_list("ganado_id", flat=True) ` | Invoca ` .values_list ` con los argumentos indicados. |
| 181 | ` ) ` | Delimita la estructura de la instrucción de la línea 177. |
| 183 | ` if duplicados: ` | Ejecuta esta rama si se cumple ` duplicados `. |
| 184 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 185 | ` "Los siguientes animales ya tienen " ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 186 | ` "una compra registrada: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 187 | ` + ", ".join(str(id_) for id_ in duplicados) ` | Invoca ` .join ` con los argumentos indicados. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 184. |
| 190 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 191 | ` # CREAR CABECERA DE COMPRA ` | Comentario que describe ` CREAR CABECERA DE COMPRA `. |
| 192 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 194 | ` compra = CompraGanado( ` | Asigna el resultado de ` CompraGanado ` a ` compra `. |
| 195 | ` proveedor=proveedor, ` | Asigna o pasa ` proveedor ` al nombre ` proveedor `. |
| 196 | ` fecha_compra=fecha_compra, ` | Asigna o pasa ` fecha_compra ` al nombre ` fecha_compra `. |
| 197 | ` observaciones=observaciones.strip(), ` | Asigna o pasa ` observaciones.strip() ` al nombre ` observaciones `. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 194. |
| 200 | ` compra.full_clean() ` | Ejecuta la validación del modelo. |
| 201 | ` compra.save() ` | Guarda los cambios de la instancia. |
| 203 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 204 | ` # REGISTRAR DETALLES ` | Comentario que describe ` REGISTRAR DETALLES `. |
| 205 | ` # -------------------------------------- ` | Comentario o separador visual del código. |
| 207 | ` for ganado_id, precio in detalles_validados: ` | Recorre ` detalles_validados ` y asigna cada elemento a ` (ganado_id, precio) `. |
| 209 | ` detalle = DetalleCompraGanado( ` | Asigna el resultado de ` DetalleCompraGanado ` a ` detalle `. |
| 210 | ` compra=compra, ` | Asigna o pasa ` compra ` al nombre ` compra `. |
| 211 | ` ganado=animales[ganado_id], ` | Asigna o pasa ` animales[ganado_id] ` al nombre ` ganado `. |
| 212 | ` precio_compra=precio, ` | Asigna o pasa ` precio ` al nombre ` precio_compra `. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 215 | ` detalle.full_clean() ` | Ejecuta la validación del modelo. |
| 216 | ` detalle.save() ` | Guarda los cambios de la instancia. |
| 218 | ` # Si ocurre cualquier excepción, ` | Comentario que describe ` Si ocurre cualquier excepción, `. |
| 219 | ` # Django revierte toda la transacción. ` | Comentario que describe ` Django revierte toda la transacción. `. |
| 221 | ` return compra ` | Devuelve ` compra ` al llamador. |
| 224 | ` # ========================================== ` | Comentario o separador visual del código. |
| 225 | ` # CALCULAR TOTAL DE UNA COMPRA ` | Comentario que describe ` CALCULAR TOTAL DE UNA COMPRA `. |
| 226 | ` # ========================================== ` | Comentario o separador visual del código. |
| 228 | ` def obtener_total_compra( ` | Define la función ` obtener_total_compra ` con los parámetros ` compra_id `. |
| 229 | ` compra_id: int, ` | Especifica el valor o tipo de ` compra_id ` mediante ` int `. |
| 230 | ` ) -> Decimal: ` | Aporta un valor o parte de la instrucción iniciada en la línea 228. |
| 232 | ` if not CompraGanado.objects.filter( ` | Ejecuta esta rama si se cumple ` not CompraGanado.objects.filter(pk=compra_id).exists() `. |
| 233 | ` pk=compra_id ` | Asigna o pasa ` compra_id ` al nombre ` pk `. |
| 234 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 235 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 236 | ` "La compra indicada no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 235. |
| 237 | ` ) ` | Delimita la estructura de la instrucción de la línea 235. |
| 239 | ` resultado = ( ` | Asigna el resultado de ` DetalleCompraGanado.objects.filter(compra_id=compra_id).aggregate ` a ` resultado `. |
| 240 | ` DetalleCompraGanado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 239. |
| 241 | ` .filter(compra_id=compra_id) ` | Filtra los resultados con los criterios indicados. |
| 242 | ` .aggregate(total=Sum("precio_compra")) ` | Calcula un resumen agregado de los registros. |
| 243 | ` ) ` | Delimita la estructura de la instrucción de la línea 239. |
| 245 | ` return resultado["total"] or Decimal("0.00") ` | Devuelve ` resultado['total'] or Decimal('0.00') ` al llamador. |
