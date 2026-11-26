# backend/finanzas/test_proteccion_compras_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/finanzas/test_proteccion_compras_v2.py)

46 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 3 | ` from unittest.mock import patch ` | Importa ` patch ` desde ` unittest.mock `. |
| 5 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 8 | ` from finanzas.models import CategoriaGasto, GastoOperativo ` | Importa ` CategoriaGasto, GastoOperativo ` desde ` finanzas.models `. |
| 9 | ` from finanzas.services.gastos_services import ( ` | Importa ` reemplazar_distribuciones_gasto ` desde ` finanzas.services.gastos_services `. |
| 10 | ` reemplazar_distribuciones_gasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 9. |
| 14 | ` class ProteccionComprasColectivasTests(TestCase): ` | Define la clase ` ProteccionComprasColectivasTests ` que hereda de ` TestCase `. |
| 16 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 17 | ` self.categoria = CategoriaGasto.objects.create( ` | Asigna el resultado de ` CategoriaGasto.objects.create ` a ` self.categoria `. |
| 18 | ` nombre="Manejo de ganado", ` | Asigna o pasa ` "Manejo de ganado" ` al nombre ` nombre `. |
| 19 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 17. |
| 22 | ` self.gasto = GastoOperativo.objects.create( ` | Asigna el resultado de ` GastoOperativo.objects.create ` a ` self.gasto `. |
| 23 | ` categoria=self.categoria, ` | Asigna o pasa ` self.categoria ` al nombre ` categoria `. |
| 24 | ` fecha_gasto=date(2026, 11, 23), ` | Asigna o pasa ` date(2026, 11, 23) ` al nombre ` fecha_gasto `. |
| 25 | ` concepto="Compra colectiva de prueba", ` | Asigna o pasa ` "Compra colectiva de prueba" ` al nombre ` concepto `. |
| 26 | ` descripcion="Prueba automatizada", ` | Asigna o pasa ` "Prueba automatizada" ` al nombre ` descripcion `. |
| 27 | ` monto=Decimal("3000.00"), ` | Asigna o pasa ` Decimal("3000.00") ` al nombre ` monto `. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 22. |
| 30 | ` @patch( ` | Aplica el resultado de ` patch ` como decorador a ` test_impide_reemplazar_distribucion_vinculada `. |
| 31 | ` "finanzas.models." ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 32 | ` "CompraCabezasLote.objects.filter" ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 34 | ` def test_impide_reemplazar_distribucion_vinculada( ` | Define la función ` test_impide_reemplazar_distribucion_vinculada ` con los parámetros ` self, filtrar_compras `. |
| 35 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` filtrar_compras, ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 37 | ` ): ` | Delimita la estructura de la instrucción de la línea 34. |
| 38 | ` # Simula que el gasto respalda una compra. ` | Comentario que describe ` Simula que el gasto respalda una compra. `. |
| 39 | ` filtrar_compras.return_value.exists.return_value = True ` | Asigna ` True ` a ` filtrar_compras.return_value.exists.return_value `. |
| 41 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 42 | ` reemplazar_distribuciones_gasto( ` | Invoca ` reemplazar_distribuciones_gasto ` con los argumentos indicados. |
| 43 | ` gasto_id=self.gasto.pk, ` | Asigna o pasa ` self.gasto.pk ` al nombre ` gasto_id `. |
| 44 | ` distribuciones=[], ` | Asigna o pasa ` [] ` al nombre ` distribuciones `. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 47 | ` filtrar_compras.assert_called_with( ` | Invoca ` filtrar_compras.assert_called_with ` con los argumentos indicados. |
| 48 | ` gasto_origen_id=self.gasto.pk ` | Asigna o pasa ` self.gasto.pk ` al nombre ` gasto_origen_id `. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 51 | ` # El gasto original debe conservarse. ` | Comentario que describe ` El gasto original debe conservarse. `. |
| 52 | ` self.gasto.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 54 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 55 | ` self.gasto.monto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 56 | ` Decimal("3000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
