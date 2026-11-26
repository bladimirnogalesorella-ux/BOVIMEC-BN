# backend/finanzas/test_validacion_compras.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/finanzas/test_validacion_compras.py)

43 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from django.test import SimpleTestCase ` | Importa ` SimpleTestCase ` desde ` django.test `. |
| 7 | ` from finanzas.services.compras_services import ( ` | Importa ` DetalleCompraEntrada, validar_detalles_compra ` desde ` finanzas.services.compras_services `. |
| 8 | ` DetalleCompraEntrada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` validar_detalles_compra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` ) ` | Delimita la estructura de la instrucción de la línea 7. |
| 13 | ` class PruebasValidacionCompras(SimpleTestCase): ` | Define la clase ` PruebasValidacionCompras ` que hereda de ` SimpleTestCase `. |
| 15 | ` def test_validar_compra_correcta(self): ` | Define la función ` test_validar_compra_correcta ` con los parámetros ` self `. |
| 16 | ` detalles = [ ` | Asigna ` [DetalleCompraEntrada(1, '5000.50'), DetalleCompraEntrada(2, '4500.25')] ` a ` detalles `. |
| 17 | ` DetalleCompraEntrada(1, "5000.50"), ` | Invoca ` DetalleCompraEntrada ` con los argumentos indicados. |
| 18 | ` DetalleCompraEntrada(2, "4500.25"), ` | Invoca ` DetalleCompraEntrada ` con los argumentos indicados. |
| 19 | ` ] ` | Delimita la estructura de la instrucción de la línea 16. |
| 21 | ` resultado = validar_detalles_compra( ` | Asigna el resultado de ` validar_detalles_compra ` a ` resultado `. |
| 22 | ` detalles ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 21. |
| 25 | ` self.assertEqual(len(resultado), 2) ` | Verifica que ambos valores sean iguales. |
| 27 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 28 | ` resultado[0][1], ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 29 | ` Decimal("5000.50"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 27. |
| 32 | ` def test_rechazar_compra_sin_animales(self): ` | Define la función ` test_rechazar_compra_sin_animales ` con los parámetros ` self `. |
| 33 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 34 | ` validar_detalles_compra([]) ` | Invoca ` validar_detalles_compra ` con los argumentos indicados. |
| 36 | ` def test_rechazar_animal_duplicado(self): ` | Define la función ` test_rechazar_animal_duplicado ` con los parámetros ` self `. |
| 37 | ` detalles = [ ` | Asigna ` [DetalleCompraEntrada(1, '5000'), DetalleCompraEntrada(1, '6000')] ` a ` detalles `. |
| 38 | ` DetalleCompraEntrada(1, "5000"), ` | Invoca ` DetalleCompraEntrada ` con los argumentos indicados. |
| 39 | ` DetalleCompraEntrada(1, "6000"), ` | Invoca ` DetalleCompraEntrada ` con los argumentos indicados. |
| 40 | ` ] ` | Delimita la estructura de la instrucción de la línea 37. |
| 42 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 43 | ` validar_detalles_compra(detalles) ` | Invoca ` validar_detalles_compra ` con los argumentos indicados. |
| 45 | ` def test_rechazar_precio_negativo(self): ` | Define la función ` test_rechazar_precio_negativo ` con los parámetros ` self `. |
| 46 | ` detalles = [ ` | Asigna ` [DetalleCompraEntrada(1, '-100')] ` a ` detalles `. |
| 47 | ` DetalleCompraEntrada(1, "-100"), ` | Invoca ` DetalleCompraEntrada ` con los argumentos indicados. |
| 48 | ` ] ` | Delimita la estructura de la instrucción de la línea 46. |
| 50 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 51 | ` validar_detalles_compra(detalles) ` | Invoca ` validar_detalles_compra ` con los argumentos indicados. |
| 53 | ` def test_rechazar_id_invalido(self): ` | Define la función ` test_rechazar_id_invalido ` con los parámetros ` self `. |
| 54 | ` detalles = [ ` | Asigna ` [DetalleCompraEntrada(0, '1000')] ` a ` detalles `. |
| 55 | ` DetalleCompraEntrada(0, "1000"), ` | Invoca ` DetalleCompraEntrada ` con los argumentos indicados. |
| 56 | ` ] ` | Delimita la estructura de la instrucción de la línea 54. |
| 58 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 59 | ` validar_detalles_compra(detalles) ` | Invoca ` validar_detalles_compra ` con los argumentos indicados. |
