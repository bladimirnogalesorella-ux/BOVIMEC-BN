# backend/finanzas/services/calculos.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../backend/finanzas/services/calculos.py)

57 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal, InvalidOperation, ROUND_HALF_UP ` | Importa ` Decimal, InvalidOperation, ROUND_HALF_UP ` desde ` decimal `. |
| 3 | ` from typing import Iterable ` | Importa ` Iterable ` desde ` typing `. |
| 5 | ` CENTAVOS = Decimal("0.01") ` | Asigna ` Decimal('0.01') ` a ` CENTAVOS `. |
| 8 | ` def convertir_importe(valor: Decimal \| str \| int) -> Decimal: ` | Define la función ` convertir_importe ` con los parámetros ` valor `. |
| 9 | ` """Convierte un importe a bolivianos con dos decimales.""" ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 11 | ` if isinstance(valor, (bool, float)): ` | Ejecuta esta rama si se cumple ` isinstance(valor, (bool, float)) `. |
| 12 | ` raise ValueError("Utiliza Decimal, texto o entero.") ` | Lanza la excepción ` ValueError('Utiliza Decimal, texto o entero.') `. |
| 14 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 15 | ` importe = Decimal(str(valor)) ` | Asigna ` Decimal(str(valor)) ` a ` importe `. |
| 16 | ` except (InvalidOperation, ValueError, TypeError): ` | Atiende ` (InvalidOperation, ValueError, TypeError) `. |
| 17 | ` raise ValueError("El importe no es válido.") from None ` | Lanza la excepción ` ValueError('El importe no es válido.') `. |
| 19 | ` if not importe.is_finite(): ` | Ejecuta esta rama si se cumple ` not importe.is_finite() `. |
| 20 | ` raise ValueError("El importe debe ser finito.") ` | Lanza la excepción ` ValueError('El importe debe ser finito.') `. |
| 22 | ` return importe.quantize( ` | Devuelve el resultado de ` importe.quantize ` al llamador. |
| 23 | ` CENTAVOS, ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 24 | ` rounding=ROUND_HALF_UP, ` | Asigna o pasa ` ROUND_HALF_UP ` al nombre ` rounding `. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 22. |
| 28 | ` def importe_no_negativo( ` | Define la función ` importe_no_negativo ` con los parámetros ` valor `. |
| 29 | ` valor: Decimal \| str \| int, ` | Especifica el valor o tipo de ` valor ` mediante ` Decimal \| str \| int `. |
| 30 | ` ) -> Decimal: ` | Aporta un valor o parte de la instrucción iniciada en la línea 28. |
| 31 | ` importe = convertir_importe(valor) ` | Asigna ` convertir_importe(valor) ` a ` importe `. |
| 33 | ` if importe < 0: ` | Ejecuta esta rama si se cumple ` importe < 0 `. |
| 34 | ` raise ValueError("El importe no puede ser negativo.") ` | Lanza la excepción ` ValueError('El importe no puede ser negativo.') `. |
| 36 | ` return importe ` | Devuelve ` importe ` al llamador. |
| 39 | ` def sumar_importes( ` | Define la función ` sumar_importes ` con los parámetros ` valores `. |
| 40 | ` valores: Iterable[Decimal \| str \| int], ` | Especifica el valor o tipo de ` valores ` mediante ` Iterable[Decimal \| str \| int] `. |
| 41 | ` ) -> Decimal: ` | Aporta un valor o parte de la instrucción iniciada en la línea 39. |
| 42 | ` total = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` total `. |
| 44 | ` for valor in valores: ` | Recorre ` valores ` y asigna cada elemento a ` valor `. |
| 45 | ` total += importe_no_negativo(valor) ` | Actualiza ` total ` usando su valor anterior y ` importe_no_negativo(valor) `. |
| 47 | ` return total ` | Devuelve ` total ` al llamador. |
| 50 | ` def calcular_resultado_venta( ` | Define la función ` calcular_resultado_venta ` con los parámetros ` precio_venta, costo_adquisicion, gastos_asignados `. |
| 51 | ` precio_venta: Decimal \| str \| int, ` | Especifica el valor o tipo de ` precio_venta ` mediante ` Decimal \| str \| int `. |
| 52 | ` costo_adquisicion: Decimal \| str \| int, ` | Especifica el valor o tipo de ` costo_adquisicion ` mediante ` Decimal \| str \| int `. |
| 53 | ` gastos_asignados: Decimal \| str \| int, ` | Especifica el valor o tipo de ` gastos_asignados ` mediante ` Decimal \| str \| int `. |
| 54 | ` ) -> Decimal: ` | Aporta un valor o parte de la instrucción iniciada en la línea 50. |
| 55 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 56 | ` Ganancia o pérdida de los animales vendidos. ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 58 | ` Los costos deben corresponder únicamente ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 59 | ` a los animales incluidos en la venta. ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 60 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 55. |
| 61 | ` ingreso = importe_no_negativo(precio_venta) ` | Asigna ` importe_no_negativo(precio_venta) ` a ` ingreso `. |
| 62 | ` adquisicion = importe_no_negativo(costo_adquisicion) ` | Asigna ` importe_no_negativo(costo_adquisicion) ` a ` adquisicion `. |
| 63 | ` gastos = importe_no_negativo(gastos_asignados) ` | Asigna ` importe_no_negativo(gastos_asignados) ` a ` gastos `. |
| 65 | ` return ingreso - adquisicion - gastos ` | Devuelve ` ingreso - adquisicion - gastos ` al llamador. |
| 68 | ` def calcular_flujo_mensual( ` | Define la función ` calcular_flujo_mensual ` con los parámetros ` ingresos_cobrados, egresos_pagados `. |
| 69 | ` ingresos_cobrados: Decimal \| str \| int, ` | Especifica el valor o tipo de ` ingresos_cobrados ` mediante ` Decimal \| str \| int `. |
| 70 | ` egresos_pagados: Decimal \| str \| int, ` | Especifica el valor o tipo de ` egresos_pagados ` mediante ` Decimal \| str \| int `. |
| 71 | ` ) -> Decimal: ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 72 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 73 | ` Saldo de caja de un mes. ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 75 | ` No representa automáticamente la ganancia ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 76 | ` contable ni la rentabilidad del ganado. ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 77 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 78 | ` ingresos = importe_no_negativo(ingresos_cobrados) ` | Asigna ` importe_no_negativo(ingresos_cobrados) ` a ` ingresos `. |
| 79 | ` egresos = importe_no_negativo(egresos_pagados) ` | Asigna ` importe_no_negativo(egresos_pagados) ` a ` egresos `. |
| 81 | ` return ingresos - egresos ` | Devuelve ` ingresos - egresos ` al llamador. |
