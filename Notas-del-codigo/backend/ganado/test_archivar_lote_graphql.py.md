# backend/ganado/test_archivar_lote_graphql.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/ganado/test_archivar_lote_graphql.py)

62 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 4 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 6 | ` from alimentacion.models import Alimento, ConsumoAlimento ` | Importa ` Alimento, ConsumoAlimento ` desde ` alimentacion.models `. |
| 7 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 10 | ` class ArchivarLoteGraphQLTests(TestCase): ` | Define la clase ` ArchivarLoteGraphQLTests ` que hereda de ` TestCase `. |
| 11 | ` def test_elimina_de_la_operacion_y_conserva_el_informe(self): ` | Define la función ` test_elimina_de_la_operacion_y_conserva_el_informe ` con los parámetros ` self `. |
| 12 | ` admin = get_user_model().objects.create_user(username="admin-archivo", is_staff=True) ` | Asigna ` get_user_model().objects.create_user(username='admin-archivo', is_staff=True) ` a ` admin `. |
| 13 | ` self.client.force_login(admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 14 | ` lote = Lote.objects.create(codigo="ARCH-01", nombre="Lote histórico") ` | Asigna ` Lote.objects.create(codigo='ARCH-01', nombre='Lote histórico') ` a ` lote `. |
| 15 | ` consumo = ConsumoAlimento.objects.create( ` | Asigna el resultado de ` ConsumoAlimento.objects.create ` a ` consumo `. |
| 16 | ` lote=lote, alimento=Alimento.objects.create(nombre="Heno"), ` | Asigna o pasa ` lote, alimento=Alimento.objects.create(nombre="Heno") ` al nombre ` lote `. |
| 17 | ` fecha=date(2026, 1, 5), cantidad_kg="12.50", registrado_por=admin, ` | Asigna o pasa ` date(2026, 1, 5), cantidad_kg="12.50", registrado_por=admin ` al nombre ` fecha `. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 20 | ` def graphql(query, variables): ` | Define la función ` graphql ` con los parámetros ` query, variables `. |
| 21 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post('/graphql/', {'query': query, 'variables': variables}, content_type='application/json').json ` a ` respuesta `. |
| 22 | ` "/graphql/", {"query": query, "variables": variables}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 23 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 24 | ` ).json() ` | Invoca ` .json ` con los argumentos indicados. |
| 25 | ` self.assertNotIn("errors", respuesta) ` | Verifica que el elemento esté ausente. |
| 26 | ` return respuesta["data"] ` | Devuelve ` respuesta['data'] ` al llamador. |
| 28 | ` archivar = """ ` | Asigna un texto de varias líneas a ` archivar `. |
| 29 | ` mutation ($id: Int!) { archivarLote(loteId: $id) { exito mensaje } } ` | Invoca ` archivarLote ` con los argumentos indicados. |
| 30 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 28. |
| 31 | ` respuesta = graphql(archivar, {"id": lote.pk})["archivarLote"] ` | Asigna ` graphql(archivar, {'id': lote.pk})['archivarLote'] ` a ` respuesta `. |
| 32 | ` self.assertTrue(respuesta["exito"], respuesta["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 33 | ` lote.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 34 | ` self.assertEqual(lote.estado, "INACTIVO") ` | Verifica que ambos valores sean iguales. |
| 35 | ` self.assertIsNotNone(lote.archivado_en) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 36 | ` fecha_archivo = lote.archivado_en ` | Asigna ` lote.archivado_en ` a ` fecha_archivo `. |
| 37 | ` self.assertTrue(graphql(archivar, {"id": lote.pk})["archivarLote"]["exito"]) ` | Verifica que la condición sea verdadera. |
| 38 | ` lote.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 39 | ` self.assertEqual(lote.archivado_en, fecha_archivo) ` | Verifica que ambos valores sean iguales. |
| 41 | ` resultado = graphql(""" ` | Asigna el resultado de ` graphql ` a ` resultado `. |
| 42 | ` query ($id: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 43 | ` lotesAdministrativos { id estado archivadoEn } ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 44 | ` informeControlLoteV2( ` | Invoca ` informeControlLoteV2 ` con los argumentos indicados. |
| 45 | ` loteId: $id, fechaInicio: "2026-01-05", fechaFin: "2026-01-11" ` | Especifica el valor o tipo de ` loteId ` mediante ` $id, fechaInicio: "2026-01-05", fechaFin: "2026-01-11" `. |
| 46 | ` ) { archivadoEn registros { tipo detalle } } ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 47 | ` } ` | Delimita la estructura de la instrucción de la línea 41. |
| 48 | ` """, {"id": str(lote.pk)}) ` | Invoca ` str ` con los argumentos indicados. |
| 49 | ` listado = resultado["lotesAdministrativos"][0] ` | Asigna ` resultado['lotesAdministrativos'][0] ` a ` listado `. |
| 50 | ` informe = resultado["informeControlLoteV2"] ` | Asigna ` resultado['informeControlLoteV2'] ` a ` informe `. |
| 51 | ` self.assertEqual(listado["id"], str(lote.pk)) ` | Verifica que ambos valores sean iguales. |
| 52 | ` self.assertEqual(listado["estado"], "INACTIVO") ` | Verifica que ambos valores sean iguales. |
| 53 | ` self.assertEqual(listado["archivadoEn"], informe["archivadoEn"]) ` | Verifica que ambos valores sean iguales. |
| 54 | ` self.assertEqual(informe["registros"], [{"tipo": "ALIMENTACION", "detalle": "Heno"}]) ` | Verifica que ambos valores sean iguales. |
| 56 | ` edicion = graphql(""" ` | Asigna el resultado de ` graphql ` a ` edicion `. |
| 57 | ` mutation ($datos: EditarLoteInput!) { actualizarLote(datos: $datos) { exito } } ` | Invoca ` actualizarLote ` con los argumentos indicados. |
| 58 | ` """, {"datos": { ` | Aporta un valor o parte de la instrucción iniciada en la línea 56. |
| 59 | ` "loteId": lote.pk, "nombre": lote.nombre, "descripcion": "", "estado": "ACTIVO", ` | Especifica el valor o tipo de ` loteId ` mediante ` lote.pk, "nombre": lote.nombre, "descripcion": "", "estado": "ACTIVO" `. |
| 60 | ` }}) ` | Delimita la estructura de la instrucción de la línea 56. |
| 61 | ` self.assertFalse(edicion["actualizarLote"]["exito"]) ` | Verifica que la condición sea falsa. |
| 62 | ` eliminacion = graphql(""" ` | Asigna el resultado de ` graphql ` a ` eliminacion `. |
| 63 | ` mutation ($lote: ID!, $consumo: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 64 | ` eliminarConsumoAlimentoV2(loteId: $lote, consumoId: $consumo) { exito mensaje } ` | Invoca ` eliminarConsumoAlimentoV2 ` con los argumentos indicados. |
| 65 | ` } ` | Delimita la estructura de la instrucción de la línea 62. |
| 66 | ` """, {"lote": str(lote.pk), "consumo": str(consumo.pk)}) ` | Invoca ` str ` con los argumentos indicados. |
| 67 | ` respuesta = eliminacion["eliminarConsumoAlimentoV2"] ` | Asigna ` eliminacion['eliminarConsumoAlimentoV2'] ` a ` respuesta `. |
| 68 | ` self.assertFalse(respuesta["exito"]) ` | Verifica que la condición sea falsa. |
| 69 | ` self.assertIn("no está disponible", respuesta["mensaje"]) ` | Verifica que el elemento esté presente. |
| 70 | ` self.assertTrue(ConsumoAlimento.objects.filter(pk=consumo.pk, lote=lote).exists()) ` | Verifica que la condición sea verdadera. |
