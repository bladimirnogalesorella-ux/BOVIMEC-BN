# backend/ganado/test_registro_masivo.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/ganado/test_registro_masivo.py)

107 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 3 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 4 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 6 | ` from ganado.models import ( ` | Importa ` Ganado, Lote, MovimientoLote, Raza ` desde ` ganado.models `. |
| 7 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 8 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 9 | ` MovimientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 10 | ` Raza, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 6. |
| 13 | ` from ganado.services_masivo import ( ` | Importa ` registrar_ganado_masivo ` desde ` ganado.services_masivo `. |
| 14 | ` registrar_ganado_masivo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 18 | ` class PruebasRegistroMasivo(TestCase): ` | Define la clase ` PruebasRegistroMasivo ` que hereda de ` TestCase `. |
| 20 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 21 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 23 | ` self.admin = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.admin `. |
| 24 | ` username="admin_masivo", ` | Asigna o pasa ` "admin_masivo" ` al nombre ` username `. |
| 25 | ` email="masivo@example.com", ` | Asigna o pasa ` "masivo@example.com" ` al nombre ` email `. |
| 26 | ` password = [valor omitido], ` | Asigna o pasa ` "ClavePrueba123!" ` al nombre ` password `. |
| 27 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 29 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 30 | ` nombre="Nelore", ` | Asigna o pasa ` "Nelore" ` al nombre ` nombre `. |
| 31 | ` activo=True, ` | Asigna o pasa ` True ` al nombre ` activo `. |
| 32 | ` ) ` | Delimita la estructura de la instrucción de la línea 29. |
| 34 | ` self.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote `. |
| 35 | ` codigo="LOTE-MASIVO-001", ` | Asigna o pasa ` "LOTE-MASIVO-001" ` al nombre ` codigo `. |
| 36 | ` nombre="Lote de prueba masiva", ` | Asigna o pasa ` "Lote de prueba masiva" ` al nombre ` nombre `. |
| 37 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 40 | ` def datos(self, codigo, sexo="MACHO"): ` | Define la función ` datos ` con los parámetros ` self, codigo, sexo `. |
| 41 | ` return { ` | Devuelve ` {'codigo': codigo, 'nombre_identificador': codigo, 'raza_id': self.raza.pk, 'sexo': sexo, 'precio': '5000.00'} ` al llamador. |
| 42 | ` "codigo": codigo, ` | Especifica el valor o tipo de ` codigo ` mediante ` codigo `. |
| 43 | ` "nombre_identificador": codigo, ` | Especifica el valor o tipo de ` nombre_identificador ` mediante ` codigo `. |
| 44 | ` "raza_id": self.raza.pk, ` | Especifica el valor o tipo de ` raza_id ` mediante ` self.raza.pk `. |
| 45 | ` "sexo": sexo, ` | Especifica el valor o tipo de ` sexo ` mediante ` sexo `. |
| 46 | ` "precio": "5000.00", ` | Especifica el valor o tipo de ` precio ` mediante ` "5000.00" `. |
| 47 | ` } ` | Delimita la estructura de la instrucción de la línea 41. |
| 49 | ` def test_registrar_tres_animales(self): ` | Define la función ` test_registrar_tres_animales ` con los parámetros ` self `. |
| 50 | ` registrados = registrar_ganado_masivo( ` | Asigna el resultado de ` registrar_ganado_masivo ` a ` registrados `. |
| 51 | ` lote_id=self.lote.pk, ` | Asigna o pasa ` self.lote.pk ` al nombre ` lote_id `. |
| 52 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 53 | ` self.datos("BOV-M-001"), ` | Invoca ` self.datos ` con los argumentos indicados. |
| 54 | ` self.datos("BOV-M-002"), ` | Invoca ` self.datos ` con los argumentos indicados. |
| 55 | ` self.datos("BOV-M-003"), ` | Invoca ` self.datos ` con los argumentos indicados. |
| 56 | ` ], ` | Delimita la estructura de la instrucción de la línea 50. |
| 57 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 58 | ` ) ` | Delimita la estructura de la instrucción de la línea 50. |
| 60 | ` self.assertEqual(len(registrados), 3) ` | Verifica que ambos valores sean iguales. |
| 62 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 63 | ` Ganado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 64 | ` lote_actual=self.lote ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 65 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 66 | ` 3, ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 69 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 70 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 71 | ` lote_destino=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_destino `. |
| 72 | ` tipo_movimiento="INGRESO", ` | Asigna o pasa ` "INGRESO" ` al nombre ` tipo_movimiento `. |
| 73 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 74 | ` 3, ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 77 | ` def test_revertir_todo_si_falla_un_animal(self): ` | Define la función ` test_revertir_todo_si_falla_un_animal ` con los parámetros ` self `. |
| 78 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 79 | ` registrar_ganado_masivo( ` | Invoca ` registrar_ganado_masivo ` con los argumentos indicados. |
| 80 | ` lote_id=self.lote.pk, ` | Asigna o pasa ` self.lote.pk ` al nombre ` lote_id `. |
| 81 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 82 | ` self.datos("BOV-M-004"), ` | Invoca ` self.datos ` con los argumentos indicados. |
| 83 | ` self.datos( ` | Invoca ` self.datos ` con los argumentos indicados. |
| 84 | ` "BOV-M-005", ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 85 | ` sexo="INVALIDO", ` | Asigna o pasa ` "INVALIDO" ` al nombre ` sexo `. |
| 86 | ` ), ` | Delimita la estructura de la instrucción de la línea 79. |
| 87 | ` ], ` | Delimita la estructura de la instrucción de la línea 79. |
| 88 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 91 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 92 | ` Ganado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 93 | ` codigo__in=[ ` | Asigna o pasa ` [ ` al nombre ` codigo__in `. |
| 94 | ` "BOV-M-004", ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 95 | ` "BOV-M-005", ` | Aporta un valor o parte de la instrucción iniciada en la línea 91. |
| 96 | ` ] ` | Delimita la estructura de la instrucción de la línea 91. |
| 97 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 91. |
| 100 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 101 | ` MovimientoLote.objects.count(), ` | Cuenta los elementos que coinciden. |
| 102 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 100. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 100. |
| 105 | ` def test_rechazar_codigos_duplicados(self): ` | Define la función ` test_rechazar_codigos_duplicados ` con los parámetros ` self `. |
| 106 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 107 | ` registrar_ganado_masivo( ` | Invoca ` registrar_ganado_masivo ` con los argumentos indicados. |
| 108 | ` lote_id=self.lote.pk, ` | Asigna o pasa ` self.lote.pk ` al nombre ` lote_id `. |
| 109 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 110 | ` self.datos("BOV-M-006"), ` | Invoca ` self.datos ` con los argumentos indicados. |
| 111 | ` self.datos("BOV-M-006"), ` | Invoca ` self.datos ` con los argumentos indicados. |
| 112 | ` ], ` | Delimita la estructura de la instrucción de la línea 107. |
| 113 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 116 | ` def test_rechazar_lote_inactivo(self): ` | Define la función ` test_rechazar_lote_inactivo ` con los parámetros ` self `. |
| 117 | ` self.lote.estado = "INACTIVO" ` | Asigna ` 'INACTIVO' ` a ` self.lote.estado `. |
| 118 | ` self.lote.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 120 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 121 | ` registrar_ganado_masivo( ` | Invoca ` registrar_ganado_masivo ` con los argumentos indicados. |
| 122 | ` lote_id=self.lote.pk, ` | Asigna o pasa ` self.lote.pk ` al nombre ` lote_id `. |
| 123 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 124 | ` self.datos("BOV-M-007"), ` | Invoca ` self.datos ` con los argumentos indicados. |
| 125 | ` ], ` | Delimita la estructura de la instrucción de la línea 121. |
| 126 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 121. |
