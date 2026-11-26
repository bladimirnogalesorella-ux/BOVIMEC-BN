# backend/finanzas/test_balance_general_graphql_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/finanzas/test_balance_general_graphql_v2.py)

81 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import UTC, date, datetime ` | Importa ` UTC, date, datetime ` desde ` datetime `. |
| 2 | ` from unittest.mock import patch ` | Importa ` patch ` desde ` unittest.mock `. |
| 4 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 5 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 7 | ` from comercial.models import CobroVentaCabezas, Venta ` | Importa ` CobroVentaCabezas, Venta ` desde ` comercial.models `. |
| 8 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 9 | ` from finanzas.models import CategoriaGasto, GastoOperativo ` | Importa ` CategoriaGasto, GastoOperativo ` desde ` finanzas.models `. |
| 10 | ` from ganado.models import Lote, MovimientoCabezasLote ` | Importa ` Lote, MovimientoCabezasLote ` desde ` ganado.models `. |
| 13 | ` CONSULTA = """ ` | Asigna un texto de varias líneas a ` CONSULTA `. |
| 14 | ` query { ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` balanceGeneralInicioV2 { ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 16 | ` ventasConfirmadas ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 17 | ` cobros ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 18 | ` gastosOperativos ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 19 | ` resultadoParcial ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 20 | ` } ` | Delimita la estructura de la instrucción de la línea 13. |
| 21 | ` } ` | Delimita la estructura de la instrucción de la línea 13. |
| 22 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 25 | ` class BalanceGeneralInicioGraphQLTests(TestCase): ` | Define la clase ` BalanceGeneralInicioGraphQLTests ` que hereda de ` TestCase `. |
| 26 | ` @classmethod ` | Aplica ` classmethod ` como decorador a ` setUpTestData `. |
| 27 | ` def setUpTestData(cls): ` | Define la función ` setUpTestData ` con los parámetros ` cls `. |
| 28 | ` cls.admin = get_user_model().objects.create_user( ` | Asigna el resultado de ` get_user_model().objects.create_user ` a ` cls.admin `. |
| 29 | ` username="admin-balance", is_staff=True, ` | Asigna o pasa ` "admin-balance", is_staff=True ` al nombre ` username `. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 31 | ` cls.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` cls.comprador `. |
| 32 | ` nombres="Comprador", apellidos="Prueba", telefono="70000001", ` | Asigna o pasa ` "Comprador", apellidos="Prueba", telefono="70000001" ` al nombre ` nombres `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 35 | ` def crear_venta(self, numero, fecha, estado="CONFIRMADA"): ` | Define la función ` crear_venta ` con los parámetros ` self, numero, fecha, estado `. |
| 36 | ` with patch("django.utils.timezone.now", return_value=fecha): ` | Ejecuta el bloque bajo el contexto de ` patch('django.utils.timezone.now', return_value=fecha) `. |
| 37 | ` return Venta.objects.create( ` | Devuelve el resultado de ` Venta.objects.create ` al llamador. |
| 38 | ` numero_venta=numero, comprador=self.comprador, ` | Asigna o pasa ` numero, comprador=self.comprador ` al nombre ` numero_venta `. |
| 39 | ` estado=estado, total="4000.00", ` | Asigna o pasa ` estado, total="4000.00" ` al nombre ` estado `. |
| 40 | ` ) ` | Delimita la estructura de la instrucción de la línea 37. |
| 42 | ` def consultar_balance(self): ` | Define la función ` consultar_balance ` con los parámetros ` self `. |
| 43 | ` with patch("django.utils.timezone.now", return_value=datetime( ` | Ejecuta el bloque bajo el contexto de el resultado de ` patch `. |
| 44 | ` 2026, 11, 26, 2, tzinfo=UTC, ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` )): ` | Delimita la estructura de la instrucción de la línea 43. |
| 46 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 47 | ` "/graphql/", {"query": CONSULTA}, content_type="application/json", ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 49 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 50 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 52 | ` def test_balance_suma_ventas_confirmadas_y_no_duplica_el_cobro(self): ` | Define la función ` test_balance_suma_ventas_confirmadas_y_no_duplica_el_cobro ` con los parámetros ` self `. |
| 53 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 54 | ` colectiva = self.crear_venta("COLECTIVA", datetime(2026, 11, 26, 1, tzinfo=UTC)) ` | Asigna ` self.crear_venta('COLECTIVA', datetime(2026, 11, 26, 1, tzinfo=UTC)) ` a ` colectiva `. |
| 55 | ` lote = Lote.objects.create(codigo="BAL-01", nombre="Lote de prueba") ` | Asigna ` Lote.objects.create(codigo='BAL-01', nombre='Lote de prueba') ` a ` lote `. |
| 56 | ` MovimientoCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 57 | ` venta=colectiva, lote=lote, tipo=MovimientoCabezasLote.Tipo.VENTA, ` | Asigna o pasa ` colectiva, lote=lote, tipo=MovimientoCabezasLote.Tipo.VENTA ` al nombre ` venta `. |
| 58 | ` cantidad=2, fecha=date(2026, 11, 26), registrado_por=self.admin, ` | Asigna o pasa ` 2, fecha=date(2026, 11, 26), registrado_por=self.admin ` al nombre ` cantidad `. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 60 | ` self.crear_venta("DIRECTA", datetime(2026, 11, 1, 4, tzinfo=UTC)) ` | Invoca ` self.crear_venta ` con los argumentos indicados. |
| 61 | ` self.crear_venta("OCTUBRE", datetime(2026, 11, 1, 3, 59, tzinfo=UTC)) ` | Invoca ` self.crear_venta ` con los argumentos indicados. |
| 62 | ` self.crear_venta("PENDIENTE", datetime(2026, 11, 20, tzinfo=UTC), "PENDIENTE") ` | Invoca ` self.crear_venta ` con los argumentos indicados. |
| 63 | ` self.crear_venta("CANCELADA", datetime(2026, 11, 20, tzinfo=UTC), "CANCELADA") ` | Invoca ` self.crear_venta ` con los argumentos indicados. |
| 64 | ` GastoOperativo.objects.create( ` | Crea una instancia con los valores indicados. |
| 65 | ` categoria=CategoriaGasto.objects.create(nombre="Insumos"), ` | Asigna o pasa ` CategoriaGasto.objects.create(nombre="Insumos") ` al nombre ` categoria `. |
| 66 | ` fecha_gasto=date(2026, 11, 25), concepto="Gasto general", monto="250.00", ` | Asigna o pasa ` date(2026, 11, 25), concepto="Gasto general", monto="250.00" ` al nombre ` fecha_gasto `. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 69 | ` esperado = { ` | Asigna ` {'ventasConfirmadas': '8000.00', 'cobros': '0.00', 'gastosOperativos': '250.00', 'resultadoParcial': '7750.00'} ` a ` esperado `. |
| 70 | ` "ventasConfirmadas": "8000.00", ` | Especifica el valor o tipo de ` ventasConfirmadas ` mediante ` "8000.00" `. |
| 71 | ` "cobros": "0.00", ` | Especifica el valor o tipo de ` cobros ` mediante ` "0.00" `. |
| 72 | ` "gastosOperativos": "250.00", ` | Especifica el valor o tipo de ` gastosOperativos ` mediante ` "250.00" `. |
| 73 | ` "resultadoParcial": "7750.00", ` | Especifica el valor o tipo de ` resultadoParcial ` mediante ` "7750.00" `. |
| 74 | ` } ` | Delimita la estructura de la instrucción de la línea 69. |
| 75 | ` respuesta = self.consultar_balance() ` | Asigna ` self.consultar_balance() ` a ` respuesta `. |
| 76 | ` self.assertNotIn("errors", respuesta) ` | Verifica que el elemento esté ausente. |
| 77 | ` self.assertEqual(respuesta["data"]["balanceGeneralInicioV2"], esperado) ` | Verifica que ambos valores sean iguales. |
| 79 | ` CobroVentaCabezas.objects.create( ` | Crea una instancia con los valores indicados. |
| 80 | ` venta=colectiva, fecha=date(2026, 11, 25), monto="1500.00", ` | Asigna o pasa ` colectiva, fecha=date(2026, 11, 25), monto="1500.00" ` al nombre ` venta `. |
| 81 | ` medio=CobroVentaCabezas.Medio.EFECTIVO, registrado_por=self.admin, ` | Asigna o pasa ` CobroVentaCabezas.Medio.EFECTIVO, registrado_por=self.admin ` al nombre ` medio `. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 83 | ` respuesta = self.consultar_balance() ` | Asigna ` self.consultar_balance() ` a ` respuesta `. |
| 84 | ` self.assertNotIn("errors", respuesta) ` | Verifica que el elemento esté ausente. |
| 85 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 86 | ` respuesta["data"]["balanceGeneralInicioV2"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` {**esperado, "cobros": "1500.00"}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 90 | ` def test_balance_requiere_sesion_administrativa(self): ` | Define la función ` test_balance_requiere_sesion_administrativa ` con los parámetros ` self `. |
| 91 | ` respuesta = self.consultar_balance() ` | Asigna ` self.consultar_balance() ` a ` respuesta `. |
| 92 | ` self.assertIsNone(respuesta["data"]) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 93 | ` self.assertIn("No tienes autorización", respuesta["errors"][0]["message"]) ` | Verifica que el elemento esté presente. |
