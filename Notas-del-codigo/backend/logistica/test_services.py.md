# backend/logistica/test_services.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/logistica/test_services.py)

107 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 3 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 4 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 6 | ` from logistica.models import Ruta ` | Importa ` Ruta ` desde ` logistica.models `. |
| 7 | ` from logistica.services import ( ` | Importa ` listar_rutas, registrar_ruta, actualizar_ruta ` desde ` logistica.services `. |
| 8 | ` listar_rutas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` registrar_ruta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` actualizar_ruta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 7. |
| 14 | ` class ServiciosRutasTests(TestCase): ` | Define la clase ` ServiciosRutasTests ` que hereda de ` TestCase `. |
| 16 | ` def test_registrar_ruta_correctamente(self): ` | Define la función ` test_registrar_ruta_correctamente ` con los parámetros ` self `. |
| 17 | ` ruta = registrar_ruta( ` | Asigna el resultado de ` registrar_ruta ` a ` ruta `. |
| 18 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 19 | ` destino="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` destino `. |
| 20 | ` distancia_km="240.50", ` | Asigna o pasa ` "240.50" ` al nombre ` distancia_km `. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 17. |
| 23 | ` self.assertEqual(ruta.origen, "Vallegrande") ` | Verifica que ambos valores sean iguales. |
| 24 | ` self.assertEqual(ruta.destino, "Santa Cruz") ` | Verifica que ambos valores sean iguales. |
| 25 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 26 | ` ruta.distancia_km, ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 27 | ` Decimal("240.50"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 29 | ` self.assertEqual(ruta.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 31 | ` def test_permitir_rutas_alternativas(self): ` | Define la función ` test_permitir_rutas_alternativas ` con los parámetros ` self `. |
| 32 | ` registrar_ruta( ` | Invoca ` registrar_ruta ` con los argumentos indicados. |
| 33 | ` "Vallegrande", ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 34 | ` "Santa Cruz", ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 35 | ` "240.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 38 | ` registrar_ruta( ` | Invoca ` registrar_ruta ` con los argumentos indicados. |
| 39 | ` "Vallegrande", ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 40 | ` "Santa Cruz", ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 41 | ` "270.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 42 | ` ) ` | Delimita la estructura de la instrucción de la línea 38. |
| 44 | ` self.assertEqual(Ruta.objects.count(), 2) ` | Verifica que ambos valores sean iguales. |
| 46 | ` def test_rechazar_origen_y_destino_iguales(self): ` | Define la función ` test_rechazar_origen_y_destino_iguales ` con los parámetros ` self `. |
| 47 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 48 | ` registrar_ruta( ` | Invoca ` registrar_ruta ` con los argumentos indicados. |
| 49 | ` "Vallegrande", ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 50 | ` "vallegrande", ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 51 | ` "10.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 52 | ` ) ` | Delimita la estructura de la instrucción de la línea 48. |
| 54 | ` self.assertEqual(Ruta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 56 | ` def test_rechazar_distancia_invalida(self): ` | Define la función ` test_rechazar_distancia_invalida ` con los parámetros ` self `. |
| 57 | ` for distancia in ["0", "-20", "abc", "NaN"]: ` | Recorre ` ['0', '-20', 'abc', 'NaN'] ` y asigna cada elemento a ` distancia `. |
| 58 | ` with self.subTest(distancia=distancia): ` | Ejecuta el bloque bajo el contexto de ` self.subTest(distancia=distancia) `. |
| 59 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 60 | ` registrar_ruta( ` | Invoca ` registrar_ruta ` con los argumentos indicados. |
| 61 | ` "Vallegrande", ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 62 | ` "Santa Cruz", ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 63 | ` distancia, ` | Aporta un valor o parte de la instrucción iniciada en la línea 60. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 60. |
| 66 | ` self.assertEqual(Ruta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 68 | ` def test_listar_rutas(self): ` | Define la función ` test_listar_rutas ` con los parámetros ` self `. |
| 69 | ` registrar_ruta( ` | Invoca ` registrar_ruta ` con los argumentos indicados. |
| 70 | ` "Vallegrande", ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` "Santa Cruz", ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 72 | ` "240.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 75 | ` registrar_ruta( ` | Invoca ` registrar_ruta ` con los argumentos indicados. |
| 76 | ` "Santa Cruz", ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 77 | ` "Montero", ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 78 | ` "50.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 79 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 81 | ` rutas = listar_rutas() ` | Asigna ` listar_rutas() ` a ` rutas `. |
| 83 | ` self.assertEqual(rutas.count(), 2) ` | Verifica que ambos valores sean iguales. |
| 85 | ` def test_actualizar_ruta(self): ` | Define la función ` test_actualizar_ruta ` con los parámetros ` self `. |
| 86 | ` ruta = registrar_ruta( ` | Asigna el resultado de ` registrar_ruta ` a ` ruta `. |
| 87 | ` "Vallegrande", ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 88 | ` "Santa Cruz", ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 89 | ` "240.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 86. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 92 | ` actualizada = actualizar_ruta( ` | Asigna el resultado de ` actualizar_ruta ` a ` actualizada `. |
| 93 | ` ruta_id=ruta.pk, ` | Asigna o pasa ` ruta.pk ` al nombre ` ruta_id `. |
| 94 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 95 | ` destino="Cochabamba", ` | Asigna o pasa ` "Cochabamba" ` al nombre ` destino `. |
| 96 | ` distancia_km="300.50", ` | Asigna o pasa ` "300.50" ` al nombre ` distancia_km `. |
| 97 | ` estado="INACTIVA", ` | Asigna o pasa ` "INACTIVA" ` al nombre ` estado `. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 92. |
| 100 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 101 | ` actualizada.destino, ` | Aporta un valor o parte de la instrucción iniciada en la línea 100. |
| 102 | ` "Cochabamba", ` | Aporta un valor o parte de la instrucción iniciada en la línea 100. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 100. |
| 104 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 105 | ` actualizada.distancia_km, ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 106 | ` Decimal("300.50"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 104. |
| 108 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 109 | ` actualizada.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 110 | ` "INACTIVA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 111 | ` ) ` | Delimita la estructura de la instrucción de la línea 108. |
| 113 | ` def test_rechazar_estado_invalido(self): ` | Define la función ` test_rechazar_estado_invalido ` con los parámetros ` self `. |
| 114 | ` ruta = registrar_ruta( ` | Asigna el resultado de ` registrar_ruta ` a ` ruta `. |
| 115 | ` "Vallegrande", ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 116 | ` "Santa Cruz", ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 117 | ` "240.00", ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 114. |
| 120 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 121 | ` actualizar_ruta( ` | Invoca ` actualizar_ruta ` con los argumentos indicados. |
| 122 | ` ruta_id=ruta.pk, ` | Asigna o pasa ` ruta.pk ` al nombre ` ruta_id `. |
| 123 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 124 | ` destino="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` destino `. |
| 125 | ` distancia_km="240.00", ` | Asigna o pasa ` "240.00" ` al nombre ` distancia_km `. |
| 126 | ` estado="DESCONOCIDO", ` | Asigna o pasa ` "DESCONOCIDO" ` al nombre ` estado `. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 121. |
| 129 | ` ruta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 131 | ` self.assertEqual(ruta.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
