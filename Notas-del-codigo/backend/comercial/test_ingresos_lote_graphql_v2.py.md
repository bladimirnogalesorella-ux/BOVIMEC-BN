# backend/comercial/test_ingresos_lote_graphql_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_ingresos_lote_graphql_v2.py)

143 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import UTC, date, datetime ` | Importa ` UTC, date, datetime ` desde ` datetime `. |
| 2 | ` from unittest.mock import patch ` | Importa ` patch ` desde ` unittest.mock `. |
| 4 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 5 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 7 | ` from comercial.models import DetalleVenta, Venta ` | Importa ` DetalleVenta, Venta ` desde ` comercial.models `. |
| 8 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 9 | ` from ganado.models import Ganado, Lote, MovimientoCabezasLote, MovimientoLote, Raza ` | Importa ` Ganado, Lote, MovimientoCabezasLote, MovimientoLote, Raza ` desde ` ganado.models `. |
| 12 | ` class IngresosLoteGraphQLTests(TestCase): ` | Define la clase ` IngresosLoteGraphQLTests ` que hereda de ` TestCase `. |
| 13 | ` def test_cobros_colectivos_e_ingresos_adicionales_se_reflejan_en_su_lote(self): ` | Define la función ` test_cobros_colectivos_e_ingresos_adicionales_se_reflejan_en_su_lote ` con los parámetros ` self `. |
| 14 | ` admin = get_user_model().objects.create_user(username="ingresos-admin", is_staff=True) ` | Asigna ` get_user_model().objects.create_user(username='ingresos-admin', is_staff=True) ` a ` admin `. |
| 15 | ` self.client.force_login(admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 16 | ` lote = Lote.objects.create(codigo="ING-01", nombre="Lote de ingresos") ` | Asigna ` Lote.objects.create(codigo='ING-01', nombre='Lote de ingresos') ` a ` lote `. |
| 17 | ` otro = Lote.objects.create(codigo="ING-02", nombre="Otro lote") ` | Asigna ` Lote.objects.create(codigo='ING-02', nombre='Otro lote') ` a ` otro `. |
| 18 | ` comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` comprador `. |
| 19 | ` nombres="Comprador", apellidos="Prueba", telefono="70000001", ` | Asigna o pasa ` "Comprador", apellidos="Prueba", telefono="70000001" ` al nombre ` nombres `. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 18. |
| 22 | ` def ejecutar(consulta, variables): ` | Define la función ` ejecutar ` con los parámetros ` consulta, variables `. |
| 23 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post('/graphql/', {'query': consulta, 'variables': variables}, content_type='application/json').json ` a ` respuesta `. |
| 24 | ` "/graphql/", {"query": consulta, "variables": variables}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 26 | ` ).json() ` | Invoca ` .json ` con los argumentos indicados. |
| 27 | ` self.assertNotIn("errors", respuesta) ` | Verifica que el elemento esté ausente. |
| 28 | ` return respuesta["data"] ` | Devuelve ` respuesta['data'] ` al llamador. |
| 30 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 31 | ` query ($lote: ID!, $inicio: Date!, $fin: Date!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 32 | ` resumenIngresosLoteV2(loteId: $lote, fechaInicio: $inicio, fechaFin: $fin) { ` | Invoca ` resumenIngresosLoteV2 ` con los argumentos indicados. |
| 33 | ` vendidoPeriodo cobradoPeriodo pendienteActual ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 34 | ` ventasColectivas { ventaId fechaVenta pendiente } ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 35 | ` cobros { monto fecha } ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 36 | ` cobrosColectivos { monto fecha } ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 37 | ` } ` | Delimita la estructura de la instrucción de la línea 30. |
| 38 | ` ingresosAdicionalesLoteV2(loteId: $lote, fechaInicio: $inicio, fechaFin: $fin) { ` | Invoca ` ingresosAdicionalesLoteV2 ` con los argumentos indicados. |
| 39 | ` concepto total ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 40 | ` } ` | Delimita la estructura de la instrucción de la línea 30. |
| 41 | ` } ` | Delimita la estructura de la instrucción de la línea 30. |
| 42 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 43 | ` registrar = """ ` | Asigna un texto de varias líneas a ` registrar `. |
| 44 | ` mutation ($lote: ID!, $venta: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` registrarCobroVentaCabezasV2( ` | Invoca ` registrarCobroVentaCabezasV2 ` con los argumentos indicados. |
| 46 | ` loteId: $lote, ventaId: $venta, monto: "120000.00", ` | Especifica el valor o tipo de ` loteId ` mediante ` $lote, ventaId: $venta, monto: "120000.00" `. |
| 47 | ` medio: "EFECTIVO", fecha: "2026-11-25" ` | Especifica el valor o tipo de ` medio ` mediante ` "EFECTIVO", fecha: "2026-11-25" `. |
| 48 | ` ) { exito mensaje } ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 49 | ` } ` | Delimita la estructura de la instrucción de la línea 43. |
| 50 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 51 | ` variables = {"lote": str(lote.pk), "inicio": "2026-11-01", "fin": "2026-11-25"} ` | Asigna ` {'lote': str(lote.pk), 'inicio': '2026-11-01', 'fin': '2026-11-25'} ` a ` variables `. |
| 53 | ` with patch("django.utils.timezone.now", return_value=datetime( ` | Ejecuta el bloque bajo el contexto de el resultado de ` patch `. |
| 54 | ` 2026, 11, 26, 3, tzinfo=UTC, ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 55 | ` )): ` | Delimita la estructura de la instrucción de la línea 53. |
| 56 | ` venta = Venta.objects.create( ` | Asigna el resultado de ` Venta.objects.create ` a ` venta `. |
| 57 | ` numero_venta="ING-V01", comprador=comprador, ` | Asigna o pasa ` "ING-V01", comprador=comprador ` al nombre ` numero_venta `. |
| 58 | ` estado="CONFIRMADA", total="360000.00", ` | Asigna o pasa ` "CONFIRMADA", total="360000.00" ` al nombre ` estado `. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 60 | ` MovimientoCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 61 | ` lote=lote, venta=venta, tipo="VENTA", cantidad=6, ` | Asigna o pasa ` lote, venta=venta, tipo="VENTA", cantidad=6 ` al nombre ` lote `. |
| 62 | ` fecha=date(2026, 11, 26), registrado_por=admin, ` | Asigna o pasa ` date(2026, 11, 26), registrado_por=admin ` al nombre ` fecha `. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 60. |
| 64 | ` antes = ejecutar(consulta, variables)["resumenIngresosLoteV2"] ` | Asigna ` ejecutar(consulta, variables)['resumenIngresosLoteV2'] ` a ` antes `. |
| 65 | ` self.assertEqual(antes["vendidoPeriodo"], "360000.00") ` | Verifica que ambos valores sean iguales. |
| 66 | ` self.assertEqual(antes["cobradoPeriodo"], "0.00") ` | Verifica que ambos valores sean iguales. |
| 67 | ` self.assertEqual(antes["ventasColectivas"], [{ ` | Verifica que ambos valores sean iguales. |
| 68 | ` "ventaId": str(venta.pk), "fechaVenta": "2026-11-25", "pendiente": "360000.00", ` | Especifica el valor o tipo de ` ventaId ` mediante ` str(venta.pk), "fechaVenta": "2026-11-25", "pendiente": "360000.00" `. |
| 69 | ` }]) ` | Delimita la estructura de la instrucción de la línea 67. |
| 71 | ` datos = {"lote": str(otro.pk), "venta": str(venta.pk)} ` | Asigna ` {'lote': str(otro.pk), 'venta': str(venta.pk)} ` a ` datos `. |
| 72 | ` self.assertFalse(ejecutar(registrar, datos)["registrarCobroVentaCabezasV2"]["exito"]) ` | Verifica que la condición sea falsa. |
| 73 | ` datos["lote"] = str(lote.pk) ` | Asigna ` str(lote.pk) ` a ` datos['lote'] `. |
| 74 | ` resultado = ejecutar(registrar, datos)["registrarCobroVentaCabezasV2"] ` | Asigna ` ejecutar(registrar, datos)['registrarCobroVentaCabezasV2'] ` a ` resultado `. |
| 75 | ` self.assertTrue(resultado["exito"], resultado["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 77 | ` extra = ejecutar(""" ` | Asigna ` ejecutar('\n mutation ($lote: ID!) {\n registrarIngresoAdicionalLoteV2(datos: {\n loteId: $lote, categoria: "SUBPRODUCTOS", concepto: … ` a ` extra `. |
| 78 | ` mutation ($lote: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 79 | ` registrarIngresoAdicionalLoteV2(datos: { ` | Invoca ` registrarIngresoAdicionalLoteV2 ` con los argumentos indicados. |
| 80 | ` loteId: $lote, categoria: "SUBPRODUCTOS", concepto: "Subproducto", ` | Especifica el valor o tipo de ` loteId ` mediante ` $lote, categoria: "SUBPRODUCTOS", concepto: "Subproducto" `. |
| 81 | ` cantidad: "2.500", unidad: "KG", precioUnitario: "11.25", ` | Especifica el valor o tipo de ` cantidad ` mediante ` "2.500", unidad: "KG", precioUnitario: "11.25" `. |
| 82 | ` fecha: "2026-11-25" ` | Especifica el valor o tipo de ` fecha ` mediante ` "2026-11-25" `. |
| 83 | ` }) { exito mensaje } ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 84 | ` } ` | Delimita la estructura de la instrucción de la línea 77. |
| 85 | ` """, {"lote": str(lote.pk)})["registrarIngresoAdicionalLoteV2"] ` | Invoca ` str ` con los argumentos indicados. |
| 86 | ` self.assertTrue(extra["exito"], extra["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 88 | ` despues = ejecutar(consulta, variables) ` | Asigna ` ejecutar(consulta, variables) ` a ` despues `. |
| 89 | ` resumen = despues["resumenIngresosLoteV2"] ` | Asigna ` despues['resumenIngresosLoteV2'] ` a ` resumen `. |
| 90 | ` self.assertEqual(resumen["cobradoPeriodo"], "120000.00") ` | Verifica que ambos valores sean iguales. |
| 91 | ` self.assertEqual(resumen["pendienteActual"], "240000.00") ` | Verifica que ambos valores sean iguales. |
| 92 | ` self.assertEqual(resumen["cobrosColectivos"], [ ` | Verifica que ambos valores sean iguales. |
| 93 | ` {"monto": "120000.00", "fecha": "2026-11-25"}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 92. |
| 94 | ` ]) ` | Delimita la estructura de la instrucción de la línea 92. |
| 95 | ` self.assertEqual(despues["ingresosAdicionalesLoteV2"], [ ` | Verifica que ambos valores sean iguales. |
| 96 | ` {"concepto": "Subproducto", "total": "28.13"}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 97 | ` ]) ` | Delimita la estructura de la instrucción de la línea 95. |
| 98 | ` general = ejecutar(""" ` | Asigna ` ejecutar('\n query {\n balanceGeneralInicioV2 {\n ventasConfirmadas cobros ingresosAdicionales resultadoParcial\n }\n }\n ', {})['bala… ` a ` general `. |
| 99 | ` query { ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` balanceGeneralInicioV2 { ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 101 | ` ventasConfirmadas cobros ingresosAdicionales resultadoParcial ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 102 | ` } ` | Delimita la estructura de la instrucción de la línea 98. |
| 103 | ` } ` | Delimita la estructura de la instrucción de la línea 98. |
| 104 | ` """, {})["balanceGeneralInicioV2"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 105 | ` self.assertEqual(general, { ` | Verifica que ambos valores sean iguales. |
| 106 | ` "ventasConfirmadas": "360000.00", "cobros": "120000.00", ` | Especifica el valor o tipo de ` ventasConfirmadas ` mediante ` "360000.00", "cobros": "120000.00" `. |
| 107 | ` "ingresosAdicionales": "28.13", "resultadoParcial": "360028.13", ` | Especifica el valor o tipo de ` ingresosAdicionales ` mediante ` "28.13", "resultadoParcial": "360028.13" `. |
| 108 | ` }) ` | Delimita la estructura de la instrucción de la línea 105. |
| 109 | ` sin_cobro = ejecutar(consulta, {**variables, "fin": "2026-11-24"}) ` | Asigna ` ejecutar(consulta, {**variables, 'fin': '2026-11-24'}) ` a ` sin_cobro `. |
| 110 | ` self.assertEqual(sin_cobro["resumenIngresosLoteV2"]["cobradoPeriodo"], "0.00") ` | Verifica que ambos valores sean iguales. |
| 111 | ` self.assertEqual(sin_cobro["ingresosAdicionalesLoteV2"], []) ` | Verifica que ambos valores sean iguales. |
| 113 | ` individual = Venta.objects.create( ` | Asigna el resultado de ` Venta.objects.create ` a ` individual `. |
| 114 | ` numero_venta="ING-V02", comprador=comprador, ` | Asigna o pasa ` "ING-V02", comprador=comprador ` al nombre ` numero_venta `. |
| 115 | ` estado="CONFIRMADA", total="1000.00", ` | Asigna o pasa ` "CONFIRMADA", total="1000.00" ` al nombre ` estado `. |
| 116 | ` ) ` | Delimita la estructura de la instrucción de la línea 113. |
| 117 | ` animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` animal `. |
| 118 | ` codigo="ING-A01", nombre_identificador="Bovino de prueba", ` | Asigna o pasa ` "ING-A01", nombre_identificador="Bovino de prueba" ` al nombre ` codigo `. |
| 119 | ` raza=Raza.objects.create(nombre="Brahman"), sexo="MACHO", ` | Asigna o pasa ` Raza.objects.create(nombre="Brahman"), sexo="MACHO" ` al nombre ` raza `. |
| 120 | ` estado="VENDIDO", precio="1000.00", ` | Asigna o pasa ` "VENDIDO", precio="1000.00" ` al nombre ` estado `. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 122 | ` detalle = DetalleVenta.objects.create( ` | Asigna el resultado de ` DetalleVenta.objects.create ` a ` detalle `. |
| 123 | ` venta=individual, ganado=animal, precio_venta="1000.00", ` | Asigna o pasa ` individual, ganado=animal, precio_venta="1000.00" ` al nombre ` venta `. |
| 124 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 125 | ` MovimientoLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 126 | ` ganado=animal, lote_origen=lote, tipo_movimiento="SALIDA", ` | Asigna o pasa ` animal, lote_origen=lote, tipo_movimiento="SALIDA" ` al nombre ` ganado `. |
| 127 | ` motivo="Salida por venta ING-V02", usuario=admin, ` | Asigna o pasa ` "Salida por venta ING-V02", usuario=admin ` al nombre ` motivo `. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 125. |
| 129 | ` abono = ejecutar(""" ` | Asigna ` ejecutar('\n mutation ($lote: ID!, $detalle: ID!) {\n registrarCobroDetalleV2(\n loteId: $lote, detalleId: $detalle, fecha: "2026-11-2… ` a ` abono `. |
| 130 | ` mutation ($lote: ID!, $detalle: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 131 | ` registrarCobroDetalleV2( ` | Invoca ` registrarCobroDetalleV2 ` con los argumentos indicados. |
| 132 | ` loteId: $lote, detalleId: $detalle, fecha: "2026-11-25", ` | Especifica el valor o tipo de ` loteId ` mediante ` $lote, detalleId: $detalle, fecha: "2026-11-25" `. |
| 133 | ` monto: "200.00", medio: "QR" ` | Especifica el valor o tipo de ` monto ` mediante ` "200.00", medio: "QR" `. |
| 134 | ` ) { exito mensaje } ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 135 | ` } ` | Delimita la estructura de la instrucción de la línea 129. |
| 136 | ` """, {"lote": str(lote.pk), "detalle": str(detalle.pk)})["registrarCobroDetalleV2"] ` | Invoca ` str ` con los argumentos indicados. |
| 137 | ` self.assertTrue(abono["exito"], abono["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 138 | ` otro_ingreso = ejecutar(""" ` | Asigna ` ejecutar('\n mutation ($lote: ID!) {\n registrarIngresoAdicionalLoteV2(datos: {\n loteId: $lote, categoria: "OTROS", concepto: "Otro i… ` a ` otro_ingreso `. |
| 139 | ` mutation ($lote: ID!) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 140 | ` registrarIngresoAdicionalLoteV2(datos: { ` | Invoca ` registrarIngresoAdicionalLoteV2 ` con los argumentos indicados. |
| 141 | ` loteId: $lote, categoria: "OTROS", concepto: "Otro ingreso", ` | Especifica el valor o tipo de ` loteId ` mediante ` $lote, categoria: "OTROS", concepto: "Otro ingreso" `. |
| 142 | ` cantidad: "1", unidad: "UNIDAD", precioUnitario: "25.00", ` | Especifica el valor o tipo de ` cantidad ` mediante ` "1", unidad: "UNIDAD", precioUnitario: "25.00" `. |
| 143 | ` fecha: "2026-11-25" ` | Especifica el valor o tipo de ` fecha ` mediante ` "2026-11-25" `. |
| 144 | ` }) { exito mensaje } ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 145 | ` } ` | Delimita la estructura de la instrucción de la línea 138. |
| 146 | ` """, {"lote": str(lote.pk)})["registrarIngresoAdicionalLoteV2"] ` | Invoca ` str ` con los argumentos indicados. |
| 147 | ` self.assertTrue(otro_ingreso["exito"], otro_ingreso["mensaje"]) ` | Verifica que la condición sea verdadera. |
| 149 | ` combinado = ejecutar(consulta, variables) ` | Asigna ` ejecutar(consulta, variables) ` a ` combinado `. |
| 150 | ` resumen = combinado["resumenIngresosLoteV2"] ` | Asigna ` combinado['resumenIngresosLoteV2'] ` a ` resumen `. |
| 151 | ` self.assertEqual(resumen["cobradoPeriodo"], "120200.00") ` | Verifica que ambos valores sean iguales. |
| 152 | ` self.assertEqual(resumen["vendidoPeriodo"], "361000.00") ` | Verifica que ambos valores sean iguales. |
| 153 | ` self.assertEqual(resumen["pendienteActual"], "240800.00") ` | Verifica que ambos valores sean iguales. |
| 154 | ` self.assertEqual(resumen["cobros"], [{"monto": "200.00", "fecha": "2026-11-25"}]) ` | Verifica que ambos valores sean iguales. |
| 155 | ` self.assertEqual(len(combinado["ingresosAdicionalesLoteV2"]), 2) ` | Verifica que ambos valores sean iguales. |
