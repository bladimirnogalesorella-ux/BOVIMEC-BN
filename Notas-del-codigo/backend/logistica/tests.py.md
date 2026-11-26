# backend/logistica/tests.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/logistica/tests.py)

131 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 3 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 4 | ` from django.db.models.deletion import ProtectedError ` | Importa ` ProtectedError ` desde ` django.db.models.deletion `. |
| 5 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 6 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 8 | ` from .models import Ruta, Transporte, CostoTransporte ` | Importa ` Ruta, Transporte, CostoTransporte ` desde ` .models `. |
| 11 | ` class RutaTests(TestCase): ` | Define la clase ` RutaTests ` que hereda de ` TestCase `. |
| 13 | ` def test_crear_ruta_valida(self): ` | Define la función ` test_crear_ruta_valida ` con los parámetros ` self `. |
| 14 | ` ruta = Ruta.objects.create( ` | Asigna el resultado de ` Ruta.objects.create ` a ` ruta `. |
| 15 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 16 | ` destino="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` destino `. |
| 17 | ` distancia_km=Decimal("240.50"), ` | Asigna o pasa ` Decimal("240.50") ` al nombre ` distancia_km `. |
| 18 | ` estado="ACTIVA", ` | Asigna o pasa ` "ACTIVA" ` al nombre ` estado `. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 21 | ` self.assertEqual(ruta.origen, "Vallegrande") ` | Verifica que ambos valores sean iguales. |
| 22 | ` self.assertEqual(ruta.destino, "Santa Cruz") ` | Verifica que ambos valores sean iguales. |
| 23 | ` self.assertEqual(ruta.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 25 | ` def test_permitir_rutas_alternativas(self): ` | Define la función ` test_permitir_rutas_alternativas ` con los parámetros ` self `. |
| 26 | ` Ruta.objects.create( ` | Crea una instancia con los valores indicados. |
| 27 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 28 | ` destino="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` destino `. |
| 29 | ` distancia_km=Decimal("240.00"), ` | Asigna o pasa ` Decimal("240.00") ` al nombre ` distancia_km `. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 26. |
| 32 | ` Ruta.objects.create( ` | Crea una instancia con los valores indicados. |
| 33 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 34 | ` destino="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` destino `. |
| 35 | ` distancia_km=Decimal("270.00"), ` | Asigna o pasa ` Decimal("270.00") ` al nombre ` distancia_km `. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 38 | ` self.assertEqual(Ruta.objects.count(), 2) ` | Verifica que ambos valores sean iguales. |
| 40 | ` def test_rechazar_distancia_negativa(self): ` | Define la función ` test_rechazar_distancia_negativa ` con los parámetros ` self `. |
| 41 | ` ruta = Ruta( ` | Asigna el resultado de ` Ruta ` a ` ruta `. |
| 42 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 43 | ` destino="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` destino `. |
| 44 | ` distancia_km=Decimal("-10.00"), ` | Asigna o pasa ` Decimal("-10.00") ` al nombre ` distancia_km `. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 47 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 48 | ` ruta.full_clean() ` | Ejecuta la validación del modelo. |
| 50 | ` def test_rechazar_origen_igual_destino(self): ` | Define la función ` test_rechazar_origen_igual_destino ` con los parámetros ` self `. |
| 51 | ` ruta = Ruta( ` | Asigna el resultado de ` Ruta ` a ` ruta `. |
| 52 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 53 | ` destino="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` destino `. |
| 54 | ` distancia_km=Decimal("10.00"), ` | Asigna o pasa ` Decimal("10.00") ` al nombre ` distancia_km `. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 57 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 58 | ` ruta.full_clean() ` | Ejecuta la validación del modelo. |
| 61 | ` class TransporteTests(TestCase): ` | Define la clase ` TransporteTests ` que hereda de ` TestCase `. |
| 63 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 64 | ` self.ruta = Ruta.objects.create( ` | Asigna el resultado de ` Ruta.objects.create ` a ` self.ruta `. |
| 65 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 66 | ` destino="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` destino `. |
| 67 | ` distancia_km=Decimal("240.00"), ` | Asigna o pasa ` Decimal("240.00") ` al nombre ` distancia_km `. |
| 68 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 70 | ` def test_crear_transporte(self): ` | Define la función ` test_crear_transporte ` con los parámetros ` self `. |
| 71 | ` transporte = Transporte.objects.create( ` | Asigna el resultado de ` Transporte.objects.create ` a ` transporte `. |
| 72 | ` ruta=self.ruta, ` | Asigna o pasa ` self.ruta ` al nombre ` ruta `. |
| 73 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 74 | ` conductor="Juan Pérez", ` | Asigna o pasa ` "Juan Pérez" ` al nombre ` conductor `. |
| 75 | ` transportista="Transporte Ganadero", ` | Asigna o pasa ` "Transporte Ganadero" ` al nombre ` transportista `. |
| 76 | ` estado="PROGRAMADO", ` | Asigna o pasa ` "PROGRAMADO" ` al nombre ` estado `. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 71. |
| 79 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 80 | ` transporte.ruta_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 81 | ` self.ruta.id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 84 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 85 | ` transporte.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` "PROGRAMADO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 89 | ` def test_rechazar_estado_invalido(self): ` | Define la función ` test_rechazar_estado_invalido ` con los parámetros ` self `. |
| 90 | ` transporte = Transporte( ` | Asigna el resultado de ` Transporte ` a ` transporte `. |
| 91 | ` ruta=self.ruta, ` | Asigna o pasa ` self.ruta ` al nombre ` ruta `. |
| 92 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 93 | ` conductor="Juan Pérez", ` | Asigna o pasa ` "Juan Pérez" ` al nombre ` conductor `. |
| 94 | ` transportista="Transporte Ganadero", ` | Asigna o pasa ` "Transporte Ganadero" ` al nombre ` transportista `. |
| 95 | ` estado="DESCONOCIDO", ` | Asigna o pasa ` "DESCONOCIDO" ` al nombre ` estado `. |
| 96 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 98 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 99 | ` transporte.full_clean() ` | Ejecuta la validación del modelo. |
| 101 | ` def test_proteger_ruta_con_transportes(self): ` | Define la función ` test_proteger_ruta_con_transportes ` con los parámetros ` self `. |
| 102 | ` Transporte.objects.create( ` | Crea una instancia con los valores indicados. |
| 103 | ` ruta=self.ruta, ` | Asigna o pasa ` self.ruta ` al nombre ` ruta `. |
| 104 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 105 | ` conductor="Juan Pérez", ` | Asigna o pasa ` "Juan Pérez" ` al nombre ` conductor `. |
| 106 | ` transportista="Transporte Ganadero", ` | Asigna o pasa ` "Transporte Ganadero" ` al nombre ` transportista `. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 109 | ` with self.assertRaises(ProtectedError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ProtectedError) `. |
| 110 | ` self.ruta.delete() ` | Elimina el registro o elemento indicado. |
| 113 | ` class CostoTransporteTests(TestCase): ` | Define la clase ` CostoTransporteTests ` que hereda de ` TestCase `. |
| 115 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 116 | ` ruta = Ruta.objects.create( ` | Asigna el resultado de ` Ruta.objects.create ` a ` ruta `. |
| 117 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 118 | ` destino="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` destino `. |
| 119 | ` distancia_km=Decimal("240.00"), ` | Asigna o pasa ` Decimal("240.00") ` al nombre ` distancia_km `. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 116. |
| 122 | ` self.transporte = Transporte.objects.create( ` | Asigna el resultado de ` Transporte.objects.create ` a ` self.transporte `. |
| 123 | ` ruta=ruta, ` | Asigna o pasa ` ruta ` al nombre ` ruta `. |
| 124 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 125 | ` conductor="Juan Pérez", ` | Asigna o pasa ` "Juan Pérez" ` al nombre ` conductor `. |
| 126 | ` transportista="Transporte Ganadero", ` | Asigna o pasa ` "Transporte Ganadero" ` al nombre ` transportista `. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 129 | ` def test_registrar_costo(self): ` | Define la función ` test_registrar_costo ` con los parámetros ` self `. |
| 130 | ` costo = CostoTransporte.objects.create( ` | Asigna el resultado de ` CostoTransporte.objects.create ` a ` costo `. |
| 131 | ` transporte=self.transporte, ` | Asigna o pasa ` self.transporte ` al nombre ` transporte `. |
| 132 | ` tipo_costo="COMBUSTIBLE", ` | Asigna o pasa ` "COMBUSTIBLE" ` al nombre ` tipo_costo `. |
| 133 | ` descripcion="Diésel del viaje", ` | Asigna o pasa ` "Diésel del viaje" ` al nombre ` descripcion `. |
| 134 | ` monto=Decimal("350.00"), ` | Asigna o pasa ` Decimal("350.00") ` al nombre ` monto `. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 137 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 138 | ` costo.monto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 139 | ` Decimal("350.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 137. |
| 142 | ` def test_rechazar_costo_negativo(self): ` | Define la función ` test_rechazar_costo_negativo ` con los parámetros ` self `. |
| 143 | ` costo = CostoTransporte( ` | Asigna el resultado de ` CostoTransporte ` a ` costo `. |
| 144 | ` transporte=self.transporte, ` | Asigna o pasa ` self.transporte ` al nombre ` transporte `. |
| 145 | ` tipo_costo="COMBUSTIBLE", ` | Asigna o pasa ` "COMBUSTIBLE" ` al nombre ` tipo_costo `. |
| 146 | ` monto=Decimal("-50.00"), ` | Asigna o pasa ` Decimal("-50.00") ` al nombre ` monto `. |
| 147 | ` ) ` | Delimita la estructura de la instrucción de la línea 143. |
| 149 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 150 | ` costo.full_clean() ` | Ejecuta la validación del modelo. |
| 152 | ` def test_aceptar_costo_cero(self): ` | Define la función ` test_aceptar_costo_cero ` con los parámetros ` self `. |
| 153 | ` costo = CostoTransporte( ` | Asigna el resultado de ` CostoTransporte ` a ` costo `. |
| 154 | ` transporte=self.transporte, ` | Asigna o pasa ` self.transporte ` al nombre ` transporte `. |
| 155 | ` tipo_costo="OTRO", ` | Asigna o pasa ` "OTRO" ` al nombre ` tipo_costo `. |
| 156 | ` monto=Decimal("0.00"), ` | Asigna o pasa ` Decimal("0.00") ` al nombre ` monto `. |
| 157 | ` ) ` | Delimita la estructura de la instrucción de la línea 153. |
| 159 | ` costo.full_clean() ` | Ejecuta la validación del modelo. |
| 160 | ` costo.save() ` | Guarda los cambios de la instancia. |
| 162 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 163 | ` costo.monto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 164 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 165 | ` ) ` | Delimita la estructura de la instrucción de la línea 162. |
