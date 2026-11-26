# backend/logistica/test_costos_services.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/logistica/test_costos_services.py)

179 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 6 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 8 | ` from logistica.models import ( ` | Importa ` Ruta, Transporte, CostoTransporte ` desde ` logistica.models `. |
| 9 | ` Ruta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 10 | ` Transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 11 | ` CostoTransporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 12 | ` ) ` | Delimita la estructura de la instrucción de la línea 8. |
| 14 | ` from logistica.costos_services import ( ` | Importa ` registrar_costo_transporte, listar_costos_transporte, calcular_total_costos ` desde ` logistica.costos_services `. |
| 15 | ` registrar_costo_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` listar_costos_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` calcular_total_costos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 21 | ` class CostosTransporteTests(TestCase): ` | Define la clase ` CostosTransporteTests ` que hereda de ` TestCase `. |
| 23 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 24 | ` # Crear una ruta de prueba ` | Comentario que describe ` Crear una ruta de prueba `. |
| 25 | ` self.ruta = Ruta.objects.create( ` | Asigna el resultado de ` Ruta.objects.create ` a ` self.ruta `. |
| 26 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 27 | ` destino="Cochabamba", ` | Asigna o pasa ` "Cochabamba" ` al nombre ` destino `. |
| 28 | ` distancia_km=Decimal("250.00"), ` | Asigna o pasa ` Decimal("250.00") ` al nombre ` distancia_km `. |
| 29 | ` estado="ACTIVA", ` | Asigna o pasa ` "ACTIVA" ` al nombre ` estado `. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 32 | ` # Crear un transporte de prueba ` | Comentario que describe ` Crear un transporte de prueba `. |
| 33 | ` self.transporte = Transporte.objects.create( ` | Asigna el resultado de ` Transporte.objects.create ` a ` self.transporte `. |
| 34 | ` ruta=self.ruta, ` | Asigna o pasa ` self.ruta ` al nombre ` ruta `. |
| 35 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 36 | ` conductor="Juan Perez", ` | Asigna o pasa ` "Juan Perez" ` al nombre ` conductor `. |
| 37 | ` transportista="Transportes VM", ` | Asigna o pasa ` "Transportes VM" ` al nombre ` transportista `. |
| 38 | ` estado="PROGRAMADO", ` | Asigna o pasa ` "PROGRAMADO" ` al nombre ` estado `. |
| 39 | ` ) ` | Delimita la estructura de la instrucción de la línea 33. |
| 41 | ` def test_registrar_combustible(self): ` | Define la función ` test_registrar_combustible ` con los parámetros ` self `. |
| 42 | ` costo = registrar_costo_transporte( ` | Asigna el resultado de ` registrar_costo_transporte ` a ` costo `. |
| 43 | ` transporte_id=self.transporte.id, ` | Asigna o pasa ` self.transporte.id ` al nombre ` transporte_id `. |
| 44 | ` tipo_costo="COMBUSTIBLE", ` | Asigna o pasa ` "COMBUSTIBLE" ` al nombre ` tipo_costo `. |
| 45 | ` monto="250.50", ` | Asigna o pasa ` "250.50" ` al nombre ` monto `. |
| 46 | ` descripcion="Compra de diesel", ` | Asigna o pasa ` "Compra de diesel" ` al nombre ` descripcion `. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 49 | ` self.assertEqual(costo.tipo_costo, "COMBUSTIBLE") ` | Verifica que ambos valores sean iguales. |
| 50 | ` self.assertEqual(costo.monto, Decimal("250.50")) ` | Verifica que ambos valores sean iguales. |
| 51 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 52 | ` CostoTransporte.objects.count(), ` | Cuenta los elementos que coinciden. |
| 53 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 56 | ` def test_registrar_peaje(self): ` | Define la función ` test_registrar_peaje ` con los parámetros ` self `. |
| 57 | ` costo = registrar_costo_transporte( ` | Asigna el resultado de ` registrar_costo_transporte ` a ` costo `. |
| 58 | ` transporte_id=self.transporte.id, ` | Asigna o pasa ` self.transporte.id ` al nombre ` transporte_id `. |
| 59 | ` tipo_costo="PEAJE", ` | Asigna o pasa ` "PEAJE" ` al nombre ` tipo_costo `. |
| 60 | ` monto="25.00", ` | Asigna o pasa ` "25.00" ` al nombre ` monto `. |
| 61 | ` descripcion="Peaje de carretera", ` | Asigna o pasa ` "Peaje de carretera" ` al nombre ` descripcion `. |
| 62 | ` ) ` | Delimita la estructura de la instrucción de la línea 57. |
| 64 | ` self.assertEqual(costo.tipo_costo, "PEAJE") ` | Verifica que ambos valores sean iguales. |
| 66 | ` def test_registrar_viatico(self): ` | Define la función ` test_registrar_viatico ` con los parámetros ` self `. |
| 67 | ` costo = registrar_costo_transporte( ` | Asigna el resultado de ` registrar_costo_transporte ` a ` costo `. |
| 68 | ` transporte_id=self.transporte.id, ` | Asigna o pasa ` self.transporte.id ` al nombre ` transporte_id `. |
| 69 | ` tipo_costo="VIATICO", ` | Asigna o pasa ` "VIATICO" ` al nombre ` tipo_costo `. |
| 70 | ` monto="80.00", ` | Asigna o pasa ` "80.00" ` al nombre ` monto `. |
| 71 | ` descripcion="Alimentacion del conductor", ` | Asigna o pasa ` "Alimentacion del conductor" ` al nombre ` descripcion `. |
| 72 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 74 | ` self.assertEqual(costo.tipo_costo, "VIATICO") ` | Verifica que ambos valores sean iguales. |
| 76 | ` def test_registrar_otro_costo(self): ` | Define la función ` test_registrar_otro_costo ` con los parámetros ` self `. |
| 77 | ` costo = registrar_costo_transporte( ` | Asigna el resultado de ` registrar_costo_transporte ` a ` costo `. |
| 78 | ` transporte_id=self.transporte.id, ` | Asigna o pasa ` self.transporte.id ` al nombre ` transporte_id `. |
| 79 | ` tipo_costo="OTRO", ` | Asigna o pasa ` "OTRO" ` al nombre ` tipo_costo `. |
| 80 | ` monto="40.00", ` | Asigna o pasa ` "40.00" ` al nombre ` monto `. |
| 81 | ` descripcion="Gasto adicional", ` | Asigna o pasa ` "Gasto adicional" ` al nombre ` descripcion `. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 84 | ` self.assertEqual(costo.tipo_costo, "OTRO") ` | Verifica que ambos valores sean iguales. |
| 86 | ` def test_calcular_total_de_costos(self): ` | Define la función ` test_calcular_total_de_costos ` con los parámetros ` self `. |
| 87 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 88 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` "COMBUSTIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 90 | ` "250.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 91 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 93 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 94 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` "PEAJE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 96 | ` "25.50", ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 97 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 99 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 100 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 101 | ` "VIATICO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 102 | ` "80.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 99. |
| 105 | ` total = calcular_total_costos( ` | Asigna el resultado de ` calcular_total_costos ` a ` total `. |
| 106 | ` self.transporte.id ` | Aporta un valor o parte de la instrucción iniciada en la línea 105. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 105. |
| 109 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 110 | ` total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 111 | ` Decimal("355.50"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 112 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 114 | ` def test_total_sin_costos(self): ` | Define la función ` test_total_sin_costos ` con los parámetros ` self `. |
| 115 | ` total = calcular_total_costos( ` | Asigna el resultado de ` calcular_total_costos ` a ` total `. |
| 116 | ` self.transporte.id ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 117 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 119 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 120 | ` total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 121 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 119. |
| 124 | ` def test_rechazar_monto_negativo(self): ` | Define la función ` test_rechazar_monto_negativo ` con los parámetros ` self `. |
| 125 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 126 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 127 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 128 | ` "COMBUSTIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 129 | ` "-50.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 132 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 133 | ` CostoTransporte.objects.count(), ` | Cuenta los elementos que coinciden. |
| 134 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 132. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 132. |
| 137 | ` def test_rechazar_monto_invalido(self): ` | Define la función ` test_rechazar_monto_invalido ` con los parámetros ` self `. |
| 138 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 139 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 140 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 139. |
| 141 | ` "PEAJE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 139. |
| 142 | ` "abc", ` | Aporta un valor o parte de la instrucción iniciada en la línea 139. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 139. |
| 145 | ` def test_rechazar_mas_de_dos_decimales(self): ` | Define la función ` test_rechazar_mas_de_dos_decimales ` con los parámetros ` self `. |
| 146 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 147 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 148 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 149 | ` "PEAJE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 150 | ` "10.123", ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 151 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 153 | ` def test_rechazar_tipo_invalido(self): ` | Define la función ` test_rechazar_tipo_invalido ` con los parámetros ` self `. |
| 154 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 155 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 156 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 157 | ` "ALIMENTOS", ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 158 | ` "50.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 159 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 161 | ` def test_rechazar_transporte_inexistente(self): ` | Define la función ` test_rechazar_transporte_inexistente ` con los parámetros ` self `. |
| 162 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 163 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 164 | ` 999999, ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 165 | ` "COMBUSTIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 166 | ` "100.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 163. |
| 167 | ` ) ` | Delimita la estructura de la instrucción de la línea 163. |
| 169 | ` def test_listar_costos(self): ` | Define la función ` test_listar_costos ` con los parámetros ` self `. |
| 170 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 171 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 172 | ` "COMBUSTIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 173 | ` "200.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 174 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 176 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 177 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 178 | ` "PEAJE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 179 | ` "20.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 180 | ` ) ` | Delimita la estructura de la instrucción de la línea 176. |
| 182 | ` costos = listar_costos_transporte( ` | Asigna el resultado de ` listar_costos_transporte ` a ` costos `. |
| 183 | ` self.transporte.id ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 184 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 186 | ` self.assertEqual(costos.count(), 2) ` | Verifica que ambos valores sean iguales. |
| 188 | ` def test_separar_costos_por_transporte(self): ` | Define la función ` test_separar_costos_por_transporte ` con los parámetros ` self `. |
| 189 | ` otro_transporte = Transporte.objects.create( ` | Asigna el resultado de ` Transporte.objects.create ` a ` otro_transporte `. |
| 190 | ` ruta=self.ruta, ` | Asigna o pasa ` self.ruta ` al nombre ` ruta `. |
| 191 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 192 | ` conductor="Pedro", ` | Asigna o pasa ` "Pedro" ` al nombre ` conductor `. |
| 193 | ` transportista="Transportes del Sur", ` | Asigna o pasa ` "Transportes del Sur" ` al nombre ` transportista `. |
| 194 | ` estado="PROGRAMADO", ` | Asigna o pasa ` "PROGRAMADO" ` al nombre ` estado `. |
| 195 | ` ) ` | Delimita la estructura de la instrucción de la línea 189. |
| 197 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 198 | ` self.transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 199 | ` "COMBUSTIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 200 | ` "100.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 201 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 203 | ` registrar_costo_transporte( ` | Invoca ` registrar_costo_transporte ` con los argumentos indicados. |
| 204 | ` otro_transporte.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 205 | ` "PEAJE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 206 | ` "30.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 207 | ` ) ` | Delimita la estructura de la instrucción de la línea 203. |
| 209 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 210 | ` calcular_total_costos(self.transporte.id), ` | Invoca ` calcular_total_costos ` con los argumentos indicados. |
| 211 | ` Decimal("100.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 212 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 214 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 215 | ` calcular_total_costos(otro_transporte.id), ` | Invoca ` calcular_total_costos ` con los argumentos indicados. |
| 216 | ` Decimal("30.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 214. |
