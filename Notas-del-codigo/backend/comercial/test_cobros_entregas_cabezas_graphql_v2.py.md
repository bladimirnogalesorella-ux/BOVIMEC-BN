# backend/comercial/test_cobros_entregas_cabezas_graphql_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_cobros_entregas_cabezas_graphql_v2.py)

159 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import UTC, date, datetime ` | Importa ` UTC, date, datetime ` desde ` datetime `. |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 3 | ` from unittest.mock import patch ` | Importa ` patch ` desde ` unittest.mock `. |
| 5 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 8 | ` from comercial.models import EntregaVentaCabezas, Venta ` | Importa ` EntregaVentaCabezas, Venta ` desde ` comercial.models `. |
| 9 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 10 | ` from ganado.models import Lote, MovimientoCabezasLote ` | Importa ` Lote, MovimientoCabezasLote ` desde ` ganado.models `. |
| 13 | ` class FechasEntregaCabezasGraphQLTests(TestCase): ` | Define la clase ` FechasEntregaCabezasGraphQLTests ` que hereda de ` TestCase `. |
| 14 | ` def test_programar_entrega_conserva_pendientes_hasta_registrar_la_entrega(self): ` | Define la función ` test_programar_entrega_conserva_pendientes_hasta_registrar_la_entrega ` con los parámetros ` self `. |
| 15 | ` admin = get_user_model().objects.create_user( ` | Asigna el resultado de ` get_user_model().objects.create_user ` a ` admin `. |
| 16 | ` username="admin-programacion", is_staff=True, ` | Asigna o pasa ` "admin-programacion", is_staff=True ` al nombre ` username `. |
| 17 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 18 | ` self.client.force_login(admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 19 | ` comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` comprador `. |
| 20 | ` nombres="Comprador", apellidos="Prueba", telefono="70000002", ` | Asigna o pasa ` "Comprador", apellidos="Prueba", telefono="70000002" ` al nombre ` nombres `. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 19. |
| 22 | ` lote = Lote.objects.create(codigo="AGENDA-01", nombre="Lote de prueba") ` | Asigna ` Lote.objects.create(codigo='AGENDA-01', nombre='Lote de prueba') ` a ` lote `. |
| 23 | ` with patch("django.utils.timezone.now", return_value=datetime( ` | Ejecuta el bloque bajo el contexto de el resultado de ` patch `. |
| 24 | ` 2026, 11, 25, 14, tzinfo=UTC, ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` )): ` | Delimita la estructura de la instrucción de la línea 23. |
| 26 | ` venta = Venta.objects.create( ` | Asigna el resultado de ` Venta.objects.create ` a ` venta `. |
| 27 | ` numero_venta="AGENDA-01", comprador=comprador, ` | Asigna o pasa ` "AGENDA-01", comprador=comprador ` al nombre ` numero_venta `. |
| 28 | ` estado="CONFIRMADA", total=Decimal("180000.00"), ` | Asigna o pasa ` "CONFIRMADA", total=Decimal("180000.00") ` al nombre ` estado `. |
| 29 | ` ) ` | Delimita la estructura de la instrucción de la línea 26. |
| 30 | ` MovimientoCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 31 | ` venta=venta, lote=lote, tipo=MovimientoCabezasLote.Tipo.VENTA, ` | Asigna o pasa ` venta, lote=lote, tipo=MovimientoCabezasLote.Tipo.VENTA ` al nombre ` venta `. |
| 32 | ` cantidad=6, fecha=date(2026, 11, 25), registrado_por=admin, ` | Asigna o pasa ` 6, fecha=date(2026, 11, 25), registrado_por=admin ` al nombre ` cantidad `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 35 | ` def ejecutar(consulta, instante, variables=None): ` | Define la función ` ejecutar ` con los parámetros ` consulta, instante, variables `. |
| 36 | ` with patch("django.utils.timezone.now", return_value=instante): ` | Ejecuta el bloque bajo el contexto de ` patch('django.utils.timezone.now', return_value=instante) `. |
| 37 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post('/graphql/', {'query': consulta, 'variables': variables or {}}, content_type='application/json').json ` a ` respuesta `. |
| 38 | ` "/graphql/", {"query": consulta, "variables": variables or {}}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 39 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 40 | ` ).json() ` | Invoca ` .json ` con los argumentos indicados. |
| 41 | ` self.assertNotIn("errors", respuesta) ` | Verifica que el elemento esté ausente. |
| 42 | ` return respuesta["data"] ` | Devuelve ` respuesta['data'] ` al llamador. |
| 44 | ` programar = """ ` | Asigna un texto de varias líneas a ` programar `. |
| 45 | ` mutation ($id: ID!, $fecha: Date!, $cantidad: Int!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 46 | ` programarEntregaVentaCabezasV2( ` | Invoca ` programarEntregaVentaCabezasV2 ` con los argumentos indicados. |
| 47 | ` ventaId: $id, fecha: $fecha, cantidad: $cantidad, lugar: "su casa" ` | Especifica el valor o tipo de ` ventaId ` mediante ` $id, fecha: $fecha, cantidad: $cantidad, lugar: "su casa" `. |
| 48 | ` ) { exito mensaje } ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 49 | ` } ` | Delimita la estructura de la instrucción de la línea 44. |
| 50 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 51 | ` registrar = """ ` | Asigna un texto de varias líneas a ` registrar `. |
| 52 | ` mutation ($id: ID!, $fecha: Date!, $cantidad: Int!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` registrarEntregaVentaCabezasV2( ` | Invoca ` registrarEntregaVentaCabezasV2 ` con los argumentos indicados. |
| 54 | ` ventaId: $id, fecha: $fecha, cantidad: $cantidad ` | Especifica el valor o tipo de ` ventaId ` mediante ` $id, fecha: $fecha, cantidad: $cantidad `. |
| 55 | ` ) { exito mensaje } ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 56 | ` } ` | Delimita la estructura de la instrucción de la línea 51. |
| 57 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 58 | ` cancelar = """ ` | Asigna un texto de varias líneas a ` cancelar `. |
| 59 | ` mutation ($id: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 60 | ` cancelarProgramacionEntregaVentaCabezasV2(ventaId: $id) { exito mensaje } ` | Invoca ` cancelarProgramacionEntregaVentaCabezasV2 ` con los argumentos indicados. |
| 61 | ` } ` | Delimita la estructura de la instrucción de la línea 58. |
| 62 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 63 | ` consultar = """ ` | Asigna un texto de varias líneas a ` consultar `. |
| 64 | ` query ($lote: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` balancesVentasCabezasLoteV2(loteId: $lote) { ` | Invoca ` balancesVentasCabezasLoteV2 ` con los argumentos indicados. |
| 66 | ` cantidadEntregada cantidadPendienteEntrega ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 67 | ` entregaProgramada { fecha cantidad lugar } ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 68 | ` } ` | Delimita la estructura de la instrucción de la línea 63. |
| 69 | ` } ` | Delimita la estructura de la instrucción de la línea 63. |
| 70 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 71 | ` antes = datetime(2026, 11, 26, 2, tzinfo=UTC) ` | Asigna ` datetime(2026, 11, 26, 2, tzinfo=UTC) ` a ` antes `. |
| 72 | ` despues = datetime(2026, 11, 30, 16, tzinfo=UTC) ` | Asigna ` datetime(2026, 11, 30, 16, tzinfo=UTC) ` a ` despues `. |
| 73 | ` datos = {"id": str(venta.pk), "fecha": "2026-11-30", "cantidad": 6} ` | Asigna ` {'id': str(venta.pk), 'fecha': '2026-11-30', 'cantidad': 6} ` a ` datos `. |
| 75 | ` resultado = ejecutar(programar, antes, {**datos, "cantidad": 7}) ` | Asigna ` ejecutar(programar, antes, {**datos, 'cantidad': 7}) ` a ` resultado `. |
| 76 | ` self.assertFalse(resultado["programarEntregaVentaCabezasV2"]["exito"]) ` | Verifica que la condición sea falsa. |
| 77 | ` resultado = ejecutar(programar, antes, {**datos, "fecha": "2026-11-25"}) ` | Asigna ` ejecutar(programar, antes, {**datos, 'fecha': '2026-11-25'}) ` a ` resultado `. |
| 78 | ` self.assertFalse(resultado["programarEntregaVentaCabezasV2"]["exito"]) ` | Verifica que la condición sea falsa. |
| 80 | ` resultado = ejecutar(programar, antes, datos) ` | Asigna ` ejecutar(programar, antes, datos) ` a ` resultado `. |
| 81 | ` self.assertTrue(resultado["programarEntregaVentaCabezasV2"]["exito"]) ` | Verifica que la condición sea verdadera. |
| 82 | ` resultado = ejecutar(registrar, antes, datos) ` | Asigna ` ejecutar(registrar, antes, datos) ` a ` resultado `. |
| 83 | ` self.assertFalse(resultado["registrarEntregaVentaCabezasV2"]["exito"]) ` | Verifica que la condición sea falsa. |
| 84 | ` lote_id = {"lote": str(lote.pk)} ` | Asigna ` {'lote': str(lote.pk)} ` a ` lote_id `. |
| 85 | ` balance = ejecutar(consultar, antes, lote_id)["balancesVentasCabezasLoteV2"][0] ` | Asigna ` ejecutar(consultar, antes, lote_id)['balancesVentasCabezasLoteV2'][0] ` a ` balance `. |
| 86 | ` self.assertEqual(balance, { ` | Verifica que ambos valores sean iguales. |
| 87 | ` "cantidadEntregada": 0, ` | Especifica el valor o tipo de ` cantidadEntregada ` mediante ` 0 `. |
| 88 | ` "cantidadPendienteEntrega": 6, ` | Especifica el valor o tipo de ` cantidadPendienteEntrega ` mediante ` 6 `. |
| 89 | ` "entregaProgramada": {"fecha": "2026-11-30", "cantidad": 6, "lugar": "su casa"}, ` | Especifica el valor o tipo de ` entregaProgramada ` mediante ` {"fecha": "2026-11-30", "cantidad": 6, "lugar": "su casa"} `. |
| 90 | ` }) ` | Delimita la estructura de la instrucción de la línea 86. |
| 91 | ` self.assertFalse(EntregaVentaCabezas.objects.filter(venta=venta).exists()) ` | Verifica que la condición sea falsa. |
| 93 | ` resultado = ejecutar(cancelar, antes, {"id": str(venta.pk)}) ` | Asigna ` ejecutar(cancelar, antes, {'id': str(venta.pk)}) ` a ` resultado `. |
| 94 | ` self.assertTrue(resultado["cancelarProgramacionEntregaVentaCabezasV2"]["exito"]) ` | Verifica que la condición sea verdadera. |
| 95 | ` balance = ejecutar(consultar, antes, lote_id)["balancesVentasCabezasLoteV2"][0] ` | Asigna ` ejecutar(consultar, antes, lote_id)['balancesVentasCabezasLoteV2'][0] ` a ` balance `. |
| 96 | ` self.assertIsNone(balance["entregaProgramada"]) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 97 | ` self.assertTrue(ejecutar(programar, antes, datos)["programarEntregaVentaCabezasV2"]["exito"]) ` | Verifica que la condición sea verdadera. |
| 99 | ` self.assertTrue(ejecutar( ` | Verifica que la condición sea verdadera. |
| 100 | ` registrar, despues, {**datos, "cantidad": 2}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 101 | ` )["registrarEntregaVentaCabezasV2"]["exito"]) ` | Aporta un valor o parte de la instrucción iniciada en la línea 99. |
| 102 | ` balance = ejecutar(consultar, despues, lote_id)["balancesVentasCabezasLoteV2"][0] ` | Asigna ` ejecutar(consultar, despues, lote_id)['balancesVentasCabezasLoteV2'][0] ` a ` balance `. |
| 103 | ` self.assertEqual(balance["entregaProgramada"]["cantidad"], 4) ` | Verifica que ambos valores sean iguales. |
| 104 | ` self.assertTrue(ejecutar( ` | Verifica que la condición sea verdadera. |
| 105 | ` registrar, despues, {**datos, "cantidad": 4}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 106 | ` )["registrarEntregaVentaCabezasV2"]["exito"]) ` | Aporta un valor o parte de la instrucción iniciada en la línea 104. |
| 107 | ` balance = ejecutar(consultar, despues, lote_id)["balancesVentasCabezasLoteV2"][0] ` | Asigna ` ejecutar(consultar, despues, lote_id)['balancesVentasCabezasLoteV2'][0] ` a ` balance `. |
| 108 | ` self.assertEqual(balance, { ` | Verifica que ambos valores sean iguales. |
| 109 | ` "cantidadEntregada": 6, ` | Especifica el valor o tipo de ` cantidadEntregada ` mediante ` 6 `. |
| 110 | ` "cantidadPendienteEntrega": 0, ` | Especifica el valor o tipo de ` cantidadPendienteEntrega ` mediante ` 0 `. |
| 111 | ` "entregaProgramada": None, ` | Especifica el valor o tipo de ` entregaProgramada ` mediante ` None `. |
| 112 | ` }) ` | Delimita la estructura de la instrucción de la línea 108. |
| 114 | ` def test_entrega_respeta_el_dia_de_bolivia_al_cambiar_la_fecha_utc(self): ` | Define la función ` test_entrega_respeta_el_dia_de_bolivia_al_cambiar_la_fecha_utc ` con los parámetros ` self `. |
| 115 | ` admin = get_user_model().objects.create_user( ` | Asigna el resultado de ` get_user_model().objects.create_user ` a ` admin `. |
| 116 | ` username="admin-entregas", ` | Asigna o pasa ` "admin-entregas" ` al nombre ` username `. |
| 117 | ` is_staff=True, ` | Asigna o pasa ` True ` al nombre ` is_staff `. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 119 | ` self.client.force_login(admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 120 | ` comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` comprador `. |
| 121 | ` nombres="Comprador", apellidos="Prueba", telefono="70000001", ` | Asigna o pasa ` "Comprador", apellidos="Prueba", telefono="70000001" ` al nombre ` nombres `. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 123 | ` lote = Lote.objects.create(codigo="FECHA-01", nombre="Lote de prueba") ` | Asigna ` Lote.objects.create(codigo='FECHA-01', nombre='Lote de prueba') ` a ` lote `. |
| 124 | ` venta = Venta.objects.create( ` | Asigna el resultado de ` Venta.objects.create ` a ` venta `. |
| 125 | ` numero_venta="FECHA-V01", ` | Asigna o pasa ` "FECHA-V01" ` al nombre ` numero_venta `. |
| 126 | ` comprador=comprador, ` | Asigna o pasa ` comprador ` al nombre ` comprador `. |
| 127 | ` estado="CONFIRMADA", ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` estado `. |
| 128 | ` total=Decimal("4000.00"), ` | Asigna o pasa ` Decimal("4000.00") ` al nombre ` total `. |
| 129 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 130 | ` Venta.objects.filter(pk=venta.pk).update( ` | Actualiza los campos indicados. |
| 131 | ` fecha=datetime(2026, 11, 26, 1, 16, tzinfo=UTC), ` | Asigna o pasa ` datetime(2026, 11, 26, 1, 16, tzinfo=UTC) ` al nombre ` fecha `. |
| 132 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 133 | ` MovimientoCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 134 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 135 | ` lote=lote, ` | Asigna o pasa ` lote ` al nombre ` lote `. |
| 136 | ` tipo=MovimientoCabezasLote.Tipo.VENTA, ` | Asigna o pasa ` MovimientoCabezasLote.Tipo.VENTA ` al nombre ` tipo `. |
| 137 | ` cantidad=2, ` | Asigna o pasa ` 2 ` al nombre ` cantidad `. |
| 138 | ` fecha=date(2026, 11, 26), ` | Asigna o pasa ` date(2026, 11, 26) ` al nombre ` fecha `. |
| 139 | ` registrado_por=admin, ` | Asigna o pasa ` admin ` al nombre ` registrado_por `. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 141 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 142 | ` mutation ($venta: ID!, $fecha: Date!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 143 | ` registrarEntregaVentaCabezasV2( ` | Invoca ` registrarEntregaVentaCabezasV2 ` con los argumentos indicados. |
| 144 | ` ventaId: $venta, fecha: $fecha, cantidad: 1 ` | Especifica el valor o tipo de ` ventaId ` mediante ` $venta, fecha: $fecha, cantidad: 1 `. |
| 145 | ` ) { exito mensaje } ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 146 | ` } ` | Delimita la estructura de la instrucción de la línea 141. |
| 147 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 141. |
| 148 | ` with patch("django.utils.timezone.now", return_value=datetime( ` | Ejecuta el bloque bajo el contexto de el resultado de ` patch `. |
| 149 | ` 2026, 11, 26, 1, 30, tzinfo=UTC, ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 150 | ` )): ` | Delimita la estructura de la instrucción de la línea 148. |
| 151 | ` for fecha, exito in [ ` | Recorre ` [('2026-11-24', False), ('2026-11-26', False), ('2026-11-25', True)] ` y asigna cada elemento a ` (fecha, exito) `. |
| 152 | ` ("2026-11-24", False), ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 153 | ` ("2026-11-26", False), ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 154 | ` ("2026-11-25", True), ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 155 | ` ]: ` | Delimita la estructura de la instrucción de la línea 151. |
| 156 | ` with self.subTest(fecha=fecha): ` | Ejecuta el bloque bajo el contexto de ` self.subTest(fecha=fecha) `. |
| 157 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post('/graphql/', {'query': consulta, 'variables': {'venta': str(venta.pk), 'fecha': fecha}}, content_type='application/js… ` a ` respuesta `. |
| 158 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 159 | ` {"query": consulta, "variables": { ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 160 | ` "venta": str(venta.pk), "fecha": fecha, ` | Especifica el valor o tipo de ` venta ` mediante ` str(venta.pk), "fecha": fecha `. |
| 161 | ` }}, ` | Delimita la estructura de la instrucción de la línea 157. |
| 162 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 163 | ` ).json() ` | Invoca ` .json ` con los argumentos indicados. |
| 164 | ` self.assertNotIn("errors", respuesta) ` | Verifica que el elemento esté ausente. |
| 165 | ` resultado = respuesta["data"]["registrarEntregaVentaCabezasV2"] ` | Asigna ` respuesta['data']['registrarEntregaVentaCabezasV2'] ` a ` resultado `. |
| 166 | ` self.assertEqual(resultado["exito"], exito, resultado["mensaje"]) ` | Verifica que ambos valores sean iguales. |
| 168 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 169 | ` EntregaVentaCabezas.objects.get(venta=venta).fecha, ` | Invoca ` EntregaVentaCabezas.objects.get ` con los argumentos indicados. |
| 170 | ` date(2026, 11, 25), ` | Invoca ` date ` con los argumentos indicados. |
| 171 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
