# backend/ganado/test_saldo_cabezas_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/ganado/test_saldo_cabezas_v2.py)

113 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from types import SimpleNamespace ` | Importa ` SimpleNamespace ` desde ` types `. |
| 3 | ` from unittest.mock import patch ` | Importa ` patch ` desde ` unittest.mock `. |
| 5 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6 | ` from django.test import SimpleTestCase ` | Importa ` SimpleTestCase ` desde ` django.test `. |
| 8 | ` from ganado.cabezas_lote_graphql_v2 import _saldo ` | Importa ` _saldo ` desde ` ganado.cabezas_lote_graphql_v2 `. |
| 11 | ` class PruebasSaldoCabezasV2(SimpleTestCase): ` | Define la clase ` PruebasSaldoCabezasV2 ` que hereda de ` SimpleTestCase `. |
| 12 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 13 | ` Verifica el calculo de existencias por lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 15 | ` No utiliza ni modifica la base de datos real. ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 16 | ` Los resultados de las consultas se simulan ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 17 | ` para probar la logica de _saldo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 18 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 20 | ` def calcular( ` | Define la función ` calcular ` con los parámetros ` self, inicial, adicionales, bajas, vendidos, pendientes `. |
| 21 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 22 | ` inicial, ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 23 | ` adicionales=0, ` | Asigna o pasa ` 0 ` al nombre ` adicionales `. |
| 24 | ` bajas=0, ` | Asigna o pasa ` 0 ` al nombre ` bajas `. |
| 25 | ` vendidos=0, ` | Asigna o pasa ` 0 ` al nombre ` vendidos `. |
| 26 | ` pendientes=0, ` | Asigna o pasa ` 0 ` al nombre ` pendientes `. |
| 27 | ` ): ` | Delimita la estructura de la instrucción de la línea 20. |
| 28 | ` lote = SimpleNamespace( ` | Asigna el resultado de ` SimpleNamespace ` a ` lote `. |
| 29 | ` pk=999, ` | Asigna o pasa ` 999 ` al nombre ` pk `. |
| 30 | ` cantidad_inicial=inicial, ` | Asigna o pasa ` inicial ` al nombre ` cantidad_inicial `. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 33 | ` with ( ` | Ejecuta el bloque bajo el contexto de el resultado de ` patch `, el resultado de ` patch `. |
| 34 | ` patch( ` | Invoca ` patch ` con los argumentos indicados. |
| 35 | ` "ganado.cabezas_lote_graphql_v2." ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 36 | ` "MovimientoCabezasLote.objects.filter" ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 37 | ` ) as movimientos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 38 | ` patch( ` | Invoca ` patch ` con los argumentos indicados. |
| 39 | ` "finanzas.models." ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 40 | ` "CompraCabezasLote.objects.filter" ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 41 | ` ) as compras, ` | Aporta un valor o parte de la instrucción iniciada en la línea 33. |
| 42 | ` ): ` | Delimita la estructura de la instrucción de la línea 33. |
| 43 | ` movimientos.return_value.aggregate.return_value = { ` | Asigna ` {'bajas': bajas, 'vendidos': vendidos, 'pendientes': pendientes} ` a ` movimientos.return_value.aggregate.return_value `. |
| 44 | ` "bajas": bajas, ` | Especifica el valor o tipo de ` bajas ` mediante ` bajas `. |
| 45 | ` "vendidos": vendidos, ` | Especifica el valor o tipo de ` vendidos ` mediante ` vendidos `. |
| 46 | ` "pendientes": pendientes, ` | Especifica el valor o tipo de ` pendientes ` mediante ` pendientes `. |
| 47 | ` } ` | Delimita la estructura de la instrucción de la línea 43. |
| 49 | ` compras.return_value.aggregate.return_value = { ` | Asigna ` {'total': adicionales} ` a ` compras.return_value.aggregate.return_value `. |
| 50 | ` "total": adicionales, ` | Especifica el valor o tipo de ` total ` mediante ` adicionales `. |
| 51 | ` } ` | Delimita la estructura de la instrucción de la línea 49. |
| 53 | ` resultado = _saldo(lote) ` | Asigna ` _saldo(lote) ` a ` resultado `. |
| 55 | ` # Verificar que solo se sumen compras ADICIONALES. ` | Comentario que describe ` Verificar que solo se sumen compras ADICIONALES. `. |
| 56 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 57 | ` compras.call_args.kwargs["tipo"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 58 | ` "ADICIONAL", ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 61 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 62 | ` compras.call_args.kwargs["lote_id"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 63 | ` lote.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 66 | ` return resultado ` | Devuelve ` resultado ` al llamador. |
| 68 | ` def test_lote_inicial(self): ` | Define la función ` test_lote_inicial ` con los parámetros ` self `. |
| 69 | ` resultado = self.calcular(inicial=100) ` | Asigna ` self.calcular(inicial=100) ` a ` resultado `. |
| 71 | ` self.assertEqual(resultado, (0, 0, 0, 100)) ` | Verifica que ambos valores sean iguales. |
| 73 | ` def test_compra_adicional_aumenta_existencias(self): ` | Define la función ` test_compra_adicional_aumenta_existencias ` con los parámetros ` self `. |
| 74 | ` resultado = self.calcular( ` | Asigna el resultado de ` self.calcular ` a ` resultado `. |
| 75 | ` inicial=100, ` | Asigna o pasa ` 100 ` al nombre ` inicial `. |
| 76 | ` adicionales=20, ` | Asigna o pasa ` 20 ` al nombre ` adicionales `. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 74. |
| 79 | ` self.assertEqual(resultado, (0, 0, 0, 120)) ` | Verifica que ambos valores sean iguales. |
| 81 | ` def test_venta_confirmada_disminuye_existencias(self): ` | Define la función ` test_venta_confirmada_disminuye_existencias ` con los parámetros ` self `. |
| 82 | ` resultado = self.calcular( ` | Asigna el resultado de ` self.calcular ` a ` resultado `. |
| 83 | ` inicial=100, ` | Asigna o pasa ` 100 ` al nombre ` inicial `. |
| 84 | ` adicionales=20, ` | Asigna o pasa ` 20 ` al nombre ` adicionales `. |
| 85 | ` vendidos=15, ` | Asigna o pasa ` 15 ` al nombre ` vendidos `. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 88 | ` self.assertEqual(resultado, (0, 15, 0, 105)) ` | Verifica que ambos valores sean iguales. |
| 90 | ` def test_baja_disminuye_existencias(self): ` | Define la función ` test_baja_disminuye_existencias ` con los parámetros ` self `. |
| 91 | ` resultado = self.calcular( ` | Asigna el resultado de ` self.calcular ` a ` resultado `. |
| 92 | ` inicial=100, ` | Asigna o pasa ` 100 ` al nombre ` inicial `. |
| 93 | ` adicionales=20, ` | Asigna o pasa ` 20 ` al nombre ` adicionales `. |
| 94 | ` vendidos=15, ` | Asigna o pasa ` 15 ` al nombre ` vendidos `. |
| 95 | ` bajas=2, ` | Asigna o pasa ` 2 ` al nombre ` bajas `. |
| 96 | ` ) ` | Delimita la estructura de la instrucción de la línea 91. |
| 98 | ` self.assertEqual(resultado, (2, 15, 0, 103)) ` | Verifica que ambos valores sean iguales. |
| 100 | ` def test_venta_pendiente_no_descuenta(self): ` | Define la función ` test_venta_pendiente_no_descuenta ` con los parámetros ` self `. |
| 101 | ` resultado = self.calcular( ` | Asigna el resultado de ` self.calcular ` a ` resultado `. |
| 102 | ` inicial=100, ` | Asigna o pasa ` 100 ` al nombre ` inicial `. |
| 103 | ` adicionales=20, ` | Asigna o pasa ` 20 ` al nombre ` adicionales `. |
| 104 | ` vendidos=15, ` | Asigna o pasa ` 15 ` al nombre ` vendidos `. |
| 105 | ` bajas=2, ` | Asigna o pasa ` 2 ` al nombre ` bajas `. |
| 106 | ` pendientes=10, ` | Asigna o pasa ` 10 ` al nombre ` pendientes `. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 109 | ` self.assertEqual(resultado, (2, 15, 10, 103)) ` | Verifica que ambos valores sean iguales. |
| 111 | ` def test_inventario_sin_movimientos(self): ` | Define la función ` test_inventario_sin_movimientos ` con los parámetros ` self `. |
| 112 | ` resultado = self.calcular(inicial=0) ` | Asigna ` self.calcular(inicial=0) ` a ` resultado `. |
| 114 | ` self.assertEqual(resultado, (0, 0, 0, 0)) ` | Verifica que ambos valores sean iguales. |
| 116 | ` def test_inventario_negativo_es_rechazado(self): ` | Define la función ` test_inventario_negativo_es_rechazado ` con los parámetros ` self `. |
| 117 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 118 | ` self.calcular( ` | Invoca ` self.calcular ` con los argumentos indicados. |
| 119 | ` inicial=10, ` | Asigna o pasa ` 10 ` al nombre ` inicial `. |
| 120 | ` vendidos=15, ` | Asigna o pasa ` 15 ` al nombre ` vendidos `. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 118. |
| 123 | ` def test_caso_wadalajara(self): ` | Define la función ` test_caso_wadalajara ` con los parámetros ` self `. |
| 124 | ` resultado = self.calcular( ` | Asigna el resultado de ` self.calcular ` a ` resultado `. |
| 125 | ` inicial=100, ` | Asigna o pasa ` 100 ` al nombre ` inicial `. |
| 126 | ` adicionales=1, ` | Asigna o pasa ` 1 ` al nombre ` adicionales `. |
| 127 | ` bajas=1, ` | Asigna o pasa ` 1 ` al nombre ` bajas `. |
| 128 | ` vendidos=51, ` | Asigna o pasa ` 51 ` al nombre ` vendidos `. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 131 | ` self.assertEqual(resultado, (1, 51, 0, 49)) ` | Verifica que ambos valores sean iguales. |
| 133 | ` def test_caso_el_nono(self): ` | Define la función ` test_caso_el_nono ` con los parámetros ` self `. |
| 134 | ` resultado = self.calcular( ` | Asigna el resultado de ` self.calcular ` a ` resultado `. |
| 135 | ` inicial=20000, ` | Asigna o pasa ` 20000 ` al nombre ` inicial `. |
| 136 | ` adicionales=22000, ` | Asigna o pasa ` 22000 ` al nombre ` adicionales `. |
| 137 | ` vendidos=2000, ` | Asigna o pasa ` 2000 ` al nombre ` vendidos `. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 134. |
| 140 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 141 | ` resultado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 142 | ` (0, 2000, 0, 40000), ` | Aporta un valor o parte de la instrucción iniciada en la línea 140. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 140. |
