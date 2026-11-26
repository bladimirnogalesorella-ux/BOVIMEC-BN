# backend/comercial/test_aprobacion.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_aprobacion.py)

151 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import timedelta ` | Importa ` timedelta ` desde ` datetime `. |
| 4 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 5 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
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
| 17 | ` from comercial.aprobacion_services import ( ` | Importa ` aprobar_solicitud_compra ` desde ` comercial.aprobacion_services `. |
| 18 | ` aprobar_solicitud_compra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 17. |
| 22 | ` class AprobacionSolicitudTests(TestCase): ` | Define la clase ` AprobacionSolicitudTests ` que hereda de ` TestCase `. |
| 24 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 25 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 27 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 28 | ` username="admin_aprobacion_test", ` | Asigna o pasa ` "admin_aprobacion_test" ` al nombre ` username `. |
| 29 | ` email="aprobacion_test@example.com", ` | Asigna o pasa ` "aprobacion_test@example.com" ` al nombre ` email `. |
| 30 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 27. |
| 33 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 34 | ` username="usuario_aprobacion_test", ` | Asigna o pasa ` "usuario_aprobacion_test" ` al nombre ` username `. |
| 35 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 33. |
| 38 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 39 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 40 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 41 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 42 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 38. |
| 45 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 46 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 47 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 49 | ` self.animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal `. |
| 50 | ` codigo="APR-001", ` | Asigna o pasa ` "APR-001" ` al nombre ` codigo `. |
| 51 | ` nombre_identificador="Toro de aprobación", ` | Asigna o pasa ` "Toro de aprobación" ` al nombre ` nombre_identificador `. |
| 52 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 53 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 54 | ` precio="8500.00", ` | Asigna o pasa ` "8500.00" ` al nombre ` precio `. |
| 55 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 56 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 49. |
| 59 | ` self.solicitud = SolicitudCompra.objects.create( ` | Asigna el resultado de ` SolicitudCompra.objects.create ` a ` self.solicitud `. |
| 60 | ` comprador=self.comprador, ` | Asigna o pasa ` self.comprador ` al nombre ` comprador `. |
| 61 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 62 | ` observacion="Solicitud de prueba", ` | Asigna o pasa ` "Solicitud de prueba" ` al nombre ` observacion `. |
| 63 | ` ) ` | Delimita la estructura de la instrucción de la línea 59. |
| 65 | ` DetalleSolicitud.objects.create( ` | Crea una instancia con los valores indicados. |
| 66 | ` solicitud=self.solicitud, ` | Asigna o pasa ` self.solicitud ` al nombre ` solicitud `. |
| 67 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 68 | ` ) ` | Delimita la estructura de la instrucción de la línea 65. |
| 70 | ` self.vencimiento = ( ` | Asigna ` timezone.now() + timedelta(days=3) ` a ` self.vencimiento `. |
| 71 | ` timezone.now() + timedelta(days=3) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 72 | ` ) ` | Delimita la estructura de la instrucción de la línea 70. |
| 74 | ` def aprobar(self, usuario=None): ` | Define la función ` aprobar ` con los parámetros ` self, usuario `. |
| 75 | ` return aprobar_solicitud_compra( ` | Devuelve el resultado de ` aprobar_solicitud_compra ` al llamador. |
| 76 | ` solicitud_id=self.solicitud.pk, ` | Asigna o pasa ` self.solicitud.pk ` al nombre ` solicitud_id `. |
| 77 | ` fecha_vencimiento=self.vencimiento, ` | Asigna o pasa ` self.vencimiento ` al nombre ` fecha_vencimiento `. |
| 78 | ` usuario=usuario or self.administrador, ` | Asigna o pasa ` usuario or self.administrador ` al nombre ` usuario `. |
| 79 | ` observacion="Reserva generada al aprobar", ` | Asigna o pasa ` "Reserva generada al aprobar" ` al nombre ` observacion `. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 82 | ` def test_aprobar_crea_reserva(self): ` | Define la función ` test_aprobar_crea_reserva ` con los parámetros ` self `. |
| 83 | ` reserva = self.aprobar() ` | Asigna ` self.aprobar() ` a ` reserva `. |
| 85 | ` self.assertEqual(Reserva.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 86 | ` self.assertEqual(reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 87 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 88 | ` reserva.solicitud_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 89 | ` self.solicitud.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 87. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 87. |
| 92 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 93 | ` DetalleReserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 94 | ` reserva=reserva, ` | Asigna o pasa ` reserva ` al nombre ` reserva `. |
| 95 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 96 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 97 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 92. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 92. |
| 100 | ` def test_aprobar_actualiza_solicitud_y_ganado(self): ` | Define la función ` test_aprobar_actualiza_solicitud_y_ganado ` con los parámetros ` self `. |
| 101 | ` self.aprobar() ` | Invoca ` self.aprobar ` con los argumentos indicados. |
| 103 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 104 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 106 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 107 | ` self.solicitud.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 108 | ` "ACEPTADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 106. |
| 111 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 112 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 113 | ` "RESERVADO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 116 | ` def test_no_permite_aprobar_dos_veces(self): ` | Define la función ` test_no_permite_aprobar_dos_veces ` con los parámetros ` self `. |
| 117 | ` self.aprobar() ` | Invoca ` self.aprobar ` con los argumentos indicados. |
| 119 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 120 | ` self.aprobar() ` | Invoca ` self.aprobar ` con los argumentos indicados. |
| 122 | ` self.assertEqual(Reserva.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 124 | ` def test_no_aprueba_animal_reservado(self): ` | Define la función ` test_no_aprueba_animal_reservado ` con los parámetros ` self `. |
| 125 | ` self.animal.estado = "RESERVADO" ` | Asigna ` 'RESERVADO' ` a ` self.animal.estado `. |
| 126 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 128 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 129 | ` self.aprobar() ` | Invoca ` self.aprobar ` con los argumentos indicados. |
| 131 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 133 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 134 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 135 | ` self.solicitud.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 134. |
| 136 | ` "PENDIENTE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 134. |
| 137 | ` ) ` | Delimita la estructura de la instrucción de la línea 134. |
| 139 | ` def test_no_aprueba_solicitud_rechazada(self): ` | Define la función ` test_no_aprueba_solicitud_rechazada ` con los parámetros ` self `. |
| 140 | ` self.solicitud.estado = "RECHAZADA" ` | Asigna ` 'RECHAZADA' ` a ` self.solicitud.estado `. |
| 141 | ` self.solicitud.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 143 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 144 | ` self.aprobar() ` | Invoca ` self.aprobar ` con los argumentos indicados. |
| 146 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 148 | ` def test_usuario_normal_no_puede_aprobar(self): ` | Define la función ` test_usuario_normal_no_puede_aprobar ` con los parámetros ` self `. |
| 149 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 150 | ` self.aprobar(usuario=self.usuario_normal) ` | Invoca ` self.aprobar ` con los argumentos indicados. |
| 152 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 154 | ` def test_rechaza_vencimiento_pasado(self): ` | Define la función ` test_rechaza_vencimiento_pasado ` con los parámetros ` self `. |
| 155 | ` self.vencimiento = ( ` | Asigna ` timezone.now() - timedelta(days=1) ` a ` self.vencimiento `. |
| 156 | ` timezone.now() - timedelta(days=1) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 157 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 159 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 160 | ` self.aprobar() ` | Invoca ` self.aprobar ` con los argumentos indicados. |
| 162 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 164 | ` def test_solicitud_revisada_puede_aprobarse(self): ` | Define la función ` test_solicitud_revisada_puede_aprobarse ` con los parámetros ` self `. |
| 165 | ` self.solicitud.estado = "REVISADA" ` | Asigna ` 'REVISADA' ` a ` self.solicitud.estado `. |
| 166 | ` self.solicitud.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 168 | ` reserva = self.aprobar() ` | Asigna ` self.aprobar() ` a ` reserva `. |
| 170 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 172 | ` self.assertEqual(reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 173 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 174 | ` self.solicitud.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 175 | ` "ACEPTADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 173. |
| 178 | ` def test_error_no_modifica_datos(self): ` | Define la función ` test_error_no_modifica_datos ` con los parámetros ` self `. |
| 179 | ` self.animal.estado = "NO_DISPONIBLE" ` | Asigna ` 'NO_DISPONIBLE' ` a ` self.animal.estado `. |
| 180 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 182 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 183 | ` self.aprobar() ` | Invoca ` self.aprobar ` con los argumentos indicados. |
| 185 | ` self.solicitud.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 186 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 188 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 189 | ` self.solicitud.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 188. |
| 190 | ` "PENDIENTE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 188. |
| 191 | ` ) ` | Delimita la estructura de la instrucción de la línea 188. |
| 192 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 193 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 194 | ` "NO_DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 192. |
| 195 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 196 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
