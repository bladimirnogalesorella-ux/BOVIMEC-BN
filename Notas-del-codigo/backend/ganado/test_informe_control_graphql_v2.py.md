# backend/ganado/test_informe_control_graphql_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/ganado/test_informe_control_graphql_v2.py)

120 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import UTC, date, datetime, time ` | Importa ` UTC, date, datetime, time ` desde ` datetime `. |
| 2 | ` from unittest.mock import patch ` | Importa ` patch ` desde ` unittest.mock `. |
| 4 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 5 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 7 | ` from alimentacion.models import Alimento, ConsumoAlimento ` | Importa ` Alimento, ConsumoAlimento ` desde ` alimentacion.models `. |
| 8 | ` from comercial.models import DetalleVenta, Venta ` | Importa ` DetalleVenta, Venta ` desde ` comercial.models `. |
| 9 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 10 | ` from finanzas.models import CompraCabezasLote, CompraGanado, DetalleCompraGanado, ProveedorGanado ` | Importa ` CompraCabezasLote, CompraGanado, DetalleCompraGanado, ProveedorGanado ` desde ` finanzas.models `. |
| 11 | ` from ganado.models import ( ` | Importa ` ConversionAlimenticiaLote, Ganado, Lote, MovimientoCabezasLote, MovimientoLote, Pesaje, PesajeGrupalLote, Raza, TratamientoLote ` desde ` ganado.models `. |
| 12 | ` ConversionAlimenticiaLote, Ganado, Lote, MovimientoCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 13 | ` MovimientoLote, Pesaje, PesajeGrupalLote, Raza, TratamientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 11. |
| 17 | ` class InformeControlLoteGraphQLTests(TestCase): ` | Define la clase ` InformeControlLoteGraphQLTests ` que hereda de ` TestCase `. |
| 18 | ` def test_reune_registros_del_lote_en_la_semana_y_conserva_el_historial(self): ` | Define la función ` test_reune_registros_del_lote_en_la_semana_y_conserva_el_historial ` con los parámetros ` self `. |
| 19 | ` admin = get_user_model().objects.create_user(username="admin-informe", is_staff=True) ` | Asigna ` get_user_model().objects.create_user(username='admin-informe', is_staff=True) ` a ` admin `. |
| 20 | ` self.client.force_login(admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 21 | ` lote = Lote.objects.create(codigo="INF-01", nombre="Lote informe") ` | Asigna ` Lote.objects.create(codigo='INF-01', nombre='Lote informe') ` a ` lote `. |
| 22 | ` otro = Lote.objects.create(codigo="INF-02", nombre="Otro lote") ` | Asigna ` Lote.objects.create(codigo='INF-02', nombre='Otro lote') ` a ` otro `. |
| 23 | ` dia = date(2026, 11, 24) ` | Asigna ` date(2026, 11, 24) ` a ` dia `. |
| 24 | ` anterior = date(2026, 11, 22) ` | Asigna ` date(2026, 11, 22) ` a ` anterior `. |
| 25 | ` alimento = Alimento.objects.create(nombre="Heno") ` | Asigna ` Alimento.objects.create(nombre='Heno') ` a ` alimento `. |
| 26 | ` for origen, fecha, kg in [(lote, dia, "125.50"), (lote, anterior, "75"), (otro, dia, "900")]: ` | Recorre ` [(lote, dia, '125.50'), (lote, anterior, '75'), (otro, dia, '900')] ` y asigna cada elemento a ` (origen, fecha, kg) `. |
| 27 | ` ConsumoAlimento.objects.create( ` | Crea una instancia con los valores indicados. |
| 28 | ` alimento=alimento, lote=origen, fecha=fecha, cantidad_kg=kg, registrado_por=admin, ` | Asigna o pasa ` alimento, lote=origen, fecha=fecha, cantidad_kg=kg, registrado_por=admin ` al nombre ` alimento `. |
| 29 | ` ) ` | Delimita la estructura de la instrucción de la línea 27. |
| 30 | ` PesajeGrupalLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 31 | ` lote=lote, cantidad_bovinos=12, peso_promedio_kg="350.00", ` | Asigna o pasa ` lote, cantidad_bovinos=12, peso_promedio_kg="350.00" ` al nombre ` lote `. |
| 32 | ` fecha_pesaje=dia, observacion="Pesaje de control", ` | Asigna o pasa ` dia, observacion="Pesaje de control" ` al nombre ` fecha_pesaje `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 34 | ` bovino = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` bovino `. |
| 35 | ` codigo="INF-B1", nombre_identificador="Bovino trasladado", ` | Asigna o pasa ` "INF-B1", nombre_identificador="Bovino trasladado" ` al nombre ` codigo `. |
| 36 | ` raza=Raza.objects.create(nombre="Brahman"), ` | Asigna o pasa ` Raza.objects.create(nombre="Brahman") ` al nombre ` raza `. |
| 37 | ` sexo="MACHO", precio="2000.00", lote_actual=otro, ` | Asigna o pasa ` "MACHO", precio="2000.00", lote_actual=otro ` al nombre ` sexo `. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 39 | ` Pesaje.objects.create(ganado=bovino, fecha_pesaje=dia, peso="320.00") ` | Crea una instancia con los valores indicados. |
| 40 | ` with patch("django.utils.timezone.now", return_value=datetime(2026, 11, 25, 14, tzinfo=UTC)): ` | Ejecuta el bloque bajo el contexto de ` patch('django.utils.timezone.now', return_value=datetime(2026, 11, 25, 14, tzinfo=UTC)) `. |
| 41 | ` MovimientoLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 42 | ` ganado=bovino, lote_origen=lote, lote_destino=otro, ` | Asigna o pasa ` bovino, lote_origen=lote, lote_destino=otro ` al nombre ` ganado `. |
| 43 | ` tipo_movimiento="TRASLADO", usuario=admin, ` | Asigna o pasa ` "TRASLADO", usuario=admin ` al nombre ` tipo_movimiento `. |
| 44 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 45 | ` MovimientoCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 46 | ` lote=lote, tipo="BAJA", cantidad=2, fecha=dia, causa="Causa registrada", ` | Asigna o pasa ` lote, tipo="BAJA", cantidad=2, fecha=dia, causa="Causa registrada" ` al nombre ` lote `. |
| 47 | ` registrado_por=admin, ` | Asigna o pasa ` admin ` al nombre ` registrado_por `. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 49 | ` TratamientoLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 50 | ` lote=lote, fecha=dia, hora=time(10), tipo="VITAMINA", ` | Asigna o pasa ` lote, fecha=dia, hora=time(10), tipo="VITAMINA" ` al nombre ` lote `. |
| 51 | ` medicamento="Tratamiento de prueba", dosis="2.00", unidad="mL", ` | Asigna o pasa ` "Tratamiento de prueba", dosis="2.00", unidad="mL" ` al nombre ` medicamento `. |
| 52 | ` via="Oral", duracion_dias=1, ` | Asigna o pasa ` "Oral", duracion_dias=1 ` al nombre ` via `. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 49. |
| 54 | ` ConversionAlimenticiaLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 55 | ` lote=lote, fecha_inicio=anterior, fecha_fin=dia, cantidad_bovinos=5, ` | Asigna o pasa ` lote, fecha_inicio=anterior, fecha_fin=dia, cantidad_bovinos=5 ` al nombre ` lote `. |
| 56 | ` peso_inicial_kg="300.00", peso_final_kg="305.00", alimento_consumido_kg="125.50", ` | Asigna o pasa ` "300.00", peso_final_kg="305.00", alimento_consumido_kg="125.50" ` al nombre ` peso_inicial_kg `. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 58 | ` proveedor = ProveedorGanado.objects.create(nombre="Proveedor de prueba") ` | Asigna ` ProveedorGanado.objects.create(nombre='Proveedor de prueba') ` a ` proveedor `. |
| 59 | ` CompraCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 60 | ` lote=lote, proveedor=proveedor, tipo=CompraCabezasLote.TIPO_ADICIONAL, ` | Asigna o pasa ` lote, proveedor=proveedor, tipo=CompraCabezasLote.TIPO_ADICIONAL ` al nombre ` lote `. |
| 61 | ` fecha_compra=dia, cantidad=3, precio_unitario="500.25", ` | Asigna o pasa ` dia, cantidad=3, precio_unitario="500.25" ` al nombre ` fecha_compra `. |
| 62 | ` ) ` | Delimita la estructura de la instrucción de la línea 59. |
| 63 | ` CompraCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 64 | ` lote=otro, fecha_compra=dia, cantidad=2, precio_unitario="950.00", ` | Asigna o pasa ` otro, fecha_compra=dia, cantidad=2, precio_unitario="950.00" ` al nombre ` lote `. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 63. |
| 66 | ` compra = CompraGanado.objects.create(proveedor=proveedor, fecha_compra=dia) ` | Asigna ` CompraGanado.objects.create(proveedor=proveedor, fecha_compra=dia) ` a ` compra `. |
| 67 | ` DetalleCompraGanado.objects.create(compra=compra, ganado=bovino, precio_compra="700.50") ` | Crea una instancia con los valores indicados. |
| 69 | ` comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` comprador `. |
| 70 | ` nombres="Comprador", apellidos="Prueba", telefono="70000001", ` | Asigna o pasa ` "Comprador", apellidos="Prueba", telefono="70000001" ` al nombre ` nombres `. |
| 71 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 72 | ` with patch("django.utils.timezone.now", return_value=datetime(2026, 11, 25, 2, tzinfo=UTC)): ` | Ejecuta el bloque bajo el contexto de ` patch('django.utils.timezone.now', return_value=datetime(2026, 11, 25, 2, tzinfo=UTC)) `. |
| 73 | ` colectiva = Venta.objects.create( ` | Asigna el resultado de ` Venta.objects.create ` a ` colectiva `. |
| 74 | ` numero_venta="INF-V1", comprador=comprador, estado="CONFIRMADA", total="2500.00", ` | Asigna o pasa ` "INF-V1", comprador=comprador, estado="CONFIRMADA", total="2500.00" ` al nombre ` numero_venta `. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 73. |
| 76 | ` pendiente = Venta.objects.create( ` | Asigna el resultado de ` Venta.objects.create ` a ` pendiente `. |
| 77 | ` numero_venta="INF-V2", comprador=comprador, estado="PENDIENTE", total="999.00", ` | Asigna o pasa ` "INF-V2", comprador=comprador, estado="PENDIENTE", total="999.00" ` al nombre ` numero_venta `. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 76. |
| 79 | ` individual = Venta.objects.create( ` | Asigna el resultado de ` Venta.objects.create ` a ` individual `. |
| 80 | ` numero_venta="INF-V3", comprador=comprador, estado="CONFIRMADA", total="1900.00", ` | Asigna o pasa ` "INF-V3", comprador=comprador, estado="CONFIRMADA", total="1900.00" ` al nombre ` numero_venta `. |
| 81 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 82 | ` vendido = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` vendido `. |
| 83 | ` codigo="INF-B2", nombre_identificador="Bovino vendido", raza=bovino.raza, ` | Asigna o pasa ` "INF-B2", nombre_identificador="Bovino vendido", raza=bovino.raza ` al nombre ` codigo `. |
| 84 | ` sexo="MACHO", estado="VENDIDO", precio="1900.00", ` | Asigna o pasa ` "MACHO", estado="VENDIDO", precio="1900.00" ` al nombre ` sexo `. |
| 85 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 86 | ` DetalleVenta.objects.create(venta=individual, ganado=vendido, precio_venta="1900.00") ` | Crea una instancia con los valores indicados. |
| 87 | ` MovimientoLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 88 | ` ganado=vendido, lote_origen=lote, tipo_movimiento="SALIDA", ` | Asigna o pasa ` vendido, lote_origen=lote, tipo_movimiento="SALIDA" ` al nombre ` ganado `. |
| 89 | ` motivo="Salida por venta INF-V3", usuario=admin, ` | Asigna o pasa ` "Salida por venta INF-V3", usuario=admin ` al nombre ` motivo `. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 91 | ` for venta in (colectiva, pendiente): ` | Recorre ` (colectiva, pendiente) ` y asigna cada elemento a ` venta `. |
| 92 | ` MovimientoCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 93 | ` lote=lote, venta=venta, tipo="VENTA", cantidad=2, ` | Asigna o pasa ` lote, venta=venta, tipo="VENTA", cantidad=2 ` al nombre ` lote `. |
| 94 | ` fecha=date(2026, 11, 25), registrado_por=admin, ` | Asigna o pasa ` date(2026, 11, 25), registrado_por=admin ` al nombre ` fecha `. |
| 95 | ` ) ` | Delimita la estructura de la instrucción de la línea 92. |
| 97 | ` def informe(desde=None): ` | Define la función ` informe ` con los parámetros ` desde `. |
| 98 | ` consulta = """ ` | Asigna un texto de varias líneas a ` consulta `. |
| 99 | ` query ($lote: ID!, $desde: Date, $hasta: Date) { ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` informeControlLoteV2(loteId: $lote, fechaInicio: $desde, fechaFin: $hasta) { ` | Invoca ` informeControlLoteV2 ` con los argumentos indicados. |
| 101 | ` loteNombre hasta ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 102 | ` registros { fecha tipo detalle valor cantidad observacion } ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 103 | ` } ` | Delimita la estructura de la instrucción de la línea 98. |
| 104 | ` } ` | Delimita la estructura de la instrucción de la línea 98. |
| 105 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 106 | ` with patch("django.utils.timezone.now", return_value=datetime(2026, 11, 26, 3, tzinfo=UTC)): ` | Ejecuta el bloque bajo el contexto de ` patch('django.utils.timezone.now', return_value=datetime(2026, 11, 26, 3, tzinfo=UTC)) `. |
| 107 | ` respuesta = self.client.post("/graphql/", { ` | Asigna el resultado de ` self.client.post('/graphql/', {'query': consulta, 'variables': {'lote': str(lote.pk), 'desde': desde, 'hasta': '2026-11-29'}}, content… ` a ` respuesta `. |
| 108 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 109 | ` "variables": {"lote": str(lote.pk), "desde": desde, "hasta": "2026-11-29"}, ` | Especifica el valor o tipo de ` variables ` mediante ` {"lote": str(lote.pk), "desde": desde, "hasta": "2026-11-29"} `. |
| 110 | ` }, content_type="application/json").json() ` | Invoca ` .json ` con los argumentos indicados. |
| 111 | ` self.assertNotIn("errors", respuesta) ` | Verifica que el elemento esté ausente. |
| 112 | ` return respuesta["data"]["informeControlLoteV2"] ` | Devuelve ` respuesta['data']['informeControlLoteV2'] ` al llamador. |
| 114 | ` semanal = informe("2026-11-23") ` | Asigna ` informe('2026-11-23') ` a ` semanal `. |
| 115 | ` self.assertEqual(semanal["loteNombre"], "Lote informe") ` | Verifica que ambos valores sean iguales. |
| 116 | ` self.assertEqual(semanal["hasta"], "2026-11-25") ` | Verifica que ambos valores sean iguales. |
| 117 | ` registros = semanal["registros"] ` | Asigna ` semanal['registros'] ` a ` registros `. |
| 118 | ` self.assertEqual({(fila["tipo"], fila["valor"]) for fila in registros}, { ` | Verifica que ambos valores sean iguales. |
| 119 | ` ("PESAJE_GRUPAL", "350.00"), ("PESAJE_INDIVIDUAL", "320.00"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 120 | ` ("ALIMENTACION", "125.50"), ("MORTALIDAD", "2"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 121 | ` ("TRATAMIENTO", "1"), ("CONVERSION", "5.02"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 122 | ` ("COMPRA", "1500.75"), ("COMPRA", "700.50"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 123 | ` ("VENTA", "2500.00"), ("VENTA", "1900.00"), ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 124 | ` }) ` | Delimita la estructura de la instrucción de la línea 118. |
| 125 | ` self.assertEqual(len(registros), 10) ` | Verifica que ambos valores sean iguales. |
| 126 | ` self.assertTrue(all(fila["fecha"] == "2026-11-24" for fila in registros)) ` | Verifica que la condición sea verdadera. |
| 127 | ` self.assertEqual(len(informe()["registros"]), 11) ` | Verifica que ambos valores sean iguales. |
