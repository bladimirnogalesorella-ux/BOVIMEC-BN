# backend/comercial/test_reservas_graphql.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_reservas_graphql.py)

229 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import json ` | Importa ` json `. |
| 3 | ` from datetime import timedelta ` | Importa ` timedelta ` desde ` datetime `. |
| 5 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 7 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 9 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 10 | ` from ganado.models import Ganado, Raza ` | Importa ` Ganado, Raza ` desde ` ganado.models `. |
| 11 | ` from comercial.models import Reserva, DetalleReserva ` | Importa ` Reserva, DetalleReserva ` desde ` comercial.models `. |
| 14 | ` class ReservasGraphQLTests(TestCase): ` | Define la clase ` ReservasGraphQLTests ` que hereda de ` TestCase `. |
| 16 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 17 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 19 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 20 | ` username="admin_reservas_graphql", ` | Asigna o pasa ` "admin_reservas_graphql" ` al nombre ` username `. |
| 21 | ` email="reservas_graphql@example.com", ` | Asigna o pasa ` "reservas_graphql@example.com" ` al nombre ` email `. |
| 22 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 19. |
| 25 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 26 | ` username="usuario_reservas_graphql", ` | Asigna o pasa ` "usuario_reservas_graphql" ` al nombre ` username `. |
| 27 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 30 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 31 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 32 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 33 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 34 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 35 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 37 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 38 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 39 | ` ) ` | Delimita la estructura de la instrucción de la línea 37. |
| 41 | ` self.animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal `. |
| 42 | ` codigo="RG-001", ` | Asigna o pasa ` "RG-001" ` al nombre ` codigo `. |
| 43 | ` nombre_identificador="Toro de prueba GraphQL", ` | Asigna o pasa ` "Toro de prueba GraphQL" ` al nombre ` nombre_identificador `. |
| 44 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 45 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 46 | ` precio="8500.00", ` | Asigna o pasa ` "8500.00" ` al nombre ` precio `. |
| 47 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 48 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 51 | ` def ejecutar_graphql(self, consulta, variables=None): ` | Define la función ` ejecutar_graphql ` con los parámetros ` self, consulta, variables `. |
| 52 | ` respuesta = self.client.post( ` | Asigna el resultado de ` self.client.post ` a ` respuesta `. |
| 53 | ` "/graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 52. |
| 54 | ` data=json.dumps({ ` | Asigna o pasa ` json.dumps({ ` al nombre ` data `. |
| 55 | ` "query": consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 56 | ` "variables": variables or {}, ` | Especifica el valor o tipo de ` variables ` mediante ` variables or {} `. |
| 57 | ` }), ` | Delimita la estructura de la instrucción de la línea 52. |
| 58 | ` content_type="application/json", ` | Asigna o pasa ` "application/json" ` al nombre ` content_type `. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 52. |
| 61 | ` self.assertEqual(respuesta.status_code, 200) ` | Verifica que ambos valores sean iguales. |
| 62 | ` return respuesta.json() ` | Devuelve ` respuesta.json() ` al llamador. |
| 64 | ` def crear_reserva_graphql(self): ` | Define la función ` crear_reserva_graphql ` con los parámetros ` self `. |
| 65 | ` vencimiento = ( ` | Asigna el resultado de ` (timezone.now() + timedelta(days=3)).isoformat ` a ` vencimiento `. |
| 66 | ` timezone.now() + timedelta(days=3) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 67 | ` ).isoformat() ` | Invoca ` .isoformat ` con los argumentos indicados. |
| 69 | ` return self.ejecutar_graphql( ` | Devuelve el resultado de ` self.ejecutar_graphql ` al llamador. |
| 70 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` mutation Crear( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Crear `. |
| 72 | ` $datos: RegistroReservaAdministrativaInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: RegistroReservaAdministrativaInput! `. |
| 73 | ` ) { ` | Delimita la estructura de la instrucción de la línea 69. |
| 74 | ` crearReservaAdministrativa(datos: $datos) { ` | Solicita el campo GraphQL ` crearReservaAdministrativa ` y abre su selección de campos internos. |
| 75 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 76 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 77 | ` reservaId ` | Solicita los campos GraphQL ` reservaId ` para esta respuesta. |
| 78 | ` } ` | Delimita la estructura de la instrucción de la línea 69. |
| 79 | ` } ` | Delimita la estructura de la instrucción de la línea 69. |
| 80 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 81 | ` { ` | Delimita la estructura de la instrucción de la línea 69. |
| 82 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 83 | ` "compradorId": self.comprador.pk, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "compradorId": self.comprador.pk, `. |
| 84 | ` "ganadoIds": [self.animal.pk], ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "ganadoIds": [self.animal.pk], `. |
| 85 | ` "fechaVencimiento": vencimiento, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "fechaVencimiento": vencimiento, `. |
| 86 | ` "observacion": "Reserva de prueba GraphQL", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "observacion": "Reserva de prueba GraphQL", `. |
| 87 | ` } ` | Delimita la estructura de la instrucción de la línea 69. |
| 88 | ` }, ` | Delimita la estructura de la instrucción de la línea 69. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 91 | ` def test_administrador_crea_reserva(self): ` | Define la función ` test_administrador_crea_reserva ` con los parámetros ` self `. |
| 92 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 94 | ` resultado = self.crear_reserva_graphql() ` | Asigna ` self.crear_reserva_graphql() ` a ` resultado `. |
| 96 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 98 | ` datos = resultado["data"][ ` | Asigna ` resultado['data']['crearReservaAdministrativa'] ` a ` datos `. |
| 99 | ` "crearReservaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 98. |
| 100 | ` ] ` | Delimita la estructura de la instrucción de la línea 98. |
| 102 | ` self.assertTrue(datos["exito"]) ` | Verifica que la condición sea verdadera. |
| 103 | ` self.assertIsNotNone(datos["reservaId"]) ` | Invoca ` self.assertIsNotNone ` con los argumentos indicados. |
| 105 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 106 | ` self.assertEqual(self.animal.estado, "RESERVADO") ` | Verifica que ambos valores sean iguales. |
| 108 | ` self.assertEqual(Reserva.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 109 | ` self.assertEqual(DetalleReserva.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 111 | ` def test_administrador_lista_reservas(self): ` | Define la función ` test_administrador_lista_reservas ` con los parámetros ` self `. |
| 112 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 113 | ` self.crear_reserva_graphql() ` | Invoca ` self.crear_reserva_graphql ` con los argumentos indicados. |
| 115 | ` resultado = self.ejecutar_graphql(""" ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 116 | ` query { ` | Solicita el campo GraphQL ` query ` y abre su selección de campos internos. |
| 117 | ` reservasAdministrativas { ` | Solicita el campo GraphQL ` reservasAdministrativas ` y abre su selección de campos internos. |
| 118 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 119 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 120 | ` totalAnimales ` | Solicita los campos GraphQL ` totalAnimales ` para esta respuesta. |
| 121 | ` comprador { ` | Solicita el campo GraphQL ` comprador ` y abre su selección de campos internos. |
| 122 | ` nombres ` | Solicita los campos GraphQL ` nombres ` para esta respuesta. |
| 123 | ` apellidos ` | Solicita los campos GraphQL ` apellidos ` para esta respuesta. |
| 124 | ` } ` | Delimita la estructura de la instrucción de la línea 115. |
| 125 | ` } ` | Delimita la estructura de la instrucción de la línea 115. |
| 126 | ` } ` | Delimita la estructura de la instrucción de la línea 115. |
| 127 | ` """) ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 129 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 131 | ` reservas = resultado["data"][ ` | Asigna ` resultado['data']['reservasAdministrativas'] ` a ` reservas `. |
| 132 | ` "reservasAdministrativas" ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` ] ` | Delimita la estructura de la instrucción de la línea 131. |
| 135 | ` self.assertEqual(len(reservas), 1) ` | Verifica que ambos valores sean iguales. |
| 136 | ` self.assertEqual(reservas[0]["estado"], "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 137 | ` self.assertEqual(reservas[0]["totalAnimales"], 1) ` | Verifica que ambos valores sean iguales. |
| 139 | ` def test_administrador_consulta_detalle(self): ` | Define la función ` test_administrador_consulta_detalle ` con los parámetros ` self `. |
| 140 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 142 | ` creacion = self.crear_reserva_graphql() ` | Asigna ` self.crear_reserva_graphql() ` a ` creacion `. |
| 144 | ` reserva_id = int( ` | Asigna el resultado de ` int ` a ` reserva_id `. |
| 145 | ` creacion["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` "crearReservaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 147 | ` ]["reservaId"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 148 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 150 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 151 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 152 | ` query Detalle($reservaId: Int!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` Detalle `. |
| 153 | ` detalleReservaAdministrativa( ` | Invoca ` detalleReservaAdministrativa ` con los argumentos indicados. |
| 154 | ` reservaId: $reservaId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` reservaId: $reservaId `. |
| 155 | ` ) { ` | Delimita la estructura de la instrucción de la línea 150. |
| 156 | ` reserva { ` | Solicita el campo GraphQL ` reserva ` y abre su selección de campos internos. |
| 157 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 158 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 159 | ` comprador { ` | Solicita el campo GraphQL ` comprador ` y abre su selección de campos internos. |
| 160 | ` nombres ` | Solicita los campos GraphQL ` nombres ` para esta respuesta. |
| 161 | ` } ` | Delimita la estructura de la instrucción de la línea 150. |
| 162 | ` } ` | Delimita la estructura de la instrucción de la línea 150. |
| 163 | ` animales { ` | Solicita el campo GraphQL ` animales ` y abre su selección de campos internos. |
| 164 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 165 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 166 | ` } ` | Delimita la estructura de la instrucción de la línea 150. |
| 167 | ` } ` | Delimita la estructura de la instrucción de la línea 150. |
| 168 | ` } ` | Delimita la estructura de la instrucción de la línea 150. |
| 169 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 150. |
| 170 | ` {"reservaId": reserva_id}, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` {"reservaId": reserva_id}, `. |
| 171 | ` ) ` | Delimita la estructura de la instrucción de la línea 150. |
| 173 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 175 | ` detalle = resultado["data"][ ` | Asigna ` resultado['data']['detalleReservaAdministrativa'] ` a ` detalle `. |
| 176 | ` "detalleReservaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 175. |
| 177 | ` ] ` | Delimita la estructura de la instrucción de la línea 175. |
| 179 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 180 | ` detalle["reserva"]["estado"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 181 | ` "ACTIVA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 182 | ` ) ` | Delimita la estructura de la instrucción de la línea 179. |
| 184 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 185 | ` detalle["animales"][0]["codigo"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 186 | ` "RG-001", ` | Aporta un valor o parte de la instrucción iniciada en la línea 184. |
| 187 | ` ) ` | Delimita la estructura de la instrucción de la línea 184. |
| 189 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 190 | ` detalle["animales"][0]["estado"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 189. |
| 191 | ` "RESERVADO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 189. |
| 192 | ` ) ` | Delimita la estructura de la instrucción de la línea 189. |
| 194 | ` def test_administrador_cancela_reserva(self): ` | Define la función ` test_administrador_cancela_reserva ` con los parámetros ` self `. |
| 195 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 197 | ` creacion = self.crear_reserva_graphql() ` | Asigna ` self.crear_reserva_graphql() ` a ` creacion `. |
| 199 | ` reserva_id = int( ` | Asigna el resultado de ` int ` a ` reserva_id `. |
| 200 | ` creacion["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 201 | ` "crearReservaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 202 | ` ]["reservaId"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 203 | ` ) ` | Delimita la estructura de la instrucción de la línea 199. |
| 205 | ` resultado = self.ejecutar_graphql( ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 206 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 205. |
| 207 | ` mutation Cancelar( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` Cancelar `. |
| 208 | ` $datos: CancelarReservaAdministrativaInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: CancelarReservaAdministrativaInput! `. |
| 209 | ` ) { ` | Delimita la estructura de la instrucción de la línea 205. |
| 210 | ` cancelarReservaAdministrativa(datos: $datos) { ` | Solicita el campo GraphQL ` cancelarReservaAdministrativa ` y abre su selección de campos internos. |
| 211 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 212 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 213 | ` reservaId ` | Solicita los campos GraphQL ` reservaId ` para esta respuesta. |
| 214 | ` } ` | Delimita la estructura de la instrucción de la línea 205. |
| 215 | ` } ` | Delimita la estructura de la instrucción de la línea 205. |
| 216 | ` """, ` | Aporta un valor o parte de la instrucción iniciada en la línea 205. |
| 217 | ` { ` | Delimita la estructura de la instrucción de la línea 205. |
| 218 | ` "datos": { ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "datos": { `. |
| 219 | ` "reservaId": reserva_id, ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "reservaId": reserva_id, `. |
| 220 | ` "motivo": "El comprador desistió", ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` "motivo": "El comprador desistió", `. |
| 221 | ` } ` | Delimita la estructura de la instrucción de la línea 205. |
| 222 | ` }, ` | Delimita la estructura de la instrucción de la línea 205. |
| 223 | ` ) ` | Delimita la estructura de la instrucción de la línea 205. |
| 225 | ` self.assertNotIn("errors", resultado) ` | Verifica que el elemento esté ausente. |
| 227 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 228 | ` resultado["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 227. |
| 229 | ` "cancelarReservaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 227. |
| 230 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 227. |
| 231 | ` ) ` | Delimita la estructura de la instrucción de la línea 227. |
| 233 | ` reserva = Reserva.objects.get(pk=reserva_id) ` | Asigna ` Reserva.objects.get(pk=reserva_id) ` a ` reserva `. |
| 234 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 236 | ` self.assertEqual(reserva.estado, "CANCELADA") ` | Verifica que ambos valores sean iguales. |
| 237 | ` self.assertEqual(self.animal.estado, "DISPONIBLE") ` | Verifica que ambos valores sean iguales. |
| 239 | ` def test_no_permite_reservar_animal_dos_veces(self): ` | Define la función ` test_no_permite_reservar_animal_dos_veces ` con los parámetros ` self `. |
| 240 | ` self.client.force_login(self.administrador) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 242 | ` primera = self.crear_reserva_graphql() ` | Asigna ` self.crear_reserva_graphql() ` a ` primera `. |
| 243 | ` segunda = self.crear_reserva_graphql() ` | Asigna ` self.crear_reserva_graphql() ` a ` segunda `. |
| 245 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 246 | ` primera["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 247 | ` "crearReservaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 248 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 245. |
| 249 | ` ) ` | Delimita la estructura de la instrucción de la línea 245. |
| 251 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 252 | ` segunda["data"][ ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 253 | ` "crearReservaAdministrativa" ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 254 | ` ]["exito"] ` | Aporta un valor o parte de la instrucción iniciada en la línea 251. |
| 255 | ` ) ` | Delimita la estructura de la instrucción de la línea 251. |
| 257 | ` self.assertEqual(Reserva.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 259 | ` def test_visitante_no_puede_listar(self): ` | Define la función ` test_visitante_no_puede_listar ` con los parámetros ` self `. |
| 260 | ` resultado = self.ejecutar_graphql(""" ` | Asigna el resultado de ` self.ejecutar_graphql ` a ` resultado `. |
| 261 | ` query { ` | Solicita el campo GraphQL ` query ` y abre su selección de campos internos. |
| 262 | ` reservasAdministrativas { ` | Solicita el campo GraphQL ` reservasAdministrativas ` y abre su selección de campos internos. |
| 263 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 264 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 265 | ` } ` | Delimita la estructura de la instrucción de la línea 260. |
| 266 | ` } ` | Delimita la estructura de la instrucción de la línea 260. |
| 267 | ` """) ` | Aporta un valor o parte de la instrucción iniciada en la línea 260. |
| 269 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 271 | ` self.assertIn( ` | Verifica que el elemento esté presente. |
| 272 | ` "No tienes autorización", ` | Aporta un valor o parte de la instrucción iniciada en la línea 271. |
| 273 | ` resultado["errors"][0]["message"], ` | Aporta un valor o parte de la instrucción iniciada en la línea 271. |
| 274 | ` ) ` | Delimita la estructura de la instrucción de la línea 271. |
| 276 | ` def test_usuario_normal_no_puede_crear_reserva(self): ` | Define la función ` test_usuario_normal_no_puede_crear_reserva ` con los parámetros ` self `. |
| 277 | ` self.client.force_login(self.usuario_normal) ` | Invoca ` self.client.force_login ` con los argumentos indicados. |
| 279 | ` resultado = self.crear_reserva_graphql() ` | Asigna ` self.crear_reserva_graphql() ` a ` resultado `. |
| 281 | ` self.assertIn("errors", resultado) ` | Verifica que el elemento esté presente. |
| 282 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 284 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 285 | ` self.assertEqual(self.animal.estado, "DISPONIBLE") ` | Verifica que ambos valores sean iguales. |
