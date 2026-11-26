# backend/finanzas/test_integracion_adquisiciones_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/finanzas/test_integracion_adquisiciones_v2.py)

162 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from finanzas.services.gastos_services import ( ` | Importa ` DistribucionGastoEntrada ` desde ` finanzas.services.gastos_services `. |
| 5 | ` DistribucionGastoEntrada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4. |
| 6 | ` ) ` | Delimita la estructura de la instrucción de la línea 4. |
| 7 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 8 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 10 | ` from finanzas.models import ( ` | Importa ` CategoriaGasto, CompraCabezasLote, DistribucionGasto, GastoOperativo ` desde ` finanzas.models `. |
| 11 | ` CategoriaGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 12 | ` CompraCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 13 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 14 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 15 | ` ) ` | Delimita la estructura de la instrucción de la línea 10. |
| 17 | ` from finanzas.services.adquisiciones_cabezas_services import ( ` | Importa ` registrar_gasto_y_compra_cabezas ` desde ` finanzas.services.adquisiciones_cabezas_services `. |
| 18 | ` registrar_gasto_y_compra_cabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 17. |
| 22 | ` class IntegracionAdquisicionesV2Tests(TestCase): ` | Define la clase ` IntegracionAdquisicionesV2Tests ` que hereda de ` TestCase `. |
| 24 | ` @classmethod ` | Aplica ` classmethod ` como decorador a ` setUpTestData `. |
| 25 | ` def setUpTestData(cls): ` | Define la función ` setUpTestData ` con los parámetros ` cls `. |
| 26 | ` cls.categoria = CategoriaGasto.objects.create( ` | Asigna el resultado de ` CategoriaGasto.objects.create ` a ` cls.categoria `. |
| 27 | ` nombre="Manejo de ganado", ` | Asigna o pasa ` "Manejo de ganado" ` al nombre ` nombre `. |
| 28 | ` descripcion="Gastos de ganado", ` | Asigna o pasa ` "Gastos de ganado" ` al nombre ` descripcion `. |
| 29 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 26. |
| 32 | ` cls.otra_categoria = CategoriaGasto.objects.create( ` | Asigna el resultado de ` CategoriaGasto.objects.create ` a ` cls.otra_categoria `. |
| 33 | ` nombre="Transporte", ` | Asigna o pasa ` "Transporte" ` al nombre ` nombre `. |
| 34 | ` descripcion="Gastos de transporte", ` | Asigna o pasa ` "Gastos de transporte" ` al nombre ` descripcion `. |
| 35 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 37 | ` def test_compra_adicional_exitosa_y_conciliada(self): ` | Define la función ` test_compra_adicional_exitosa_y_conciliada ` con los parámetros ` self `. |
| 38 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 39 | ` Comprueba la creación conjunta de: ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 40 | ` gasto, distribución y compra colectiva. ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 41 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 43 | ` lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` lote `. |
| 44 | ` nombre="LOTE PRUEBA INTEGRACION", ` | Asigna o pasa ` "LOTE PRUEBA INTEGRACION" ` al nombre ` nombre `. |
| 45 | ` fecha_inicio=date(2026, 11, 1), ` | Asigna o pasa ` date(2026, 11, 1) ` al nombre ` fecha_inicio `. |
| 46 | ` cantidad_inicial=0, ` | Asigna o pasa ` 0 ` al nombre ` cantidad_inicial `. |
| 47 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 50 | ` distribuciones = [ ` | Asigna ` [DistribucionGastoEntrada(lote_id=lote.pk, ganado_id=None, monto_asignado=Decimal('6000.00'))] ` a ` distribuciones `. |
| 51 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 52 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 53 | ` ganado_id=None, ` | Asigna o pasa ` None ` al nombre ` ganado_id `. |
| 54 | ` monto_asignado=Decimal("6000.00"), ` | Asigna o pasa ` Decimal("6000.00") ` al nombre ` monto_asignado `. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 50. |
| 56 | ` ] ` | Delimita la estructura de la instrucción de la línea 50. |
| 58 | ` gasto, compra = registrar_gasto_y_compra_cabezas( ` | Asigna el resultado de ` registrar_gasto_y_compra_cabezas ` a ` (gasto, compra) `. |
| 59 | ` categoria_id=self.categoria.pk, ` | Asigna o pasa ` self.categoria.pk ` al nombre ` categoria_id `. |
| 60 | ` fecha_gasto=date(2026, 11, 23), ` | Asigna o pasa ` date(2026, 11, 23) ` al nombre ` fecha_gasto `. |
| 61 | ` concepto="Compra adicional de prueba", ` | Asigna o pasa ` "Compra adicional de prueba" ` al nombre ` concepto `. |
| 62 | ` monto=Decimal("6000.00"), ` | Asigna o pasa ` Decimal("6000.00") ` al nombre ` monto `. |
| 63 | ` descripcion="Prueba de integración completa", ` | Asigna o pasa ` "Prueba de integración completa" ` al nombre ` descripcion `. |
| 64 | ` distribuciones=distribuciones, ` | Asigna o pasa ` distribuciones ` al nombre ` distribuciones `. |
| 65 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 66 | ` tipo="ADICIONAL", ` | Asigna o pasa ` "ADICIONAL" ` al nombre ` tipo `. |
| 67 | ` cantidad=2, ` | Asigna o pasa ` 2 ` al nombre ` cantidad `. |
| 68 | ` precio_unitario=Decimal("3000.00"), ` | Asigna o pasa ` Decimal("3000.00") ` al nombre ` precio_unitario `. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 71 | ` self.assertEqual(GastoOperativo.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 72 | ` self.assertEqual(DistribucionGasto.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 73 | ` self.assertEqual(CompraCabezasLote.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 75 | ` self.assertEqual(compra.gasto_origen_id, gasto.pk) ` | Verifica que ambos valores sean iguales. |
| 76 | ` self.assertEqual(compra.lote_id, lote.pk) ` | Verifica que ambos valores sean iguales. |
| 77 | ` self.assertEqual(compra.tipo, "ADICIONAL") ` | Verifica que ambos valores sean iguales. |
| 78 | ` self.assertEqual(compra.cantidad, 2) ` | Verifica que ambos valores sean iguales. |
| 79 | ` self.assertEqual(compra.total, Decimal("6000.00")) ` | Verifica que ambos valores sean iguales. |
| 81 | ` distribucion = DistribucionGasto.objects.get( ` | Asigna el resultado de ` DistribucionGasto.objects.get ` a ` distribucion `. |
| 82 | ` gasto_id=gasto.pk ` | Asigna o pasa ` gasto.pk ` al nombre ` gasto_id `. |
| 83 | ` ) ` | Delimita la estructura de la instrucción de la línea 81. |
| 85 | ` self.assertEqual(distribucion.lote_id, lote.pk) ` | Verifica que ambos valores sean iguales. |
| 86 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 87 | ` distribucion.monto_asignado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 88 | ` Decimal("6000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 91 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 92 | ` lote.cantidad_inicial + compra.cantidad, ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 93 | ` 2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 94 | ` ) ` | Delimita la estructura de la instrucción de la línea 91. |
| 96 | ` def test_compra_con_monto_incorrecto_revierte_todo(self): ` | Define la función ` test_compra_con_monto_incorrecto_revierte_todo ` con los parámetros ` self `. |
| 97 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 98 | ` Si el costo de la compra no coincide ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 99 | ` con el gasto, no debe persistir nada. ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 100 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 102 | ` lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` lote `. |
| 103 | ` nombre="LOTE PRUEBA REVERSIÓN", ` | Asigna o pasa ` "LOTE PRUEBA REVERSIÓN" ` al nombre ` nombre `. |
| 104 | ` fecha_inicio=date(2026, 11, 1), ` | Asigna o pasa ` date(2026, 11, 1) ` al nombre ` fecha_inicio `. |
| 105 | ` cantidad_inicial=0, ` | Asigna o pasa ` 0 ` al nombre ` cantidad_inicial `. |
| 106 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 109 | ` distribuciones = [ ` | Asigna ` [DistribucionGastoEntrada(lote_id=lote.pk, ganado_id=None, monto_asignado=Decimal('5000.00'))] ` a ` distribuciones `. |
| 110 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 111 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 112 | ` ganado_id=None, ` | Asigna o pasa ` None ` al nombre ` ganado_id `. |
| 113 | ` monto_asignado=Decimal("5000.00"), ` | Asigna o pasa ` Decimal("5000.00") ` al nombre ` monto_asignado `. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 115 | ` ] ` | Delimita la estructura de la instrucción de la línea 109. |
| 117 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 118 | ` registrar_gasto_y_compra_cabezas( ` | Invoca ` registrar_gasto_y_compra_cabezas ` con los argumentos indicados. |
| 119 | ` categoria_id=self.categoria.pk, ` | Asigna o pasa ` self.categoria.pk ` al nombre ` categoria_id `. |
| 120 | ` fecha_gasto=date(2026, 11, 23), ` | Asigna o pasa ` date(2026, 11, 23) ` al nombre ` fecha_gasto `. |
| 121 | ` concepto="Compra con importe incorrecto", ` | Asigna o pasa ` "Compra con importe incorrecto" ` al nombre ` concepto `. |
| 122 | ` monto=Decimal("5000.00"), ` | Asigna o pasa ` Decimal("5000.00") ` al nombre ` monto `. |
| 123 | ` descripcion="Prueba de reversión", ` | Asigna o pasa ` "Prueba de reversión" ` al nombre ` descripcion `. |
| 124 | ` distribuciones=distribuciones, ` | Asigna o pasa ` distribuciones ` al nombre ` distribuciones `. |
| 125 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 126 | ` tipo="ADICIONAL", ` | Asigna o pasa ` "ADICIONAL" ` al nombre ` tipo `. |
| 127 | ` cantidad=2, ` | Asigna o pasa ` 2 ` al nombre ` cantidad `. |
| 128 | ` precio_unitario=Decimal("3000.00"), ` | Asigna o pasa ` Decimal("3000.00") ` al nombre ` precio_unitario `. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 118. |
| 131 | ` self.comprobar_sin_registros() ` | Invoca ` self.comprobar_sin_registros ` con los argumentos indicados. |
| 132 | ` def registrar(self, categoria_id, lote_id): ` | Define la función ` registrar ` con los parámetros ` self, categoria_id, lote_id `. |
| 133 | ` return registrar_gasto_y_compra_cabezas( ` | Devuelve el resultado de ` registrar_gasto_y_compra_cabezas ` al llamador. |
| 134 | ` categoria_id=categoria_id, ` | Asigna o pasa ` categoria_id ` al nombre ` categoria_id `. |
| 135 | ` fecha_gasto=date(2026, 11, 23), ` | Asigna o pasa ` date(2026, 11, 23) ` al nombre ` fecha_gasto `. |
| 136 | ` concepto="Compra colectiva de prueba", ` | Asigna o pasa ` "Compra colectiva de prueba" ` al nombre ` concepto `. |
| 137 | ` monto=Decimal("3000.00"), ` | Asigna o pasa ` Decimal("3000.00") ` al nombre ` monto `. |
| 138 | ` descripcion="Prueba automatizada", ` | Asigna o pasa ` "Prueba automatizada" ` al nombre ` descripcion `. |
| 139 | ` distribuciones=[], ` | Asigna o pasa ` [] ` al nombre ` distribuciones `. |
| 140 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 141 | ` tipo="ADICIONAL", ` | Asigna o pasa ` "ADICIONAL" ` al nombre ` tipo `. |
| 142 | ` cantidad=1, ` | Asigna o pasa ` 1 ` al nombre ` cantidad `. |
| 143 | ` precio_unitario=Decimal("3000.00"), ` | Asigna o pasa ` Decimal("3000.00") ` al nombre ` precio_unitario `. |
| 144 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 146 | ` def comprobar_sin_registros(self): ` | Define la función ` comprobar_sin_registros ` con los parámetros ` self `. |
| 147 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 148 | ` GastoOperativo.objects.count(), ` | Cuenta los elementos que coinciden. |
| 149 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 152 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 153 | ` DistribucionGasto.objects.count(), ` | Cuenta los elementos que coinciden. |
| 154 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 152. |
| 155 | ` ) ` | Delimita la estructura de la instrucción de la línea 152. |
| 157 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 158 | ` CompraCabezasLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 159 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 160 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 162 | ` def test_lote_inexistente_revierte_gasto(self): ` | Define la función ` test_lote_inexistente_revierte_gasto ` con los parámetros ` self `. |
| 163 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 164 | ` El gasto se intenta guardar primero. ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 165 | ` Como el lote no existe, toda la ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 166 | ` transaccion debe revertirse. ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 167 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 169 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 170 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 171 | ` categoria_id=self.categoria.pk, ` | Asigna o pasa ` self.categoria.pk ` al nombre ` categoria_id `. |
| 172 | ` lote_id=999999999, ` | Asigna o pasa ` 999999999 ` al nombre ` lote_id `. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 175 | ` self.comprobar_sin_registros() ` | Invoca ` self.comprobar_sin_registros ` con los argumentos indicados. |
| 177 | ` def test_categoria_incorrecta_no_registra_compra(self): ` | Define la función ` test_categoria_incorrecta_no_registra_compra ` con los parámetros ` self `. |
| 178 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 179 | ` Una adquisicion no puede utilizar ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 180 | ` una categoria operativa diferente ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 181 | ` de Manejo de ganado. ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 182 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 178. |
| 184 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 185 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 186 | ` categoria_id=self.otra_categoria.pk, ` | Asigna o pasa ` self.otra_categoria.pk ` al nombre ` categoria_id `. |
| 187 | ` lote_id=999999999, ` | Asigna o pasa ` 999999999 ` al nombre ` lote_id `. |
| 188 | ` ) ` | Delimita la estructura de la instrucción de la línea 185. |
| 190 | ` self.comprobar_sin_registros() ` | Invoca ` self.comprobar_sin_registros ` con los argumentos indicados. |
