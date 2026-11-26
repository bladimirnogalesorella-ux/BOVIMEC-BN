# backend/comercial/test_aprobacion_graphql.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_aprobacion_graphql.py)

179 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import json ` | Importa ` json `. |
| 3 | ` from datetime import timedelta ` | Importa ` timedelta ` desde ` datetime `. |
| 5 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 7 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 9 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 10 | ` from ganado.models import Ganado, Raza ` | Importa ` Ganado, Raza ` desde ` ganado.models `. |
| 11 | ` from comercial.models import ( ` | Importa ` SolicitudCompra, DetalleSolicitud, Reserva, DetalleReserva ` desde ` comercial.models `. |
| 12 | ` SolicitudCompra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 13 | ` DetalleSolicitud, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 14 | ` Reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 15 | ` DetalleReserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 11. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 11. |
| 19 | ` class AprobacionGraphQLTests(TestCase): ` | Define la clase ` AprobacionGraphQLTests ` que hereda de ` TestCase `. |
| 21 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 22 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 24 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 25 | ` username="admin_aprobacion_graphql", ` | Asigna o pasa ` "admin_aprobacion_graphql" ` al nombre ` username `. |
| 26 | ` email="aprobacion_graphql@example.com", ` | Asigna o pasa ` "aprobacion_graphql@example.com" ` al nombre ` email `. |
| 27 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 24. |
| 30 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 31 | ` username="normal_aprobacion_graphql", ` | Asigna o pasa ` "normal_aprobacion_graphql" ` al nombre ` username `. |
| 32 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 35 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 36 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 37 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 38 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 39 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 40 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 42 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 43 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 44 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 46 | ` self.animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal `. |
| 47 | ` codigo="APG-001", ` | Asigna o pasa ` "APG-001" ` al nombre ` codigo `. |
| 48 | ` nombre_identificador="Toro GraphQL", ` | Asigna o pasa ` "Toro GraphQL" ` al nombre ` nombre_identificador `. |
| 49 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 50 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 51 | ` precio="8500.00", ` | Asigna o pasa ` "8500.00" ` al nombre ` precio `. |
| 52 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 53 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 56 | ` self.solicitud = SolicitudCompra.objects.create( ` | Asigna el resultado de ` SolicitudCompra.objects.create ` a ` self.solicitud `. |
| 57 | ` comprador=self.comprador, ` | Asigna o pasa ` self.comprador ` al nombre ` comprador `. |
| 58 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 59 | ` observacion="Solicitud GraphQL de prueba", ` | Asigna o pasa ` "Solicitud GraphQL de prueba" ` al nombre ` observacion `. |
| 60 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 62 | ` DetalleSolicitud.objects.create( ` | Crea una instancia con los valores indicados. |
| 63 | ` solicitud=self.solicitud, ` | Asigna o pasa ` self.solicitud ` al nombre ` solicitud `. |
| 64 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 67 | ` def ejecutar_graphql(self, consulta, variables=None): ` | Define la función ` ejecutar_graphql ` con los parámetros ` self, consulta, variables `. |
| 68 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 69 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 70 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 71 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 72 | ` "variables": variables or {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables or {} `. |
| 73 | ` }), ` | Delimita la estructura de la instrucción de la línea 68. |
| 74 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 77 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 78 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 80 | ` def aprobar(self): ` | Define la función ` aprobar ` con los parámetros ` self `. |
| 81 | ` vencimiento = ( ` | Asigna el resultado de ` (timezone.now() + timedelta(days=3)).isoformat ` a ` vencimiento `. |
| 82 | ` timezone.now() + timedelta(days=3) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 83 | ` ).isoformat() ` | Invoca ` .isoformat ` con los argumentos indicados. |
| 85 | ` return self.ejecutar_graphql( ` | Devuelve el resultado de ` self.ejecutar_graphql ` al llamador. |
| 86 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 87 | ` mutation Aprobar( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Aprobar `. |
| 88 | ` $datos: AprobarSolicitudCompraInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: AprobarSolicitudCompraInput! `. |
| 89 | ` ) { ` | Delimita la estructura de la instrucción de la línea 85. |
| 90 | ` aprobarSolicitudCompra(datos: $datos) { ` | Solicita el campo GraphQL ` aprobarSolicitudCompra ` y abre su selección de campos internos. |
| 91 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 92 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 93 | ` reservaId ` | Solicita los campos GraphQL ` reservaId ` para esta respuesta. |
| 94 | ` } ` | Delimita la estructura de la instrucción de la línea 85. |
| 95 | ` } ` | Delimita la estructura de la instrucción de la línea 85. |
| 96 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 85. |
| 97 | ` { ` | Delimita la estructura de la instrucción de la línea 85. |
| 98 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 99 | ` "solicitudId": self.solicitud.pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "solicitudId": self.solicitud.pk, `. |
| 100 | ` "fechaVencimiento": vencimiento, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "fechaVencimiento": vencimiento, `. |
| 101 | ` "observacion": "Reserva desde aprobación", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "observacion": "Reserva desde aprobación", `. |
| 102 | ` } ` | Delimita la estructura de la instrucción de la línea 85. |
| 103 | ` }, ` | Delimita la estructura de la instrucción de la línea 85. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 106 | ` def test_aprobacion_crea_reserva_vinculada(self): ` | Define la función ` test_aprobacion_crea_reserva_vinculada ` con los parámetros ` self `. |
| 107 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 109 | ` resultado = self.aprobar() ` | Asigna ` self.aprobar() ` a ` resultado `. |
| 110 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 112 | ` datos = resultado["data"]["aprobarSolicitudCompra"] ` | Asigna ` resultado['data']['aprobarSolicitudCompra'] ` a ` datos `. |
| 113 | ` self.assertTrue(datos["exito"]) ` | Verifica que la condición sea verdadera. |
| 114 | ` self.assertIsNotNone(datos["reservaId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 116 | ` reserva = Reserva.objects.get( ` | Asigna el resultado de ` Reserva.objects.get ` a ` reserva `. |
| 117 | ` pk=datos["reservaId"] ` | Asigna o pasa ` datos["reservaId"] ` al nombre ` pk `. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 116. |
| 120 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 121 | ` reserva.solicitud_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 122 | ` self.solicitud.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 123 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 125 | ` self.assertEqual(reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 127 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 128 | ` DetalleReserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 129 | ` reserva=reserva, ` | Asigna o pasa ` reserva ` al nombre ` reserva `. |
| 130 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 131 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 132 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 134 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 135 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 137 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 138 | ` self.solicitud.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 139 | ` "ACEPTADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 137. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 137. |
| 142 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 143 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 144 | ` "RESERVADO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 147 | ` def test_no_permite_aprobacion_duplicada(self): ` | Define la función ` test_no_permite_aprobacion_duplicada ` con los parámetros ` self `. |
| 148 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 150 | ` primera = self.aprobar() ` | Asigna ` self.aprobar() ` a ` primera `. |
| 151 | ` segunda = self.aprobar() ` | Asigna ` self.aprobar() ` a ` segunda `. |
| 153 | ` self.assertNotIn("errors", primera) ` | Verifica que el elemento esté ausente. |
| 154 | ` self.assertNotIn("errors", segunda) ` | Verifica que el elemento esté ausente. |
| 156 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 157 | ` primera["data"]["aprobarSolicitudCompra"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 158 | ` ) ` | Delimita la estructura de la instrucción de la línea 156. |
| 160 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 161 | ` segunda["data"]["aprobarSolicitudCompra"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 160. |
| 162 | ` ) ` | Delimita la estructura de la instrucción de la línea 160. |
| 164 | ` self.assertEqual(Reserva.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 166 | ` def test_no_aprueba_animal_no_disponible(self): ` | Define la función ` test_no_aprueba_animal_no_disponible ` con los parámetros ` self `. |
| 167 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 169 | ` self.animal.estado = "RESERVADO" ` | Asigna ` 'RESERVADO' ` a ` self.animal.estado `. |
| 170 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 172 | ` resultado = self.aprobar() ` | Asigna ` self.aprobar() ` a ` resultado `. |
| 174 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 176 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 177 | ` resultado["data"]["aprobarSolicitudCompra"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 176. |
| 178 | ` ) ` | Delimita la estructura de la instrucción de la línea 176. |
| 180 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 182 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 183 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 184 | ` self.solicitud.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 185 | ` "PENDIENTE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 183. |
| 186 | ` ) ` | Delimita la estructura de la instrucción de la línea 183. |
| 188 | ` def test_solicitud_revisada_puede_aprobarse(self): ` | Define la función ` test_solicitud_revisada_puede_aprobarse ` con los parámetros ` self `. |
| 189 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 191 | ` self.solicitud.estado = "REVISADA" ` | Asigna ` 'REVISADA' ` a ` self.solicitud.estado `. |
| 192 | ` self.solicitud.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 194 | ` resultado = self.aprobar() ` | Asigna ` self.aprobar() ` a ` resultado `. |
| 196 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 198 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 199 | ` resultado["data"]["aprobarSolicitudCompra"]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 198. |
| 200 | ` ) ` | Delimita la estructura de la instrucción de la línea 198. |
| 202 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 203 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 204 | ` self.solicitud.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 205 | ` "ACEPTADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 203. |
| 206 | ` ) ` | Delimita la estructura de la instrucción de la línea 203. |
| 208 | ` def test_visitante_no_puede_aprobar(self): ` | Define la función ` test_visitante_no_puede_aprobar ` con los parámetros ` self `. |
| 209 | ` resultado = self.aprobar() ` | Asigna ` self.aprobar() ` a ` resultado `. |
| 211 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 212 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 214 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 215 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 216 | ` self.solicitud.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 215. |
| 217 | ` "PENDIENTE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 215. |
| 218 | ` ) ` | Delimita la estructura de la instrucción de la línea 215. |
| 220 | ` def test_usuario_normal_no_puede_aprobar(self): ` | Define la función ` test_usuario_normal_no_puede_aprobar ` con los parámetros ` self `. |
| 221 | ` self.client.force_login(self.usuario_normal) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 223 | ` resultado = self.aprobar() ` | Asigna ` self.aprobar() ` a ` resultado `. |
| 225 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 226 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 228 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 229 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 230 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 229. |
| 231 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 229. |
| 232 | ` ) ` | Delimita la estructura de la instrucción de la línea 229. |
