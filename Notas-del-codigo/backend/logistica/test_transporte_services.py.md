# backend/logistica/test_transporte_services.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/logistica/test_transporte_services.py)

77 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import datetime ` | Importa ` datetime ` desde ` datetime `. |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 6 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 8 | ` from logistica.models import Ruta, Transporte ` | Importa ` Ruta, Transporte ` desde ` logistica.models `. |
| 9 | ` from logistica.transporte_services import ( ` | Importa ` listar_transportes, registrar_transporte ` desde ` logistica.transporte_services `. |
| 10 | ` listar_transportes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` registrar_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 12 | ` ) ` | Delimita la estructura de la instrucción de la línea 9. |
| 15 | ` class TransporteServicesTests(TestCase): ` | Define la clase ` TransporteServicesTests ` que hereda de ` TestCase `. |
| 17 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 18 | ` self.ruta = Ruta.objects.create( ` | Asigna el resultado de ` Ruta.objects.create ` a ` self.ruta `. |
| 19 | ` origen="Vallegrande", ` | Asigna o pasa ` "Vallegrande" ` al nombre ` origen `. |
| 20 | ` destino="Santa Cruz", ` | Asigna o pasa ` "Santa Cruz" ` al nombre ` destino `. |
| 21 | ` distancia_km=Decimal("240.00"), ` | Asigna o pasa ` Decimal("240.00") ` al nombre ` distancia_km `. |
| 22 | ` estado="ACTIVA", ` | Asigna o pasa ` "ACTIVA" ` al nombre ` estado `. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 25 | ` def test_registrar_transporte(self): ` | Define la función ` test_registrar_transporte ` con los parámetros ` self `. |
| 26 | ` fecha = timezone.now() ` | Asigna ` timezone.now() ` a ` fecha `. |
| 28 | ` transporte = registrar_transporte( ` | Asigna el resultado de ` registrar_transporte ` a ` transporte `. |
| 29 | ` ruta_id=self.ruta.pk, ` | Asigna o pasa ` self.ruta.pk ` al nombre ` ruta_id `. |
| 30 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 31 | ` conductor="Juan Pérez", ` | Asigna o pasa ` "Juan Pérez" ` al nombre ` conductor `. |
| 32 | ` transportista="Transportes Bolivia", ` | Asigna o pasa ` "Transportes Bolivia" ` al nombre ` transportista `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 35 | ` self.assertEqual(transporte.ruta_id, self.ruta.pk) ` | Verifica que ambos valores sean iguales. |
| 36 | ` self.assertEqual(transporte.conductor, "Juan Pérez") ` | Verifica que ambos valores sean iguales. |
| 37 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 38 | ` transporte.transportista, ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 39 | ` "Transportes Bolivia", ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 40 | ` ) ` | Delimita la estructura de la instrucción de la línea 37. |
| 41 | ` self.assertEqual(transporte.estado, "PROGRAMADO") ` | Verifica que ambos valores sean iguales. |
| 42 | ` self.assertEqual(Transporte.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 44 | ` def test_rechazar_ruta_inexistente(self): ` | Define la función ` test_rechazar_ruta_inexistente ` con los parámetros ` self `. |
| 45 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 46 | ` registrar_transporte( ` | Invoca ` registrar_transporte ` con los argumentos indicados. |
| 47 | ` ruta_id=999999, ` | Asigna o pasa ` 999999 ` al nombre ` ruta_id `. |
| 48 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 49 | ` conductor="Juan Pérez", ` | Asigna o pasa ` "Juan Pérez" ` al nombre ` conductor `. |
| 50 | ` transportista="Transportes Bolivia", ` | Asigna o pasa ` "Transportes Bolivia" ` al nombre ` transportista `. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 53 | ` self.assertEqual(Transporte.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 55 | ` def test_rechazar_conductor_vacio(self): ` | Define la función ` test_rechazar_conductor_vacio ` con los parámetros ` self `. |
| 56 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 57 | ` registrar_transporte( ` | Invoca ` registrar_transporte ` con los argumentos indicados. |
| 58 | ` ruta_id=self.ruta.pk, ` | Asigna o pasa ` self.ruta.pk ` al nombre ` ruta_id `. |
| 59 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 60 | ` conductor=" ", ` | Asigna o pasa ` " " ` al nombre ` conductor `. |
| 61 | ` transportista="Transportes Bolivia", ` | Asigna o pasa ` "Transportes Bolivia" ` al nombre ` transportista `. |
| 62 | ` ) ` | Delimita la estructura de la instrucción de la línea 57. |
| 64 | ` def test_rechazar_transportista_vacio(self): ` | Define la función ` test_rechazar_transportista_vacio ` con los parámetros ` self `. |
| 65 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 66 | ` registrar_transporte( ` | Invoca ` registrar_transporte ` con los argumentos indicados. |
| 67 | ` ruta_id=self.ruta.pk, ` | Asigna o pasa ` self.ruta.pk ` al nombre ` ruta_id `. |
| 68 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 69 | ` conductor="Juan Pérez", ` | Asigna o pasa ` "Juan Pérez" ` al nombre ` conductor `. |
| 70 | ` transportista="", ` | Asigna o pasa ` "" ` al nombre ` transportista `. |
| 71 | ` ) ` | Delimita la estructura de la instrucción de la línea 66. |
| 73 | ` def test_rechazar_fecha_sin_zona_horaria(self): ` | Define la función ` test_rechazar_fecha_sin_zona_horaria ` con los parámetros ` self `. |
| 74 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 75 | ` registrar_transporte( ` | Invoca ` registrar_transporte ` con los argumentos indicados. |
| 76 | ` ruta_id=self.ruta.pk, ` | Asigna o pasa ` self.ruta.pk ` al nombre ` ruta_id `. |
| 77 | ` fecha=datetime(2026, 10, 26, 14, 0), ` | Asigna o pasa ` datetime(2026, 10, 26, 14, 0) ` al nombre ` fecha `. |
| 78 | ` conductor="Juan Pérez", ` | Asigna o pasa ` "Juan Pérez" ` al nombre ` conductor `. |
| 79 | ` transportista="Transportes Bolivia", ` | Asigna o pasa ` "Transportes Bolivia" ` al nombre ` transportista `. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 82 | ` def test_listar_transportes(self): ` | Define la función ` test_listar_transportes ` con los parámetros ` self `. |
| 83 | ` registrar_transporte( ` | Invoca ` registrar_transporte ` con los argumentos indicados. |
| 84 | ` ruta_id=self.ruta.pk, ` | Asigna o pasa ` self.ruta.pk ` al nombre ` ruta_id `. |
| 85 | ` fecha=timezone.now(), ` | Asigna o pasa ` timezone.now() ` al nombre ` fecha `. |
| 86 | ` conductor="Juan Pérez", ` | Asigna o pasa ` "Juan Pérez" ` al nombre ` conductor `. |
| 87 | ` transportista="Transportes Bolivia", ` | Asigna o pasa ` "Transportes Bolivia" ` al nombre ` transportista `. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 90 | ` transportes = listar_transportes() ` | Asigna ` listar_transportes() ` a ` transportes `. |
| 92 | ` self.assertEqual(transportes.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 93 | ` self.assertEqual(transportes.first().ruta_id, self.ruta.pk) ` | Verifica que ambos valores sean iguales. |
