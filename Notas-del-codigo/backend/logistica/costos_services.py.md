# backend/logistica/costos_services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/logistica/costos_services.py)

137 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 4 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from django.db import transaction ` | Importa ` transaction ` desde ` django.db `. |
| 7 | ` from .models import Transporte, CostoTransporte ` | Importa ` Transporte, CostoTransporte ` desde ` .models `. |
| 10 | ` # ========================================== ` | Comentario o separador visual del código. |
| 11 | ` # LISTAR COSTOS DE UN TRANSPORTE ` | Comentario que describe ` LISTAR COSTOS DE UN TRANSPORTE `. |
| 12 | ` # ========================================== ` | Comentario o separador visual del código. |
| 14 | ` def listar_costos_transporte(transporte_id): ` | Define la función ` listar_costos_transporte ` con los parámetros ` transporte_id `. |
| 15 | ` return ( ` | Devuelve el resultado de ` CostoTransporte.objects.filter(transporte_id=transporte_id).select_related('transporte').order_by ` al llamador. |
| 16 | ` CostoTransporte.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` .filter(transporte_id=transporte_id) ` | Filtra los resultados con los criterios indicados. |
| 18 | ` .select_related("transporte") ` | Incluye relaciones en la misma consulta. |
| 19 | ` .order_by("id") ` | Ordena la consulta por los campos indicados. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 23 | ` # ========================================== ` | Comentario o separador visual del código. |
| 24 | ` # CALCULAR TOTAL DE GASTOS ` | Comentario que describe ` CALCULAR TOTAL DE GASTOS `. |
| 25 | ` # ========================================== ` | Comentario o separador visual del código. |
| 27 | ` def calcular_total_costos(transporte_id): ` | Define la función ` calcular_total_costos ` con los parámetros ` transporte_id `. |
| 28 | ` costos = listar_costos_transporte(transporte_id) ` | Asigna ` listar_costos_transporte(transporte_id) ` a ` costos `. |
| 30 | ` return sum( ` | Devuelve el resultado de ` sum ` al llamador. |
| 31 | ` (costo.monto for costo in costos), ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 32 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 36 | ` # ========================================== ` | Comentario o separador visual del código. |
| 37 | ` # REGISTRAR UN COSTO DE TRANSPORTE ` | Comentario que describe ` REGISTRAR UN COSTO DE TRANSPORTE `. |
| 38 | ` # ========================================== ` | Comentario o separador visual del código. |
| 40 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` registrar_costo_transporte `. |
| 41 | ` def registrar_costo_transporte( ` | Define la función ` registrar_costo_transporte ` con los parámetros ` transporte_id, tipo_costo, monto, descripcion `. |
| 42 | ` transporte_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 43 | ` tipo_costo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 44 | ` monto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 45 | ` descripcion="", ` | Asigna o pasa ` "" ` al nombre ` descripcion `. |
| 46 | ` ): ` | Delimita la estructura de la instrucción de la línea 41. |
| 48 | ` # VERIFICAR TRANSPORTE ` | Comentario que describe ` VERIFICAR TRANSPORTE `. |
| 50 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 51 | ` transporte = Transporte.objects.get( ` | Asigna el resultado de ` Transporte.objects.get ` a ` transporte `. |
| 52 | ` pk=transporte_id ` | Asigna o pasa ` transporte_id ` al nombre ` pk `. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 55 | ` except (Transporte.DoesNotExist, ValueError, TypeError): ` | Atiende ` (Transporte.DoesNotExist, ValueError, TypeError) `. |
| 56 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 57 | ` "El transporte seleccionado no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 60 | ` # VALIDAR TIPO DE COSTO ` | Comentario que describe ` VALIDAR TIPO DE COSTO `. |
| 62 | ` tipo_costo = str(tipo_costo or "").strip().upper() ` | Asigna ` str(tipo_costo or '').strip().upper() ` a ` tipo_costo `. |
| 64 | ` tipos_permitidos = { ` | Asigna ` {codigo for codigo, nombre in CostoTransporte._meta.get_field('tipo_costo').choices} ` a ` tipos_permitidos `. |
| 65 | ` codigo ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 66 | ` for codigo, nombre in CostoTransporte._meta ` | Recorre los elementos según ` codigo, nombre in CostoTransporte._meta `. |
| 67 | ` .get_field("tipo_costo").choices ` | Invoca ` .get_field ` con los argumentos indicados. |
| 68 | ` } ` | Delimita la estructura de la instrucción de la línea 64. |
| 70 | ` if tipo_costo not in tipos_permitidos: ` | Ejecuta esta rama si se cumple ` tipo_costo not in tipos_permitidos `. |
| 71 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 72 | ` "El tipo de costo seleccionado no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 71. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 71. |
| 75 | ` # VALIDAR MONTO ` | Comentario que describe ` VALIDAR MONTO `. |
| 77 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 78 | ` monto_decimal = Decimal(str(monto)) ` | Asigna ` Decimal(str(monto)) ` a ` monto_decimal `. |
| 79 | ` except (InvalidOperation, ValueError, TypeError): ` | Atiende ` (InvalidOperation, ValueError, TypeError) `. |
| 80 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 81 | ` "El monto ingresado no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 80. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 80. |
| 84 | ` if not monto_decimal.is_finite(): ` | Ejecuta esta rama si se cumple ` not monto_decimal.is_finite() `. |
| 85 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 86 | ` "El monto debe ser un número finito." ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 89 | ` if monto_decimal < Decimal("0.00"): ` | Ejecuta esta rama si se cumple ` monto_decimal < Decimal('0.00') `. |
| 90 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 91 | ` "El monto no puede ser negativo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 94 | ` if monto_decimal.as_tuple().exponent < -2: ` | Ejecuta esta rama si se cumple ` monto_decimal.as_tuple().exponent < -2 `. |
| 95 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 96 | ` "El monto debe tener como máximo dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 97 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 99 | ` # CREAR REGISTRO ` | Comentario que describe ` CREAR REGISTRO `. |
| 101 | ` costo = CostoTransporte( ` | Asigna el resultado de ` CostoTransporte ` a ` costo `. |
| 102 | ` transporte=transporte, ` | Asigna o pasa ` transporte ` al nombre ` transporte `. |
| 103 | ` tipo_costo=tipo_costo, ` | Asigna o pasa ` tipo_costo ` al nombre ` tipo_costo `. |
| 104 | ` descripcion=str(descripcion or "").strip(), ` | Asigna o pasa ` str(descripcion or "").strip() ` al nombre ` descripcion `. |
| 105 | ` monto=monto_decimal, ` | Asigna o pasa ` monto_decimal ` al nombre ` monto `. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 108 | ` costo.full_clean() ` | Ejecuta la validación del modelo. |
| 109 | ` costo.save() ` | Guarda los cambios de la instancia. |
| 111 | ` return costo ` | Devuelve ` costo ` al llamador. |
| 113 | ` # ========================================== ` | Comentario o separador visual del código. |
| 114 | ` # EDITAR COSTO DE TRANSPORTE ` | Comentario que describe ` EDITAR COSTO DE TRANSPORTE `. |
| 115 | ` # ========================================== ` | Comentario o separador visual del código. |
| 117 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` editar_costo_transporte `. |
| 118 | ` def editar_costo_transporte( ` | Define la función ` editar_costo_transporte ` con los parámetros ` costo_id, tipo_costo, monto, descripcion `. |
| 119 | ` costo_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 120 | ` tipo_costo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 121 | ` monto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 122 | ` descripcion="" ` | Asigna o pasa ` "" ` al nombre ` descripcion `. |
| 123 | ` ): ` | Delimita la estructura de la instrucción de la línea 118. |
| 124 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 125 | ` costo = CostoTransporte.objects.select_for_update().get( ` | Asigna el resultado de ` CostoTransporte.objects.select_for_update().get ` a ` costo `. |
| 126 | ` pk=costo_id ` | Asigna o pasa ` costo_id ` al nombre ` pk `. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 125. |
| 128 | ` except (CostoTransporte.DoesNotExist, ValueError, TypeError): ` | Atiende ` (CostoTransporte.DoesNotExist, ValueError, TypeError) `. |
| 129 | ` raise ValidationError("El gasto seleccionado no existe.") ` | Lanza la excepción ` ValidationError('El gasto seleccionado no existe.') `. |
| 131 | ` tipo_costo = str(tipo_costo or "").strip().upper() ` | Asigna ` str(tipo_costo or '').strip().upper() ` a ` tipo_costo `. |
| 133 | ` tipos_validos = { ` | Asigna ` {codigo for codigo, nombre in CostoTransporte._meta.get_field('tipo_costo').choices} ` a ` tipos_validos `. |
| 134 | ` codigo ` | Aporta un valor o parte de la instrucción iniciada en la línea 133. |
| 135 | ` for codigo, nombre in CostoTransporte._meta ` | Recorre los elementos según ` codigo, nombre in CostoTransporte._meta `. |
| 136 | ` .get_field("tipo_costo").choices ` | Invoca ` .get_field ` con los argumentos indicados. |
| 137 | ` } ` | Delimita la estructura de la instrucción de la línea 133. |
| 139 | ` if tipo_costo not in tipos_validos: ` | Ejecuta esta rama si se cumple ` tipo_costo not in tipos_validos `. |
| 140 | ` raise ValidationError("Tipo de gasto no válido.") ` | Lanza la excepción ` ValidationError('Tipo de gasto no válido.') `. |
| 142 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 143 | ` monto_decimal = Decimal(str(monto)) ` | Asigna ` Decimal(str(monto)) ` a ` monto_decimal `. |
| 144 | ` except (InvalidOperation, ValueError, TypeError): ` | Atiende ` (InvalidOperation, ValueError, TypeError) `. |
| 145 | ` raise ValidationError("El monto no es válido.") ` | Lanza la excepción ` ValidationError('El monto no es válido.') `. |
| 147 | ` if not monto_decimal.is_finite(): ` | Ejecuta esta rama si se cumple ` not monto_decimal.is_finite() `. |
| 148 | ` raise ValidationError("El monto debe ser finito.") ` | Lanza la excepción ` ValidationError('El monto debe ser finito.') `. |
| 150 | ` if monto_decimal < 0: ` | Ejecuta esta rama si se cumple ` monto_decimal < 0 `. |
| 151 | ` raise ValidationError("El monto no puede ser negativo.") ` | Lanza la excepción ` ValidationError('El monto no puede ser negativo.') `. |
| 153 | ` if monto_decimal.as_tuple().exponent < -2: ` | Ejecuta esta rama si se cumple ` monto_decimal.as_tuple().exponent < -2 `. |
| 154 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 155 | ` "El monto debe tener máximo dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 154. |
| 156 | ` ) ` | Delimita la estructura de la instrucción de la línea 154. |
| 158 | ` costo.tipo_costo = tipo_costo ` | Asigna ` tipo_costo ` a ` costo.tipo_costo `. |
| 159 | ` costo.monto = monto_decimal ` | Asigna ` monto_decimal ` a ` costo.monto `. |
| 160 | ` costo.descripcion = str(descripcion or "").strip() ` | Asigna ` str(descripcion or '').strip() ` a ` costo.descripcion `. |
| 162 | ` costo.full_clean() ` | Ejecuta la validación del modelo. |
| 163 | ` costo.save() ` | Guarda los cambios de la instancia. |
| 165 | ` return costo ` | Devuelve ` costo ` al llamador. |
| 168 | ` # ========================================== ` | Comentario o separador visual del código. |
| 169 | ` # ELIMINAR COSTO DE TRANSPORTE ` | Comentario que describe ` ELIMINAR COSTO DE TRANSPORTE `. |
| 170 | ` # ========================================== ` | Comentario o separador visual del código. |
| 172 | ` @transaction.atomic ` | Aplica ` transaction.atomic ` como decorador a ` eliminar_costo_transporte `. |
| 173 | ` def eliminar_costo_transporte(costo_id): ` | Define la función ` eliminar_costo_transporte ` con los parámetros ` costo_id `. |
| 174 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 175 | ` costo = CostoTransporte.objects.select_for_update().get( ` | Asigna el resultado de ` CostoTransporte.objects.select_for_update().get ` a ` costo `. |
| 176 | ` pk=costo_id ` | Asigna o pasa ` costo_id ` al nombre ` pk `. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 175. |
| 178 | ` except (CostoTransporte.DoesNotExist, ValueError, TypeError): ` | Atiende ` (CostoTransporte.DoesNotExist, ValueError, TypeError) `. |
| 179 | ` raise ValidationError("El gasto seleccionado no existe.") ` | Lanza la excepción ` ValidationError('El gasto seleccionado no existe.') `. |
| 181 | ` costo.delete() ` | Elimina el registro o elemento indicado. |
| 182 | ` return True ` | Devuelve ` True ` al llamador. |
