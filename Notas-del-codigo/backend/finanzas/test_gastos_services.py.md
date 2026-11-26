# backend/finanzas/test_gastos_services.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/finanzas/test_gastos_services.py)

146 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 8 | ` from finanzas.modelos_gastos import ( ` | Importa ` CategoriaGasto, GastoOperativo, DistribucionGasto ` desde ` finanzas.modelos_gastos `. |
| 9 | ` CategoriaGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 10 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 11 | ` DistribucionGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 12 | ` ) ` | Delimita la estructura de la instrucción de la línea 8. |
| 14 | ` from finanzas.services.gastos_services import ( ` | Importa ` DistribucionGastoEntrada, registrar_gasto_operativo, reemplazar_distribuciones_gasto, obtener_resumen_gasto ` desde ` finanzas.services.gastos_services `. |
| 15 | ` DistribucionGastoEntrada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` registrar_gasto_operativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` reemplazar_distribuciones_gasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` obtener_resumen_gasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 22 | ` class PruebasServicioGastos(TestCase): ` | Define la clase ` PruebasServicioGastos ` que hereda de ` TestCase `. |
| 24 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 25 | ` self.categoria = CategoriaGasto.objects.create( ` | Asigna el resultado de ` CategoriaGasto.objects.create ` a ` self.categoria `. |
| 26 | ` nombre="Alimentación", ` | Asigna o pasa ` "Alimentación" ` al nombre ` nombre `. |
| 27 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 30 | ` def registrar(self, **cambios): ` | Define la función ` registrar ` con los parámetros ` self `. |
| 31 | ` datos = { ` | Asigna ` {'categoria_id': self.categoria.id, 'fecha_gasto': date(2026, 11, 4), 'concepto': 'Compra de alimento', 'monto': '800.00', 'distribuci… ` a ` datos `. |
| 32 | ` "categoria_id": self.categoria.id, ` | Especifica el valor o tipo de ` categoria_id ` mediante ` self.categoria.id `. |
| 33 | ` "fecha_gasto": date(2026, 11, 4), ` | Especifica el valor o tipo de ` fecha_gasto ` mediante ` date(2026, 11, 4) `. |
| 34 | ` "concepto": "Compra de alimento", ` | Especifica el valor o tipo de ` concepto ` mediante ` "Compra de alimento" `. |
| 35 | ` "monto": "800.00", ` | Especifica el valor o tipo de ` monto ` mediante ` "800.00" `. |
| 36 | ` "distribuciones": [], ` | Especifica el valor o tipo de ` distribuciones ` mediante ` [] `. |
| 37 | ` } ` | Delimita la estructura de la instrucción de la línea 31. |
| 39 | ` datos.update(cambios) ` | Actualiza los campos indicados. |
| 41 | ` return registrar_gasto_operativo(**datos) ` | Devuelve ` registrar_gasto_operativo(**datos) ` al llamador. |
| 43 | ` def test_registrar_gasto(self): ` | Define la función ` test_registrar_gasto ` con los parámetros ` self `. |
| 44 | ` gasto = self.registrar() ` | Asigna ` self.registrar() ` a ` gasto `. |
| 46 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 47 | ` gasto.monto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 48 | ` Decimal("800.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 51 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 52 | ` GastoOperativo.objects.count(), ` | Cuenta los elementos que coinciden. |
| 53 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 56 | ` def test_resumen_sin_distribuciones(self): ` | Define la función ` test_resumen_sin_distribuciones ` con los parámetros ` self `. |
| 57 | ` gasto = self.registrar() ` | Asigna ` self.registrar() ` a ` gasto `. |
| 59 | ` resumen = obtener_resumen_gasto(gasto.id) ` | Asigna ` obtener_resumen_gasto(gasto.id) ` a ` resumen `. |
| 61 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 62 | ` resumen["monto_asignado"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 63 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 66 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 67 | ` resumen["monto_sin_asignar"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 68 | ` Decimal("800.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 66. |
| 71 | ` def test_rechazar_monto_cero(self): ` | Define la función ` test_rechazar_monto_cero ` con los parámetros ` self `. |
| 72 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 73 | ` self.registrar(monto="0.00") ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 75 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 76 | ` GastoOperativo.objects.count(), ` | Cuenta los elementos que coinciden. |
| 77 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 80 | ` def test_rechazar_categoria_inactiva(self): ` | Define la función ` test_rechazar_categoria_inactiva ` con los parámetros ` self `. |
| 81 | ` self.categoria.activo = False ` | Asigna ` False ` a ` self.categoria.activo `. |
| 82 | ` self.categoria.save() ` | Guarda los cambios de la instancia. |
| 84 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 85 | ` self.registrar() ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 87 | ` def test_rechazar_distribucion_excesiva(self): ` | Define la función ` test_rechazar_distribucion_excesiva ` con los parámetros ` self `. |
| 88 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 89 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 90 | ` distribuciones=[ ` | Asigna o pasa ` [ ` al nombre ` distribuciones `. |
| 91 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 92 | ` ganado_id=999999, ` | Asigna o pasa ` 999999 ` al nombre ` ganado_id `. |
| 93 | ` monto_asignado="900.00", ` | Asigna o pasa ` "900.00" ` al nombre ` monto_asignado `. |
| 94 | ` ) ` | Delimita la estructura de la instrucción de la línea 89. |
| 95 | ` ] ` | Delimita la estructura de la instrucción de la línea 89. |
| 96 | ` ) ` | Delimita la estructura de la instrucción de la línea 89. |
| 98 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 99 | ` GastoOperativo.objects.count(), ` | Cuenta los elementos que coinciden. |
| 100 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 98. |
| 103 | ` def test_rechazar_destino_inexistente(self): ` | Define la función ` test_rechazar_destino_inexistente ` con los parámetros ` self `. |
| 104 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 105 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 106 | ` distribuciones=[ ` | Asigna o pasa ` [ ` al nombre ` distribuciones `. |
| 107 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 108 | ` lote_id=999999, ` | Asigna o pasa ` 999999 ` al nombre ` lote_id `. |
| 109 | ` monto_asignado="300.00", ` | Asigna o pasa ` "300.00" ` al nombre ` monto_asignado `. |
| 110 | ` ) ` | Delimita la estructura de la instrucción de la línea 105. |
| 111 | ` ] ` | Delimita la estructura de la instrucción de la línea 105. |
| 112 | ` ) ` | Delimita la estructura de la instrucción de la línea 105. |
| 114 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 115 | ` GastoOperativo.objects.count(), ` | Cuenta los elementos que coinciden. |
| 116 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 117 | ` ) ` | Delimita la estructura de la instrucción de la línea 114. |
| 119 | ` def test_rechazar_dos_destinos_en_una_fila(self): ` | Define la función ` test_rechazar_dos_destinos_en_una_fila ` con los parámetros ` self `. |
| 120 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 121 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 122 | ` distribuciones=[ ` | Asigna o pasa ` [ ` al nombre ` distribuciones `. |
| 123 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 124 | ` ganado_id=1, ` | Asigna o pasa ` 1 ` al nombre ` ganado_id `. |
| 125 | ` lote_id=1, ` | Asigna o pasa ` 1 ` al nombre ` lote_id `. |
| 126 | ` monto_asignado="100.00", ` | Asigna o pasa ` "100.00" ` al nombre ` monto_asignado `. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 121. |
| 128 | ` ] ` | Delimita la estructura de la instrucción de la línea 121. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 121. |
| 131 | ` def test_rechazar_destinos_duplicados(self): ` | Define la función ` test_rechazar_destinos_duplicados ` con los parámetros ` self `. |
| 132 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 133 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 134 | ` distribuciones=[ ` | Asigna o pasa ` [ ` al nombre ` distribuciones `. |
| 135 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 136 | ` lote_id=1, ` | Asigna o pasa ` 1 ` al nombre ` lote_id `. |
| 137 | ` monto_asignado="100.00", ` | Asigna o pasa ` "100.00" ` al nombre ` monto_asignado `. |
| 138 | ` ), ` | Delimita la estructura de la instrucción de la línea 133. |
| 139 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 140 | ` lote_id=1, ` | Asigna o pasa ` 1 ` al nombre ` lote_id `. |
| 141 | ` monto_asignado="150.00", ` | Asigna o pasa ` "150.00" ` al nombre ` monto_asignado `. |
| 142 | ` ), ` | Delimita la estructura de la instrucción de la línea 133. |
| 143 | ` ] ` | Delimita la estructura de la instrucción de la línea 133. |
| 144 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 146 | ` def test_reemplazar_por_lista_vacia(self): ` | Define la función ` test_reemplazar_por_lista_vacia ` con los parámetros ` self `. |
| 147 | ` gasto = self.registrar() ` | Asigna ` self.registrar() ` a ` gasto `. |
| 149 | ` reemplazar_distribuciones_gasto( ` | Invoca ` reemplazar_distribuciones_gasto ` con los argumentos indicados. |
| 150 | ` gasto_id=gasto.id, ` | Asigna o pasa ` gasto.id ` al nombre ` gasto_id `. |
| 151 | ` distribuciones=[], ` | Asigna o pasa ` [] ` al nombre ` distribuciones `. |
| 152 | ` ) ` | Delimita la estructura de la instrucción de la línea 149. |
| 154 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 155 | ` DistribucionGasto.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 156 | ` gasto=gasto ` | Asigna o pasa ` gasto ` al nombre ` gasto `. |
| 157 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 158 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 154. |
| 159 | ` ) ` | Delimita la estructura de la instrucción de la línea 154. |
| 161 | ` def test_reemplazo_fallido_no_borra_datos(self): ` | Define la función ` test_reemplazo_fallido_no_borra_datos ` con los parámetros ` self `. |
| 162 | ` gasto = self.registrar() ` | Asigna ` self.registrar() ` a ` gasto `. |
| 164 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 165 | ` reemplazar_distribuciones_gasto( ` | Invoca ` reemplazar_distribuciones_gasto ` con los argumentos indicados. |
| 166 | ` gasto_id=gasto.id, ` | Asigna o pasa ` gasto.id ` al nombre ` gasto_id `. |
| 167 | ` distribuciones=[ ` | Asigna o pasa ` [ ` al nombre ` distribuciones `. |
| 168 | ` DistribucionGastoEntrada( ` | Invoca ` DistribucionGastoEntrada ` con los argumentos indicados. |
| 169 | ` lote_id=999999, ` | Asigna o pasa ` 999999 ` al nombre ` lote_id `. |
| 170 | ` monto_asignado="300.00", ` | Asigna o pasa ` "300.00" ` al nombre ` monto_asignado `. |
| 171 | ` ) ` | Delimita la estructura de la instrucción de la línea 165. |
| 172 | ` ], ` | Delimita la estructura de la instrucción de la línea 165. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 165. |
| 175 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 176 | ` GastoOperativo.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 177 | ` pk=gasto.id ` | Asigna o pasa ` gasto.id ` al nombre ` pk `. |
| 178 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 179 | ` ) ` | Delimita la estructura de la instrucción de la línea 175. |
