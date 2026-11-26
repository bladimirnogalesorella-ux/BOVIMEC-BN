# backend/comercial/test_ventas_reservadas_graphql.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_ventas_reservadas_graphql.py)

268 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import json ` | Importa ` json `. |
| 3 | ` from datetime import timedelta ` | Importa ` timedelta ` desde ` datetime `. |
| 4 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 6 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 7 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 8 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 10 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 11 | ` from ganado.models import Ganado, Raza ` | Importa ` Ganado, Raza ` desde ` ganado.models `. |
| 12 | ` from comercial.models import Reserva, Venta ` | Importa ` Reserva, Venta ` desde ` comercial.models `. |
| 14 | ` from comercial.reservas_services import registrar_reserva ` | Importa ` registrar_reserva ` desde ` comercial.reservas_services `. |
| 17 | ` class VentasReservadasGraphQLTests(TestCase): ` | Define la clase ` VentasReservadasGraphQLTests ` que hereda de ` TestCase `. |
| 19 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 20 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 22 | ` self.admin = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.admin `. |
| 23 | ` username="admin_ventas_reservadas_gql", ` | Asigna o pasa ` "admin_ventas_reservadas_gql" ` al nombre ` username `. |
| 24 | ` email="reservadas@example.com", ` | Asigna o pasa ` "reservadas@example.com" ` al nombre ` email `. |
| 25 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 26 | ` ) ` | Delimita la estructura de la instrucción de la línea 22. |
| 28 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 29 | ` username="usuario_reservadas_gql", ` | Asigna o pasa ` "usuario_reservadas_gql" ` al nombre ` username `. |
| 30 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 33 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 34 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 35 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 36 | ` telefono="70000001", ` | Asigna o pasa ` "70000001" ` al nombre ` telefono `. |
| 37 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 38 | ` ) ` | Delimita la estructura de la instrucción de la línea 33. |
| 40 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 41 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 42 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 44 | ` self.animal1 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal1 `. |
| 45 | ` codigo="RG-001", ` | Asigna o pasa ` "RG-001" ` al nombre ` codigo `. |
| 46 | ` nombre_identificador="Toro reservado uno", ` | Asigna o pasa ` "Toro reservado uno" ` al nombre ` nombre_identificador `. |
| 47 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 48 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 49 | ` precio=Decimal("8500.00"), ` | Asigna o pasa ` Decimal("8500.00") ` al nombre ` precio `. |
| 50 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 51 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 52 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 54 | ` self.animal2 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal2 `. |
| 55 | ` codigo="RG-002", ` | Asigna o pasa ` "RG-002" ` al nombre ` codigo `. |
| 56 | ` nombre_identificador="Toro reservado dos", ` | Asigna o pasa ` "Toro reservado dos" ` al nombre ` nombre_identificador `. |
| 57 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 58 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 59 | ` precio=Decimal("7500.00"), ` | Asigna o pasa ` Decimal("7500.00") ` al nombre ` precio `. |
| 60 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 61 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 62 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 64 | ` self.reserva = registrar_reserva( ` | Asigna el resultado de ` registrar_reserva ` a ` self.reserva `. |
| 65 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 66 | ` ganado_ids=[ ` | Asigna o pasa ` [ ` al nombre ` ganado_ids `. |
| 67 | ` self.animal1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 68 | ` self.animal2.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 69 | ` ], ` | Delimita la estructura de la instrucción de la línea 64. |
| 70 | ` fecha_vencimiento=( ` | Asigna o pasa ` ( ` al nombre ` fecha_vencimiento `. |
| 71 | ` timezone.now() + timedelta(days=3) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 72 | ` ), ` | Delimita la estructura de la instrucción de la línea 64. |
| 73 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 74 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 76 | ` def graphql(self, consulta, variables=None): ` | Define la función ` graphql ` con los parámetros ` self, consulta, variables `. |
| 77 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 78 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 79 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 80 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 81 | ` "variables": variables or {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables or {} `. |
| 82 | ` }), ` | Delimita la estructura de la instrucción de la línea 77. |
| 83 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 84 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 86 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 87 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 89 | ` def registrar(self, ganado_ids=None): ` | Define la función ` registrar ` con los parámetros ` self, ganado_ids `. |
| 90 | ` if ganado_ids is None: ` | Ejecuta esta rama si se cumple ` ganado_ids is None `. |
| 91 | ` ganado_ids = [self.animal1.pk] ` | Asigna ` [self.animal1.pk] ` a ` ganado_ids `. |
| 93 | ` return self.graphql( ` | Devuelve el resultado de ` self.graphql ` al llamador. |
| 94 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` mutation Registrar( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Registrar `. |
| 96 | ` $datos: RegistrarVentaReservadaInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: RegistrarVentaReservadaInput! `. |
| 97 | ` ) { ` | Delimita la estructura de la instrucción de la línea 93. |
| 98 | ` registrarVentaReservada(datos: $datos) { ` | Solicita el campo GraphQL ` registrarVentaReservada ` y abre su selección de campos internos. |
| 99 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 100 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 101 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 102 | ` } ` | Delimita la estructura de la instrucción de la línea 93. |
| 103 | ` } ` | Delimita la estructura de la instrucción de la línea 93. |
| 104 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 105 | ` { ` | Delimita la estructura de la instrucción de la línea 93. |
| 106 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 107 | ` "reservaId": self.reserva.pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "reservaId": self.reserva.pk, `. |
| 108 | ` "detalles": [ ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "detalles": [ `. |
| 109 | ` { ` | Delimita la estructura de la instrucción de la línea 93. |
| 110 | ` "ganadoId": pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "ganadoId": pk, `. |
| 111 | ` "precioVenta": "8500.00", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "precioVenta": "8500.00", `. |
| 112 | ` } ` | Delimita la estructura de la instrucción de la línea 93. |
| 113 | ` for pk in ganado_ids ` | Solicita los campos GraphQL ` for pk in ganado_ids ` para esta respuesta. |
| 114 | ` ], ` | Delimita la estructura de la instrucción de la línea 93. |
| 115 | ` "observacion": "Venta desde reserva", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "observacion": "Venta desde reserva", `. |
| 116 | ` } ` | Delimita la estructura de la instrucción de la línea 93. |
| 117 | ` }, ` | Delimita la estructura de la instrucción de la línea 93. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 93. |
| 120 | ` def confirmar(self, venta_id): ` | Define la función ` confirmar ` con los parámetros ` self, venta_id `. |
| 121 | ` return self.graphql( ` | Devuelve el resultado de ` self.graphql ` al llamador. |
| 122 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 121. |
| 123 | ` mutation Confirmar($ventaId: Int!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Confirmar `. |
| 124 | ` confirmarVentaAdministrativa( ` | Invoca ` confirmarVentaAdministrativa ` con los argumentos indicados. |
| 125 | ` ventaId: $ventaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` ventaId: $ventaId `. |
| 126 | ` ) { ` | Delimita la estructura de la instrucción de la línea 121. |
| 127 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 128 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 129 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 130 | ` } ` | Delimita la estructura de la instrucción de la línea 121. |
| 131 | ` } ` | Delimita la estructura de la instrucción de la línea 121. |
| 132 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 121. |
| 133 | ` {"ventaId": venta_id}, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` {"ventaId": venta_id}, `. |
| 134 | ` ) ` | Delimita la estructura de la instrucción de la línea 121. |
| 136 | ` def test_administrador_registra_venta_reservada(self): ` | Define la función ` test_administrador_registra_venta_reservada ` con los parámetros ` self `. |
| 137 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 139 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 141 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 143 | ` datos = resultado["data"]["registrarVentaReservada"] ` | Asigna ` resultado['data']['registrarVentaReservada'] ` a ` datos `. |
| 145 | ` self.assertTrue(datos["exito"]) ` | Verifica que la condición sea verdadera. |
| 146 | ` self.assertIsNotNone(datos["ventaId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 148 | ` venta = Venta.objects.get(pk=datos["ventaId"]) ` | Asigna ` Venta.objects.get(pk=datos['ventaId']) ` a ` venta `. |
| 150 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 151 | ` self.assertEqual(venta.reserva_id, self.reserva.pk) ` | Verifica que ambos valores sean iguales. |
| 152 | ` self.assertIsNone(venta.comprador_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 154 | ` self.assertIsNotNone(venta.reserva_id) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 156 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 157 | ` venta.comprador_efectivo.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 158 | ` self.comprador.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 159 | ` ) ` | Delimita la estructura de la instrucción de la línea 156. |
| 161 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 162 | ` self.assertEqual(self.animal1.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 164 | ` def test_confirma_venta_reservada_parcial(self): ` | Define la función ` test_confirma_venta_reservada_parcial ` con los parámetros ` self `. |
| 165 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 167 | ` registro = self.registrar() ` | Asigna ` self.registrar() ` a ` registro `. |
| 168 | ` venta_id = registro["data"][ ` | Asigna ` registro['data']['registrarVentaReservada']['ventaId'] ` a ` venta_id `. |
| 169 | ` "registrarVentaReservada" ` | Aporta un valor o parte de la instrucción iniciada en la línea 168. |
| 170 | ` ]["ventaId"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 168. |
| 172 | ` resultado = self.confirmar(venta_id) ` | Asigna ` self.confirmar(venta_id) ` a ` resultado `. |
| 174 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 175 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 176 | ` resultado["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 177 | ` "confirmarVentaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 178 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 179 | ` ) ` | Delimita la estructura de la instrucción de la línea 175. |
| 181 | ` self.reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 182 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 183 | ` self.animal2.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 185 | ` self.assertEqual(self.reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 186 | ` self.assertEqual(self.animal1.estado, "VENDIDO") ` | Verifica que ambos valores sean iguales. |
| 187 | ` self.assertEqual(self.animal2.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 189 | ` def test_confirma_reserva_completa(self): ` | Define la función ` test_confirma_reserva_completa ` con los parámetros ` self `. |
| 190 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 192 | ` registro = self.registrar([ ` | Asigna el resultado de ` self.registrar ` a ` registro `. |
| 193 | ` self.animal1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` self.animal2.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 195 | ` ]) ` | Delimita la estructura de la instrucción de la línea 192. |
| 197 | ` venta_id = registro["data"][ ` | Asigna ` registro['data']['registrarVentaReservada']['ventaId'] ` a ` venta_id `. |
| 198 | ` "registrarVentaReservada" ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 199 | ` ]["ventaId"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 201 | ` resultado = self.confirmar(venta_id) ` | Asigna ` self.confirmar(venta_id) ` a ` resultado `. |
| 203 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 204 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 205 | ` resultado["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 206 | ` "confirmarVentaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 207 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 204. |
| 208 | ` ) ` | Delimita la estructura de la instrucción de la línea 204. |
| 210 | ` self.reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 212 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 213 | ` self.reserva.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 214 | ` "CONCRETADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 215 | ` ) ` | Delimita la estructura de la instrucción de la línea 212. |
| 217 | ` def test_rechaza_reserva_vencida(self): ` | Define la función ` test_rechaza_reserva_vencida ` con los parámetros ` self `. |
| 218 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 220 | ` self.reserva.fecha_vencimiento = ( ` | Asigna ` timezone.now() - timedelta(hours=1) ` a ` self.reserva.fecha_vencimiento `. |
| 221 | ` timezone.now() - timedelta(hours=1) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 222 | ` ) ` | Delimita la estructura de la instrucción de la línea 220. |
| 223 | ` self.reserva.save( ` | Guarda los cambios de la instancia. |
| 224 | ` update_fields=["fecha_vencimiento"] ` | Asigna o pasa ` ["fecha_vencimiento"] ` al nombre ` update_fields `. |
| 225 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 227 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 229 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 230 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 231 | ` resultado["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 232 | ` "registrarVentaReservada" ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 233 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 234 | ` ) ` | Delimita la estructura de la instrucción de la línea 230. |
| 235 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 237 | ` def test_rechaza_animal_fuera_reserva(self): ` | Define la función ` test_rechaza_animal_fuera_reserva ` con los parámetros ` self `. |
| 238 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 240 | ` otro_animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` otro_animal `. |
| 241 | ` codigo="RG-003", ` | Asigna o pasa ` "RG-003" ` al nombre ` codigo `. |
| 242 | ` nombre_identificador="Animal no reservado", ` | Asigna o pasa ` "Animal no reservado" ` al nombre ` nombre_identificador `. |
| 243 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 244 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 245 | ` precio=Decimal("6000.00"), ` | Asigna o pasa ` Decimal("6000.00") ` al nombre ` precio `. |
| 246 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 247 | ` ) ` | Delimita la estructura de la instrucción de la línea 240. |
| 249 | ` resultado = self.registrar([otro_animal.pk]) ` | Asigna ` self.registrar([otro_animal.pk]) ` a ` resultado `. |
| 251 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 252 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 253 | ` resultado["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 252. |
| 254 | ` "registrarVentaReservada" ` | Aporta un valor o parte de la instrucción iniciada en la línea 252. |
| 255 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 252. |
| 256 | ` ) ` | Delimita la estructura de la instrucción de la línea 252. |
| 258 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 260 | ` def test_rechaza_venta_duplicada(self): ` | Define la función ` test_rechaza_venta_duplicada ` con los parámetros ` self `. |
| 261 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 263 | ` primera = self.registrar() ` | Asigna ` self.registrar() ` a ` primera `. |
| 264 | ` segunda = self.registrar() ` | Asigna ` self.registrar() ` a ` segunda `. |
| 266 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 267 | ` primera["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 268 | ` "registrarVentaReservada" ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 269 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 266. |
| 270 | ` ) ` | Delimita la estructura de la instrucción de la línea 266. |
| 271 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 272 | ` segunda["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 271. |
| 273 | ` "registrarVentaReservada" ` | Aporta un valor o parte de la instrucción iniciada en la línea 271. |
| 274 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 271. |
| 275 | ` ) ` | Delimita la estructura de la instrucción de la línea 271. |
| 277 | ` self.assertEqual(Venta.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 279 | ` def test_visitante_no_registra(self): ` | Define la función ` test_visitante_no_registra ` con los parámetros ` self `. |
| 280 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 282 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 283 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 285 | ` def test_usuario_normal_no_registra(self): ` | Define la función ` test_usuario_normal_no_registra ` con los parámetros ` self `. |
| 286 | ` self.client.force_login(self.usuario_normal) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 288 | ` resultado = self.registrar() ` | Asigna ` self.registrar() ` a ` resultado `. |
| 290 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 291 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 293 | ` def test_cancelar_venta_pendiente_reservada(self): ` | Define la función ` test_cancelar_venta_pendiente_reservada ` con los parámetros ` self `. |
| 294 | ` self.client.force_login(self.admin) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 296 | ` registro = self.registrar() ` | Asigna ` self.registrar() ` a ` registro `. |
| 297 | ` venta_id = registro["data"][ ` | Asigna ` registro['data']['registrarVentaReservada']['ventaId'] ` a ` venta_id `. |
| 298 | ` "registrarVentaReservada" ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 299 | ` ]["ventaId"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 297. |
| 301 | ` resultado = self.graphql( ` | Asigna el resultado de ` self.graphql ` a ` resultado `. |
| 302 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 301. |
| 303 | ` mutation Cancelar($datos: CancelarVentaInput!) { ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Cancelar `. |
| 304 | ` cancelarVentaAdministrativa(datos: $datos) { ` | Solicita el campo GraphQL ` cancelarVentaAdministrativa ` y abre su selección de campos internos. |
| 305 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 306 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 307 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 308 | ` } ` | Delimita la estructura de la instrucción de la línea 301. |
| 309 | ` } ` | Delimita la estructura de la instrucción de la línea 301. |
| 310 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 301. |
| 311 | ` { ` | Delimita la estructura de la instrucción de la línea 301. |
| 312 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 313 | ` "ventaId": venta_id, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "ventaId": venta_id, `. |
| 314 | ` "motivo": "El comprador desistió", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "motivo": "El comprador desistió", `. |
| 315 | ` } ` | Delimita la estructura de la instrucción de la línea 301. |
| 316 | ` }, ` | Delimita la estructura de la instrucción de la línea 301. |
| 317 | ` ) ` | Delimita la estructura de la instrucción de la línea 301. |
| 319 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 320 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 321 | ` resultado["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 320. |
| 322 | ` "cancelarVentaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 320. |
| 323 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 320. |
| 324 | ` ) ` | Delimita la estructura de la instrucción de la línea 320. |
| 326 | ` self.reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 327 | ` self.animal1.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 329 | ` self.assertEqual(self.reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 330 | ` self.assertEqual(self.animal1.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 331 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 332 | ` Venta.objects.get(pk=venta_id).estado, ` | Invoca ` Venta.objects.get ` con los argumentos indicados. |
| 333 | ` "CANCELADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 331. |
| 334 | ` ) ` | Delimita la estructura de la instrucción de la línea 331. |
