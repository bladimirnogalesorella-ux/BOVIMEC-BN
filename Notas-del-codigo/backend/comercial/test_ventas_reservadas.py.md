# backend/comercial/test_ventas_reservadas.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_ventas_reservadas.py)

327 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import timedelta ` | Importa ` timedelta ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 6 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 7 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 8 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 10 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 11 | ` from ganado.models import Ganado, Raza, Lote, MovimientoLote ` | Importa ` Ganado, Raza, Lote, MovimientoLote ` desde ` ganado.models `. |
| 12 | ` from comercial.models import Reserva, DetalleReserva, Venta ` | Importa ` Reserva, DetalleReserva, Venta ` desde ` comercial.models `. |
| 14 | ` from comercial.ventas_services import ( ` | Importa ` registrar_venta_pendiente, registrar_venta_reservada, confirmar_venta, cancelar_venta_pendiente ` desde ` comercial.ventas_services `. |
| 15 | ` registrar_venta_pendiente, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` registrar_venta_reservada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` confirmar_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` cancelar_venta_pendiente, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 20 | ` from comercial.reservas_services import ( ` | Importa ` registrar_reserva, cancelar_reserva, vencer_reserva_individual ` desde ` comercial.reservas_services `. |
| 21 | ` registrar_reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 22 | ` cancelar_reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 23 | ` vencer_reserva_individual, ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 24 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 27 | ` class VentasReservadasTests(TestCase): ` | Define la clase ` VentasReservadasTests ` que hereda de ` TestCase `. |
| 29 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 30 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 32 | ` self.admin = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.admin `. |
| 33 | ` username="admin_reservas_ventas", ` | Asigna o pasa ` "admin_reservas_ventas" ` al nombre ` username `. |
| 34 | ` email="adminrv@example.com", ` | Asigna o pasa ` "adminrv@example.com" ` al nombre ` email `. |
| 35 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 38 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 39 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 40 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 41 | ` telefono="70000001", ` | Asigna o pasa ` "70000001" ` al nombre ` telefono `. |
| 42 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 38. |
| 45 | ` self.otro_comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.otro_comprador `. |
| 46 | ` nombres="Pedro", ` | Asigna o pasa ` "Pedro" ` al nombre ` nombres `. |
| 47 | ` apellidos="Lopez", ` | Asigna o pasa ` "Lopez" ` al nombre ` apellidos `. |
| 48 | ` telefono="70000002", ` | Asigna o pasa ` "70000002" ` al nombre ` telefono `. |
| 49 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 50 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 52 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 53 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 52. |
| 56 | ` self.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote `. |
| 57 | ` codigo="LOTE-RV-001", ` | Asigna o pasa ` "LOTE-RV-001" ` al nombre ` codigo `. |
| 58 | ` nombre="Lote de pruebas reservadas", ` | Asigna o pasa ` "Lote de pruebas reservadas" ` al nombre ` nombre `. |
| 59 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 62 | ` self.animal1 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal1 `. |
| 63 | ` codigo="RV-001", ` | Asigna o pasa ` "RV-001" ` al nombre ` codigo `. |
| 64 | ` nombre_identificador="Toro reservado uno", ` | Asigna o pasa ` "Toro reservado uno" ` al nombre ` nombre_identificador `. |
| 65 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 66 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 67 | ` precio=Decimal("8500.00"), ` | Asigna o pasa ` Decimal("8500.00") ` al nombre ` precio `. |
| 68 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 69 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 70 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 71 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 73 | ` self.animal2 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal2 `. |
| 74 | ` codigo="RV-002", ` | Asigna o pasa ` "RV-002" ` al nombre ` codigo `. |
| 75 | ` nombre_identificador="Toro reservado dos", ` | Asigna o pasa ` "Toro reservado dos" ` al nombre ` nombre_identificador `. |
| 76 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 77 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 78 | ` precio=Decimal("7500.00"), ` | Asigna o pasa ` Decimal("7500.00") ` al nombre ` precio `. |
| 79 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 80 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 81 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 73. |
| 84 | ` self.reserva = registrar_reserva( ` | Asigna el resultado de ` registrar_reserva ` a ` self.reserva `. |
| 85 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 86 | ` ganado_ids=[ ` | Asigna o pasa ` [ ` al nombre ` ganado_ids `. |
| 87 | ` self.animal1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 88 | ` self.animal2.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 89 | ` ], ` | Delimita la estructura de la instrucción de la línea 84. |
| 90 | ` fecha_vencimiento=( ` | Asigna o pasa ` ( ` al nombre ` fecha_vencimiento `. |
| 91 | ` timezone.now() + timedelta(days=3) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 92 | ` ), ` | Delimita la estructura de la instrucción de la línea 84. |
| 93 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 94 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 96 | ` def registrar_venta(self, ids=None): ` | Define la función ` registrar_venta ` con los parámetros ` self, ids `. |
| 97 | ` if ids is None: ` | Ejecuta esta rama si se cumple ` ids is None `. |
| 98 | ` ids = [self.animal1.pk] ` | Asigna ` [self.animal1.pk] ` a ` ids `. |
| 100 | ` return registrar_venta_reservada( ` | Devuelve el resultado de ` registrar_venta_reservada ` al llamador. |
| 101 | ` reserva_id=self.reserva.pk, ` | Asigna o pasa ` self.reserva.pk ` al nombre ` reserva_id `. |
| 102 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 103 | ` { ` | Delimita la estructura de la instrucción de la línea 100. |
| 104 | ` "ganado_id": pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` pk `. |
| 105 | ` "precio_venta": "8500.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "8500.00" `. |
| 106 | ` } ` | Delimita la estructura de la instrucción de la línea 100. |
| 107 | ` for pk in ids ` | Recorre los elementos según ` pk in ids `. |
| 108 | ` ], ` | Delimita la estructura de la instrucción de la línea 100. |
| 109 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 110 | ` ) ` | Delimita la estructura de la instrucción de la línea 100. |
| 112 | ` def test_reserva_creada_correctamente(self): ` | Define la función ` test_reserva_creada_correctamente ` con los parámetros ` self `. |
| 113 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 114 | ` self.animal2.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 116 | ` self.assertEqual(self.reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 117 | ` self.assertEqual(self.animal1.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 118 | ` self.assertEqual(self.animal2.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 120 | ` def test_registrar_venta_reservada_pendiente(self): ` | Define la función ` test_registrar_venta_reservada_pendiente ` con los parámetros ` self `. |
| 121 | ` venta = self.registrar_venta() ` | Asigna ` self.registrar_venta() ` a ` venta `. |
| 123 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 124 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 125 | ` venta.reserva_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 126 | ` self.reserva.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 127 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 128 | ` self.assertIsNone(venta.comprador_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 130 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 131 | ` venta.reserva_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 132 | ` self.reserva.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 130. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 130. |
| 135 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 136 | ` venta.comprador_efectivo.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 137 | ` self.comprador.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 135. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 135. |
| 140 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 141 | ` self.assertEqual(self.animal1.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 143 | ` def test_confirmar_venta_parcial(self): ` | Define la función ` test_confirmar_venta_parcial ` con los parámetros ` self `. |
| 144 | ` venta = self.registrar_venta() ` | Asigna ` self.registrar_venta() ` a ` venta `. |
| 146 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 147 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 148 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 149 | ` ) ` | Delimita la estructura de la instrucción de la línea 146. |
| 151 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 152 | ` self.reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 153 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 154 | ` self.animal2.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 156 | ` self.assertEqual(venta.estado, "CONFIRMADA") ` | Verifica que ambos valores sean iguales. |
| 157 | ` self.assertEqual(self.reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 158 | ` self.assertEqual(self.animal1.estado, "VENDIDO") ` | Verifica que ambos valores sean iguales. |
| 159 | ` self.assertEqual(self.animal2.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 161 | ` self.assertIsNone(self.animal1.lote_actual_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 162 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 163 | ` self.animal2.lote_actual_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 164 | ` self.lote.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 162. |
| 165 | ` ) ` | Delimita la estructura de la instrucción de la línea 162. |
| 167 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 168 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 169 | ` ganado=self.animal1, ` | Asigna o pasa ` self.animal1 ` al nombre ` ganado `. |
| 170 | ` lote_origen=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_origen `. |
| 171 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 172 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 173 | ` ) ` | Delimita la estructura de la instrucción de la línea 167. |
| 175 | ` def test_confirmar_reserva_completa(self): ` | Define la función ` test_confirmar_reserva_completa ` con los parámetros ` self `. |
| 176 | ` venta = self.registrar_venta([ ` | Asigna el resultado de ` self.registrar_venta ` a ` venta `. |
| 177 | ` self.animal1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 178 | ` self.animal2.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 179 | ` ]) ` | Delimita la estructura de la instrucción de la línea 176. |
| 181 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 182 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 183 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 184 | ` ) ` | Delimita la estructura de la instrucción de la línea 181. |
| 186 | ` self.reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 187 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 188 | ` self.animal2.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 190 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 191 | ` self.reserva.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 192 | ` "CONCRETADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 193 | ` ) ` | Delimita la estructura de la instrucción de la línea 190. |
| 194 | ` self.assertEqual(self.animal1.estado, "VENDIDO") ` | Verifica que ambos valores sean iguales. |
| 195 | ` self.assertEqual(self.animal2.estado, "VENDIDO") ` | Verifica que ambos valores sean iguales. |
| 196 | ` self.assertFalse(self.animal1.publicado) ` | Verifica que la condición sea falsa. |
| 197 | ` self.assertFalse(self.animal2.publicado) ` | Verifica que la condición sea falsa. |
| 199 | ` def test_no_vender_reserva_vencida(self): ` | Define la función ` test_no_vender_reserva_vencida ` con los parámetros ` self `. |
| 200 | ` self.reserva.fecha_vencimiento = ( ` | Asigna ` timezone.now() - timedelta(hours=1) ` a ` self.reserva.fecha_vencimiento `. |
| 201 | ` timezone.now() - timedelta(hours=1) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 202 | ` ) ` | Delimita la estructura de la instrucción de la línea 200. |
| 203 | ` self.reserva.save( ` | Guarda los cambios de la instancia. |
| 204 | ` update_fields=["fecha_vencimiento"] ` | Asigna o pasa ` ["fecha_vencimiento"] ` al nombre ` update_fields `. |
| 205 | ` ) ` | Delimita la estructura de la instrucción de la línea 203. |
| 207 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 208 | ` self.registrar_venta() ` | Invoca ` self.registrar_venta ` con los argumentos indicados. |
| 210 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 212 | ` def test_no_confirmar_si_reserva_vencio(self): ` | Define la función ` test_no_confirmar_si_reserva_vencio ` con los parámetros ` self `. |
| 213 | ` venta = self.registrar_venta() ` | Asigna ` self.registrar_venta() ` a ` venta `. |
| 215 | ` self.reserva.fecha_vencimiento = ( ` | Asigna ` timezone.now() - timedelta(hours=1) ` a ` self.reserva.fecha_vencimiento `. |
| 216 | ` timezone.now() - timedelta(hours=1) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 215. |
| 218 | ` self.reserva.save( ` | Guarda los cambios de la instancia. |
| 219 | ` update_fields=["fecha_vencimiento"] ` | Asigna o pasa ` ["fecha_vencimiento"] ` al nombre ` update_fields `. |
| 220 | ` ) ` | Delimita la estructura de la instrucción de la línea 218. |
| 222 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 223 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 224 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 225 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 226 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 228 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 229 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 231 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 232 | ` self.assertEqual(self.animal1.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 234 | ` def test_no_vender_animal_ajeno_reserva(self): ` | Define la función ` test_no_vender_animal_ajeno_reserva ` con los parámetros ` self `. |
| 235 | ` otro_animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` otro_animal `. |
| 236 | ` codigo="RV-003", ` | Asigna o pasa ` "RV-003" ` al nombre ` codigo `. |
| 237 | ` nombre_identificador="Animal externo", ` | Asigna o pasa ` "Animal externo" ` al nombre ` nombre_identificador `. |
| 238 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 239 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 240 | ` precio=Decimal("6000.00"), ` | Asigna o pasa ` Decimal("6000.00") ` al nombre ` precio `. |
| 241 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 242 | ` ) ` | Delimita la estructura de la instrucción de la línea 235. |
| 244 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 245 | ` registrar_venta_reservada( ` | Invoca ` registrar_venta_reservada ` con los argumentos indicados. |
| 246 | ` reserva_id=self.reserva.pk, ` | Asigna o pasa ` self.reserva.pk ` al nombre ` reserva_id `. |
| 247 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 248 | ` { ` | Delimita la estructura de la instrucción de la línea 245. |
| 249 | ` "ganado_id": otro_animal.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` otro_animal.pk `. |
| 250 | ` "precio_venta": "6000.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "6000.00" `. |
| 251 | ` } ` | Delimita la estructura de la instrucción de la línea 245. |
| 252 | ` ], ` | Delimita la estructura de la instrucción de la línea 245. |
| 253 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 254 | ` ) ` | Delimita la estructura de la instrucción de la línea 245. |
| 256 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 258 | ` def test_no_duplicar_venta_pendiente(self): ` | Define la función ` test_no_duplicar_venta_pendiente ` con los parámetros ` self `. |
| 259 | ` self.registrar_venta() ` | Invoca ` self.registrar_venta ` con los argumentos indicados. |
| 261 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 262 | ` self.registrar_venta() ` | Invoca ` self.registrar_venta ` con los argumentos indicados. |
| 264 | ` self.assertEqual(Venta.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 266 | ` def test_cancelar_venta_mantiene_reserva(self): ` | Define la función ` test_cancelar_venta_mantiene_reserva ` con los parámetros ` self `. |
| 267 | ` venta = self.registrar_venta() ` | Asigna ` self.registrar_venta() ` a ` venta `. |
| 269 | ` cancelar_venta_pendiente( ` | Invoca ` cancelar_venta_pendiente ` con los argumentos indicados. |
| 270 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 271 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 272 | ` motivo="Comprador solicita cambio", ` | Asigna o pasa ` "Comprador solicita cambio" ` al nombre ` motivo `. |
| 273 | ` ) ` | Delimita la estructura de la instrucción de la línea 269. |
| 275 | ` self.reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 276 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 278 | ` self.assertEqual(self.reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 279 | ` self.assertEqual(self.animal1.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 281 | ` def test_venta_normal_rechaza_animal_reservado(self): ` | Define la función ` test_venta_normal_rechaza_animal_reservado ` con los parámetros ` self `. |
| 282 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 283 | ` registrar_venta_pendiente( ` | Invoca ` registrar_venta_pendiente ` con los argumentos indicados. |
| 284 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 285 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 286 | ` { ` | Delimita la estructura de la instrucción de la línea 283. |
| 287 | ` "ganado_id": self.animal1.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal1.pk `. |
| 288 | ` "precio_venta": "8500.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "8500.00" `. |
| 289 | ` } ` | Delimita la estructura de la instrucción de la línea 283. |
| 290 | ` ], ` | Delimita la estructura de la instrucción de la línea 283. |
| 291 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 292 | ` ) ` | Delimita la estructura de la instrucción de la línea 283. |
| 294 | ` def test_cancelar_reserva_parcial_no_libera_vendido(self): ` | Define la función ` test_cancelar_reserva_parcial_no_libera_vendido ` con los parámetros ` self `. |
| 295 | ` venta = self.registrar_venta() ` | Asigna ` self.registrar_venta() ` a ` venta `. |
| 296 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 297 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 298 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 299 | ` ) ` | Delimita la estructura de la instrucción de la línea 296. |
| 301 | ` cancelar_reserva( ` | Invoca ` cancelar_reserva ` con los argumentos indicados. |
| 302 | ` reserva_id=self.reserva.pk, ` | Asigna o pasa ` self.reserva.pk ` al nombre ` reserva_id `. |
| 303 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 304 | ` motivo="Se cancela el ganado restante", ` | Asigna o pasa ` "Se cancela el ganado restante" ` al nombre ` motivo `. |
| 305 | ` ) ` | Delimita la estructura de la instrucción de la línea 301. |
| 307 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 308 | ` self.animal2.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 310 | ` self.assertEqual(self.animal1.estado, "VENDIDO") ` | Verifica que ambos valores sean iguales. |
| 311 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 312 | ` self.animal2.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 313 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 311. |
| 314 | ` ) ` | Delimita la estructura de la instrucción de la línea 311. |
| 316 | ` def test_vencer_reserva_parcial_no_libera_vendido(self): ` | Define la función ` test_vencer_reserva_parcial_no_libera_vendido ` con los parámetros ` self `. |
| 317 | ` venta = self.registrar_venta() ` | Asigna ` self.registrar_venta() ` a ` venta `. |
| 318 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 319 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 320 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 321 | ` ) ` | Delimita la estructura de la instrucción de la línea 318. |
| 323 | ` ahora = timezone.now() ` | Asigna ` timezone.now() ` a ` ahora `. |
| 325 | ` self.reserva.fecha_vencimiento = ( ` | Asigna ` ahora - timedelta(minutes=1) ` a ` self.reserva.fecha_vencimiento `. |
| 326 | ` ahora - timedelta(minutes=1) ` | Invoca ` timedelta ` con los argumentos indicados. |
| 327 | ` ) ` | Delimita la estructura de la instrucción de la línea 325. |
| 328 | ` self.reserva.save( ` | Guarda los cambios de la instancia. |
| 329 | ` update_fields=["fecha_vencimiento"] ` | Asigna o pasa ` ["fecha_vencimiento"] ` al nombre ` update_fields `. |
| 330 | ` ) ` | Delimita la estructura de la instrucción de la línea 328. |
| 332 | ` resultado = vencer_reserva_individual( ` | Asigna el resultado de ` vencer_reserva_individual ` a ` resultado `. |
| 333 | ` reserva_id=self.reserva.pk, ` | Asigna o pasa ` self.reserva.pk ` al nombre ` reserva_id `. |
| 334 | ` ahora=ahora, ` | Asigna o pasa ` ahora ` al nombre ` ahora `. |
| 335 | ` ) ` | Delimita la estructura de la instrucción de la línea 332. |
| 337 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 338 | ` self.animal2.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 339 | ` self.reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 341 | ` self.assertTrue(resultado) ` | Verifica que la condición sea verdadera. |
| 342 | ` self.assertEqual(self.reserva.estado, "VENCIDA") ` | Verifica que ambos valores sean iguales. |
| 343 | ` self.assertEqual(self.animal1.estado, "VENDIDO") ` | Verifica que ambos valores sean iguales. |
| 344 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 345 | ` self.animal2.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 344. |
| 346 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 344. |
| 347 | ` ) ` | Delimita la estructura de la instrucción de la línea 344. |
| 349 | ` def test_no_confirmar_dos_veces(self): ` | Define la función ` test_no_confirmar_dos_veces ` con los parámetros ` self `. |
| 350 | ` venta = self.registrar_venta() ` | Asigna ` self.registrar_venta() ` a ` venta `. |
| 352 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 353 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 354 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 355 | ` ) ` | Delimita la estructura de la instrucción de la línea 352. |
| 357 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 358 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 359 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 360 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 361 | ` ) ` | Delimita la estructura de la instrucción de la línea 358. |
| 363 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 364 | ` Venta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 365 | ` estado="CONFIRMADA" ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` estado `. |
| 366 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 367 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 363. |
| 368 | ` ) ` | Delimita la estructura de la instrucción de la línea 363. |
| 370 | ` def test_no_confirmar_reserva_cancelada(self): ` | Define la función ` test_no_confirmar_reserva_cancelada ` con los parámetros ` self `. |
| 371 | ` venta = self.registrar_venta() ` | Asigna ` self.registrar_venta() ` a ` venta `. |
| 373 | ` cancelar_reserva( ` | Invoca ` cancelar_reserva ` con los argumentos indicados. |
| 374 | ` reserva_id=self.reserva.pk, ` | Asigna o pasa ` self.reserva.pk ` al nombre ` reserva_id `. |
| 375 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 376 | ` ) ` | Delimita la estructura de la instrucción de la línea 373. |
| 378 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 379 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 380 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 381 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 382 | ` ) ` | Delimita la estructura de la instrucción de la línea 379. |
| 384 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 385 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 387 | ` def test_rechazar_precio_negativo(self): ` | Define la función ` test_rechazar_precio_negativo ` con los parámetros ` self `. |
| 388 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 389 | ` registrar_venta_reservada( ` | Invoca ` registrar_venta_reservada ` con los argumentos indicados. |
| 390 | ` reserva_id=self.reserva.pk, ` | Asigna o pasa ` self.reserva.pk ` al nombre ` reserva_id `. |
| 391 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 392 | ` { ` | Delimita la estructura de la instrucción de la línea 389. |
| 393 | ` "ganado_id": self.animal1.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal1.pk `. |
| 394 | ` "precio_venta": "-100.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "-100.00" `. |
| 395 | ` } ` | Delimita la estructura de la instrucción de la línea 389. |
| 396 | ` ], ` | Delimita la estructura de la instrucción de la línea 389. |
| 397 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 398 | ` ) ` | Delimita la estructura de la instrucción de la línea 389. |
| 400 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
