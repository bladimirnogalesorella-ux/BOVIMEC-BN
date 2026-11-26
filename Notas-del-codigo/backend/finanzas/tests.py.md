# backend/finanzas/tests.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/finanzas/tests.py)

47 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.test import SimpleTestCase ` | Importa ` SimpleTestCase ` desde ` django.test `. |
| 6 | ` from finanzas.services.calculos import ( ` | Importa ` convertir_importe, sumar_importes, calcular_resultado_venta, calcular_flujo_mensual ` desde ` finanzas.services.calculos `. |
| 7 | ` convertir_importe, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 8 | ` sumar_importes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 9 | ` calcular_resultado_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 10 | ` calcular_flujo_mensual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 6. |
| 14 | ` class PruebasFinanzas(SimpleTestCase): ` | Define la clase ` PruebasFinanzas ` que hereda de ` SimpleTestCase `. |
| 16 | ` def test_conversion_dos_decimales(self): ` | Define la función ` test_conversion_dos_decimales ` con los parámetros ` self `. |
| 17 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 18 | ` convertir_importe("120.505"), ` | Invoca ` convertir_importe ` con los argumentos indicados. |
| 19 | ` Decimal("120.51"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 17. |
| 22 | ` def test_suma_gastos(self): ` | Define la función ` test_suma_gastos ` con los parámetros ` self `. |
| 23 | ` total = sumar_importes([ ` | Asigna el resultado de ` sumar_importes ` a ` total `. |
| 24 | ` "100.50", ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` "25.75", ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 26 | ` "10.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 27 | ` ]) ` | Delimita la estructura de la instrucción de la línea 23. |
| 29 | ` self.assertEqual(total, Decimal("136.25")) ` | Verifica que ambos valores sean iguales. |
| 31 | ` def test_ganancia_venta(self): ` | Define la función ` test_ganancia_venta ` con los parámetros ` self `. |
| 32 | ` resultado = calcular_resultado_venta( ` | Asigna el resultado de ` calcular_resultado_venta ` a ` resultado `. |
| 33 | ` precio_venta="43000", ` | Asigna o pasa ` "43000" ` al nombre ` precio_venta `. |
| 34 | ` costo_adquisicion="30000", ` | Asigna o pasa ` "30000" ` al nombre ` costo_adquisicion `. |
| 35 | ` gastos_asignados="5000", ` | Asigna o pasa ` "5000" ` al nombre ` gastos_asignados `. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 38 | ` self.assertEqual(resultado, Decimal("8000.00")) ` | Verifica que ambos valores sean iguales. |
| 40 | ` def test_perdida_venta(self): ` | Define la función ` test_perdida_venta ` con los parámetros ` self `. |
| 41 | ` resultado = calcular_resultado_venta( ` | Asigna el resultado de ` calcular_resultado_venta ` a ` resultado `. |
| 42 | ` precio_venta="8000", ` | Asigna o pasa ` "8000" ` al nombre ` precio_venta `. |
| 43 | ` costo_adquisicion="9000", ` | Asigna o pasa ` "9000" ` al nombre ` costo_adquisicion `. |
| 44 | ` gastos_asignados="500", ` | Asigna o pasa ` "500" ` al nombre ` gastos_asignados `. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 47 | ` self.assertEqual(resultado, Decimal("-1500.00")) ` | Verifica que ambos valores sean iguales. |
| 49 | ` def test_flujo_mensual(self): ` | Define la función ` test_flujo_mensual ` con los parámetros ` self `. |
| 50 | ` saldo = calcular_flujo_mensual( ` | Asigna el resultado de ` calcular_flujo_mensual ` a ` saldo `. |
| 51 | ` ingresos_cobrados="20000", ` | Asigna o pasa ` "20000" ` al nombre ` ingresos_cobrados `. |
| 52 | ` egresos_pagados="15000", ` | Asigna o pasa ` "15000" ` al nombre ` egresos_pagados `. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 50. |
| 55 | ` self.assertEqual(saldo, Decimal("5000.00")) ` | Verifica que ambos valores sean iguales. |
| 57 | ` def test_rechazar_importes_negativos(self): ` | Define la función ` test_rechazar_importes_negativos ` con los parámetros ` self `. |
| 58 | ` with self.assertRaises(ValueError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValueError) `. |
| 59 | ` sumar_importes(["100", "-20"]) ` | Invoca ` sumar_importes ` con los argumentos indicados. |
| 61 | ` def test_rechazar_nan(self): ` | Define la función ` test_rechazar_nan ` con los parámetros ` self `. |
| 62 | ` with self.assertRaises(ValueError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValueError) `. |
| 63 | ` convertir_importe("NaN") ` | Invoca ` convertir_importe ` con los argumentos indicados. |
