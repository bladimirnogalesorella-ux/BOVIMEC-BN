# backend/alimentacion/tests.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/alimentacion/tests.py)

128 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import UTC, date, datetime ` | Importa ` UTC, date, datetime ` desde ` datetime `. |
| 2 | ` from unittest.mock import patch ` | Importa ` patch ` desde ` unittest.mock `. |
| 4 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 5 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 7 | ` from alimentacion.models import Alimento, EntradaAlimento ` | Importa ` Alimento, EntradaAlimento ` desde ` alimentacion.models `. |
| 8 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 11 | ` class AlimentacionGraphQLTests(TestCase): ` | Define la clase ` AlimentacionGraphQLTests ` que hereda de ` TestCase `. |
| 12 | ` @classmethod ` | Aplica ` classmethod ` como decorador a ` setUpTestData `. |
| 13 | ` def setUpTestData(cls): ` | Define la función ` setUpTestData ` con los parámetros ` cls `. |
| 14 | ` cls.admin = get_user_model().objects.create_user( ` | Asigna el resultado de ` get_user_model().objects.create_user ` a ` cls.admin `. |
| 15 | ` username="admin-alimentacion", is_staff=True, ` | Asigna o pasa ` "admin-alimentacion", is_staff=True ` al nombre ` username `. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 17 | ` cls.lote = Lote.objects.create(codigo="AL-01", nombre="Lote de prueba") ` | Asigna ` Lote.objects.create(codigo='AL-01', nombre='Lote de prueba') ` a ` cls.lote `. |
| 18 | ` cls.otro_lote = Lote.objects.create(codigo="AL-02", nombre="Otro lote") ` | Asigna ` Lote.objects.create(codigo='AL-02', nombre='Otro lote') ` a ` cls.otro_lote `. |
| 20 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 21 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 22 | ` self.enterContext(patch( ` | Invoca ` self.enterContext ` con los argumentos indicados. |
| 23 | ` "django.utils.timezone.now", ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 24 | ` return_value=datetime(2026, 11, 26, 2, tzinfo=UTC), ` | Asigna o pasa ` datetime(2026, 11, 26, 2, tzinfo=UTC) ` al nombre ` return_value `. |
| 25 | ` )) ` | Delimita la estructura de la instrucción de la línea 22. |
| 27 | ` def graphql(self, query, variables=None): ` | Define la función ` graphql ` con los parámetros ` self, query, variables `. |
| 28 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post('/graphql/', {'query': query, 'variables': variables or {}}, content_type='application/json').json ` a ` respuesta `. |
| 29 | ` "/graphql/", {"query": query, "variables": variables or {}}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 28. |
| 30 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 31 | ` ).json() ` | Invoca ` .json ` con los argumentos indicados. |
| 32 | ` self.assertNotIn("errors", respuesta) ` | Verifica que el elemento esté ausente. |
| 33 | ` return respuesta["data"] ` | Devuelve ` respuesta['data'] ` al llamador. |
| 35 | ` def estado(self): ` | Define la función ` estado ` con los parámetros ` self `. |
| 36 | ` return self.graphql(""" ` | Devuelve el resultado de ` self.graphql ` al llamador. |
| 37 | ` query ($lote: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 38 | ` inventarioAlimentosV2 { stockKg } ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 39 | ` entradasAlimentoV2 { id cantidadKg } ` | Aporta un valor o parte de la instrucción iniciada en la línea 36. |
| 40 | ` consumosLoteV2(loteId: $lote) { id cantidadKg } ` | Invoca ` consumosLoteV2 ` con los argumentos indicados. |
| 41 | ` } ` | Delimita la estructura de la instrucción de la línea 36. |
| 42 | ` """, {"lote": str(self.lote.pk)}) ` | Invoca ` str ` con los argumentos indicados. |
| 44 | ` def test_nuevo_alimento_admite_kilos_iniciales_y_coma_decimal(self): ` | Define la función ` test_nuevo_alimento_admite_kilos_iniciales_y_coma_decimal ` con los parámetros ` self `. |
| 45 | ` crear = """ ` | Asigna un texto de varias líneas a ` crear `. |
| 46 | ` mutation ($kg: String!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` crearAlimentoV2(nombre: "Heno", cantidadInicialKg: $kg) { exito mensaje } ` | Invoca ` crearAlimentoV2 ` con los argumentos indicados. |
| 48 | ` } ` | Delimita la estructura de la instrucción de la línea 45. |
| 49 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 50 | ` invalido = self.graphql(crear, {"kg": "12,555"})["crearAlimentoV2"] ` | Asigna ` self.graphql(crear, {'kg': '12,555'})['crearAlimentoV2'] ` a ` invalido `. |
| 51 | ` self.assertFalse(invalido["exito"]) ` | Verifica que la condición sea falsa. |
| 52 | ` self.assertFalse(Alimento.objects.exists()) ` | Verifica que la condición sea falsa. |
| 53 | ` self.assertFalse(EntradaAlimento.objects.exists()) ` | Verifica que la condición sea falsa. |
| 55 | ` resultado = self.graphql(crear, {"kg": "12,50"})["crearAlimentoV2"] ` | Asigna ` self.graphql(crear, {'kg': '12,50'})['crearAlimentoV2'] ` a ` resultado `. |
| 56 | ` self.assertTrue(resultado["exito"], resultado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 57 | ` self.assertEqual(EntradaAlimento.objects.get().fecha.isoformat(), "2026-11-25") ` | Verifica que ambos valores sean iguales. |
| 58 | ` estado = self.estado() ` | Asigna ` self.estado() ` a ` estado `. |
| 59 | ` self.assertEqual(estado["inventarioAlimentosV2"], [{"stockKg": "12.50"}]) ` | Verifica que ambos valores sean iguales. |
| 60 | ` self.assertEqual(estado["entradasAlimentoV2"][0]["cantidadKg"], "12.50") ` | Verifica que ambos valores sean iguales. |
| 62 | ` def test_eliminacion_individual_recalcula_stock_y_protege_otras_filas(self): ` | Define la función ` test_eliminacion_individual_recalcula_stock_y_protege_otras_filas ` con los parámetros ` self `. |
| 63 | ` alimento = Alimento.objects.create(nombre="Heno") ` | Asigna ` Alimento.objects.create(nombre='Heno') ` a ` alimento `. |
| 64 | ` datos = {"alimento": str(alimento.pk), "lote": str(self.lote.pk)} ` | Asigna ` {'alimento': str(alimento.pk), 'lote': str(self.lote.pk)} ` a ` datos `. |
| 65 | ` for kilos in ("50,25", "20"): ` | Recorre ` ('50,25', '20') ` y asigna cada elemento a ` kilos `. |
| 66 | ` resultado = self.graphql(""" ` | Asigna ` self.graphql('\n mutation ($alimento: ID!, $kg: String!) {\n registrarEntradaAlimentoV2(\n alimentoId: $alimento, cantidadKg: $kg, fec… ` a ` resultado `. |
| 67 | ` mutation ($alimento: ID!, $kg: String!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 68 | ` registrarEntradaAlimentoV2( ` | Invoca ` registrarEntradaAlimentoV2 ` con los argumentos indicados. |
| 69 | ` alimentoId: $alimento, cantidadKg: $kg, fecha: "2026-11-25" ` | Especifica el valor o tipo de ` alimentoId ` mediante ` $alimento, cantidadKg: $kg, fecha: "2026-11-25" `. |
| 70 | ` ) { exito mensaje } ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 71 | ` } ` | Delimita la estructura de la instrucción de la línea 66. |
| 72 | ` """, {**datos, "kg": kilos})["registrarEntradaAlimentoV2"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 73 | ` self.assertTrue(resultado["exito"], resultado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 74 | ` resultado = self.graphql(""" ` | Asigna ` self.graphql('\n mutation ($alimento: ID!, $lote: ID!) {\n registrarConsumoAlimentoV2(\n loteId: $lote, alimentoId: $alimento,\n canti… ` a ` resultado `. |
| 75 | ` mutation ($alimento: ID!, $lote: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 76 | ` registrarConsumoAlimentoV2( ` | Invoca ` registrarConsumoAlimentoV2 ` con los argumentos indicados. |
| 77 | ` loteId: $lote, alimentoId: $alimento, ` | Especifica el valor o tipo de ` loteId ` mediante ` $lote, alimentoId: $alimento `. |
| 78 | ` cantidadKg: "35,25", fecha: "2026-11-25" ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` "35,25", fecha: "2026-11-25" `. |
| 79 | ` ) { exito mensaje } ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 80 | ` } ` | Delimita la estructura de la instrucción de la línea 74. |
| 81 | ` """, datos)["registrarConsumoAlimentoV2"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 74. |
| 82 | ` self.assertTrue(resultado["exito"], resultado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 83 | ` estado = self.estado() ` | Asigna ` self.estado() ` a ` estado `. |
| 84 | ` self.assertEqual(estado["inventarioAlimentosV2"], [{"stockKg": "35.00"}]) ` | Verifica que ambos valores sean iguales. |
| 85 | ` entrada_protegida = estado["entradasAlimentoV2"][1]["id"] ` | Asigna ` estado['entradasAlimentoV2'][1]['id'] ` a ` entrada_protegida `. |
| 86 | ` entrada_libre = estado["entradasAlimentoV2"][0] ` | Asigna ` estado['entradasAlimentoV2'][0] ` a ` entrada_libre `. |
| 87 | ` consumo = estado["consumosLoteV2"][0]["id"] ` | Asigna ` estado['consumosLoteV2'][0]['id'] ` a ` consumo `. |
| 89 | ` borrar_entrada = """ ` | Asigna un texto de varias líneas a ` borrar_entrada `. |
| 90 | ` mutation ($id: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 91 | ` eliminarEntradaAlimentoV2(entradaId: $id) { exito mensaje } ` | Invoca ` eliminarEntradaAlimentoV2 ` con los argumentos indicados. |
| 92 | ` } ` | Delimita la estructura de la instrucción de la línea 89. |
| 93 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 89. |
| 94 | ` borrar_consumo = """ ` | Asigna un texto de varias líneas a ` borrar_consumo `. |
| 95 | ` mutation ($id: ID!, $lote: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 96 | ` eliminarConsumoAlimentoV2(consumoId: $id, loteId: $lote) { exito mensaje } ` | Invoca ` eliminarConsumoAlimentoV2 ` con los argumentos indicados. |
| 97 | ` } ` | Delimita la estructura de la instrucción de la línea 94. |
| 98 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 99 | ` resultado = self.graphql( ` | Asigna ` self.graphql(borrar_entrada, {'id': entrada_protegida})['eliminarEntradaAlimentoV2'] ` a ` resultado `. |
| 100 | ` borrar_entrada, {"id": entrada_protegida}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 101 | ` )["eliminarEntradaAlimentoV2"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 102 | ` self.assertFalse(resultado["exito"]) ` | Verifica que la condición sea falsa. |
| 103 | ` resultado = self.graphql( ` | Asigna ` self.graphql(borrar_consumo, {'id': consumo, 'lote': str(self.otro_lote.pk)})['eliminarConsumoAlimentoV2'] ` a ` resultado `. |
| 104 | ` borrar_consumo, {"id": consumo, "lote": str(self.otro_lote.pk)}, ` | Invoca ` str ` con los argumentos indicados. |
| 105 | ` )["eliminarConsumoAlimentoV2"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 106 | ` self.assertFalse(resultado["exito"]) ` | Verifica que la condición sea falsa. |
| 107 | ` self.assertEqual(self.estado(), estado) ` | Verifica que ambos valores sean iguales. |
| 109 | ` resultado = self.graphql( ` | Asigna ` self.graphql(borrar_consumo, {'id': consumo, 'lote': datos['lote']})['eliminarConsumoAlimentoV2'] ` a ` resultado `. |
| 110 | ` borrar_consumo, {"id": consumo, "lote": datos["lote"]}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 111 | ` )["eliminarConsumoAlimentoV2"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 112 | ` self.assertTrue(resultado["exito"], resultado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 113 | ` self.assertEqual(self.estado()["inventarioAlimentosV2"], [{"stockKg": "70.25"}]) ` | Verifica que ambos valores sean iguales. |
| 114 | ` resultado = self.graphql( ` | Asigna ` self.graphql(borrar_entrada, {'id': entrada_protegida})['eliminarEntradaAlimentoV2'] ` a ` resultado `. |
| 115 | ` borrar_entrada, {"id": entrada_protegida}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 116 | ` )["eliminarEntradaAlimentoV2"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 117 | ` self.assertTrue(resultado["exito"], resultado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 118 | ` self.assertEqual(self.estado(), { ` | Verifica que ambos valores sean iguales. |
| 119 | ` "inventarioAlimentosV2": [{"stockKg": "20.00"}], ` | Especifica el valor o tipo de ` inventarioAlimentosV2 ` mediante ` [{"stockKg": "20.00"}] `. |
| 120 | ` "entradasAlimentoV2": [entrada_libre], ` | Especifica el valor o tipo de ` entradasAlimentoV2 ` mediante ` [entrada_libre] `. |
| 121 | ` "consumosLoteV2": [], ` | Especifica el valor o tipo de ` consumosLoteV2 ` mediante ` [] `. |
| 122 | ` }) ` | Delimita la estructura de la instrucción de la línea 118. |
| 124 | ` def test_elimina_solo_la_ficha_sin_historial(self): ` | Define la función ` test_elimina_solo_la_ficha_sin_historial ` con los parámetros ` self `. |
| 125 | ` libre = Alimento.objects.create(nombre="Heno sin movimientos") ` | Asigna ` Alimento.objects.create(nombre='Heno sin movimientos') ` a ` libre `. |
| 126 | ` con_historial = Alimento.objects.create(nombre="Heno en bodega") ` | Asigna ` Alimento.objects.create(nombre='Heno en bodega') ` a ` con_historial `. |
| 127 | ` EntradaAlimento.objects.create( ` | Crea una instancia con los valores indicados. |
| 128 | ` alimento=con_historial, cantidad_kg="5.00", ` | Asigna o pasa ` con_historial, cantidad_kg="5.00" ` al nombre ` alimento `. |
| 129 | ` fecha=date(2026, 11, 25), registrado_por=self.admin, ` | Asigna o pasa ` date(2026, 11, 25), registrado_por=self.admin ` al nombre ` fecha `. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 131 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 132 | ` mutation ($id: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` eliminarAlimentoV2(alimentoId: $id) { exito mensaje } ` | Invoca ` eliminarAlimentoV2 ` con los argumentos indicados. |
| 134 | ` } ` | Delimita la estructura de la instrucción de la línea 131. |
| 135 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 136 | ` resultado = self.graphql(consulta, {"id": str(con_historial.pk)})["eliminarAlimentoV2"] ` | Asigna ` self.graphql(consulta, {'id': str(con_historial.pk)})['eliminarAlimentoV2'] ` a ` resultado `. |
| 137 | ` self.assertFalse(resultado["exito"]) ` | Verifica que la condición sea falsa. |
| 138 | ` resultado = self.graphql(consulta, {"id": str(libre.pk)})["eliminarAlimentoV2"] ` | Asigna ` self.graphql(consulta, {'id': str(libre.pk)})['eliminarAlimentoV2'] ` a ` resultado `. |
| 139 | ` self.assertTrue(resultado["exito"], resultado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 140 | ` self.assertEqual(list(Alimento.objects.values_list("pk", flat=True)), [con_historial.pk]) ` | Verifica que ambos valores sean iguales. |
| 141 | ` self.assertEqual(self.estado()["inventarioAlimentosV2"], [{"stockKg": "5.00"}]) ` | Verifica que ambos valores sean iguales. |
