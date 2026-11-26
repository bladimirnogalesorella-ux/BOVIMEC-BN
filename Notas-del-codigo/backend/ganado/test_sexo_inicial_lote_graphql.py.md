# backend/ganado/test_sexo_inicial_lote_graphql.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/ganado/test_sexo_inicial_lote_graphql.py)

64 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 2 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 4 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 7 | ` class SexoInicialLoteGraphQLTests(TestCase): ` | Define la clase ` SexoInicialLoteGraphQLTests ` que hereda de ` TestCase `. |
| 8 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 9 | ` self.client.force_login(get_user_model().objects.create_user( ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 10 | ` username="admin-sexo-lote", is_staff=True, ` | Asigna o pasa ` "admin-sexo-lote", is_staff=True ` al nombre ` username `. |
| 11 | ` )) ` | Delimita la estructura de la instrucción de la línea 9. |
| 13 | ` def graphql(self, consulta, variables=None): ` | Define la función ` graphql ` con los parámetros ` self, consulta, variables `. |
| 14 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post('/graphql/', {'query': consulta, 'variables': variables or {}}, content_type='application/json').json ` a ` respuesta `. |
| 15 | ` "/graphql/", {"query": consulta, "variables": variables or {}}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 17 | ` ).json() ` | Invoca ` .json ` con los argumentos indicados. |
| 18 | ` self.assertNotIn("errors", respuesta) ` | Verifica que el elemento esté ausente. |
| 19 | ` return respuesta["data"] ` | Devuelve ` respuesta['data'] ` al llamador. |
| 21 | ` def test_creacion_con_desglose_y_validacion_del_total(self): ` | Define la función ` test_creacion_con_desglose_y_validacion_del_total ` con los parámetros ` self `. |
| 22 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 23 | ` mutation ($datos: RegistroLoteInput!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 24 | ` crearLote(datos: $datos) { exito mensaje loteId } ` | Invoca ` crearLote ` con los argumentos indicados. |
| 25 | ` } ` | Delimita la estructura de la instrucción de la línea 22. |
| 26 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 27 | ` datos = { ` | Asigna ` {'codigo': 'SEXO-01', 'nombre': 'Lote mixto', 'cantidadInicial': 10, 'machosIniciales': 6, 'hembrasIniciales': 3} ` a ` datos `. |
| 28 | ` "codigo": "SEXO-01", "nombre": "Lote mixto", "cantidadInicial": 10, ` | Especifica el valor o tipo de ` codigo ` mediante ` "SEXO-01", "nombre": "Lote mixto", "cantidadInicial": 10 `. |
| 29 | ` "machosIniciales": 6, "hembrasIniciales": 3, ` | Especifica el valor o tipo de ` machosIniciales ` mediante ` 6, "hembrasIniciales": 3 `. |
| 30 | ` } ` | Delimita la estructura de la instrucción de la línea 27. |
| 31 | ` exceso = self.graphql(consulta, {"datos": {**datos, "hembrasIniciales": 5}})["crearLote"] ` | Asigna ` self.graphql(consulta, {'datos': {**datos, 'hembrasIniciales': 5}})['crearLote'] ` a ` exceso `. |
| 32 | ` self.assertFalse(exceso["exito"]) ` | Verifica que la condición sea falsa. |
| 33 | ` self.assertFalse(Lote.objects.filter(codigo=datos["codigo"]).exists()) ` | Verifica que la condición sea falsa. |
| 35 | ` creado = self.graphql(consulta, {"datos": datos})["crearLote"] ` | Asigna ` self.graphql(consulta, {'datos': datos})['crearLote'] ` a ` creado `. |
| 36 | ` self.assertTrue(creado["exito"], creado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 37 | ` resultado = self.graphql(""" ` | Asigna el resultado de ` self.graphql ` a ` resultado `. |
| 38 | ` query ($lote: Int!, $id: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 39 | ` lotesAdministrativos { cantidadInicial machosIniciales hembrasIniciales } ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 40 | ` detalleLoteAdministrativo(loteId: $lote) { ` | Invoca ` detalleLoteAdministrativo ` con los argumentos indicados. |
| 41 | ` lote { cantidadInicial machosIniciales hembrasIniciales } ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 42 | ` } ` | Delimita la estructura de la instrucción de la línea 37. |
| 43 | ` informeControlLoteV2(loteId: $id) { ` | Invoca ` informeControlLoteV2 ` con los argumentos indicados. |
| 44 | ` cantidadInicial machosIniciales hembrasIniciales ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 45 | ` } ` | Delimita la estructura de la instrucción de la línea 37. |
| 46 | ` } ` | Delimita la estructura de la instrucción de la línea 37. |
| 47 | ` """, {"lote": creado["loteId"], "id": str(creado["loteId"])}) ` | Invoca ` str ` con los argumentos indicados. |
| 48 | ` esperado = {"cantidadInicial": 10, "machosIniciales": 6, "hembrasIniciales": 3} ` | Asigna ` {'cantidadInicial': 10, 'machosIniciales': 6, 'hembrasIniciales': 3} ` a ` esperado `. |
| 49 | ` self.assertEqual(resultado["lotesAdministrativos"], [esperado]) ` | Verifica que ambos valores sean iguales. |
| 50 | ` self.assertEqual(resultado["detalleLoteAdministrativo"]["lote"], esperado) ` | Verifica que ambos valores sean iguales. |
| 51 | ` self.assertEqual(resultado["informeControlLoteV2"], esperado) ` | Verifica que ambos valores sean iguales. |
| 53 | ` def test_puede_completar_un_lote_anterior_y_las_ediciones_existentes_conservan_el_sexo(self): ` | Define la función ` test_puede_completar_un_lote_anterior_y_las_ediciones_existentes_conservan_el_sexo ` con los parámetros ` self `. |
| 54 | ` lote = Lote.objects.create(codigo="SEXO-02", nombre="Lote anterior", cantidad_inicial=5) ` | Asigna ` Lote.objects.create(codigo='SEXO-02', nombre='Lote anterior', cantidad_inicial=5) ` a ` lote `. |
| 55 | ` self.assertEqual((lote.machos_iniciales, lote.hembras_iniciales), (0, 0)) ` | Verifica que ambos valores sean iguales. |
| 56 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 57 | ` mutation ($datos: EditarLoteInput!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 58 | ` actualizarLote(datos: $datos) { exito mensaje } ` | Invoca ` actualizarLote ` con los argumentos indicados. |
| 59 | ` } ` | Delimita la estructura de la instrucción de la línea 56. |
| 60 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 61 | ` datos = {"loteId": lote.pk, "nombre": lote.nombre, "descripcion": "", "estado": "ACTIVO"} ` | Asigna ` {'loteId': lote.pk, 'nombre': lote.nombre, 'descripcion': '', 'estado': 'ACTIVO'} ` a ` datos `. |
| 62 | ` resultado = self.graphql(consulta, {"datos": { ` | Asigna ` self.graphql(consulta, {'datos': {**datos, 'machosIniciales': 2, 'hembrasIniciales': 3}})['actualizarLote'] ` a ` resultado `. |
| 63 | ` **datos, "machosIniciales": 2, "hembrasIniciales": 3, ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 64 | ` }})["actualizarLote"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 65 | ` self.assertTrue(resultado["exito"], resultado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 66 | ` resultado = self.graphql(consulta, {"datos": {**datos, "machosIniciales": -1}})["actualizarLote"] ` | Asigna ` self.graphql(consulta, {'datos': {**datos, 'machosIniciales': -1}})['actualizarLote'] ` a ` resultado `. |
| 67 | ` self.assertFalse(resultado["exito"]) ` | Verifica que la condición sea falsa. |
| 68 | ` resultado = self.graphql(consulta, {"datos": {**datos, "nombre": "Lote actualizado"}})["actualizarLote"] ` | Asigna ` self.graphql(consulta, {'datos': {**datos, 'nombre': 'Lote actualizado'}})['actualizarLote'] ` a ` resultado `. |
| 69 | ` self.assertTrue(resultado["exito"], resultado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 70 | ` lote.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 71 | ` self.assertEqual((lote.machos_iniciales, lote.hembras_iniciales), (2, 3)) ` | Verifica que ambos valores sean iguales. |
