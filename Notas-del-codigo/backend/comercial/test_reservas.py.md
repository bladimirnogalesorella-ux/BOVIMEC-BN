# backend/comercial/test_reservas.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_reservas.py)

147 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import timedelta ` | Importa ` timedelta ` desde ` datetime `. |
| 4 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 5 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 7 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 9 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 10 | ` from ganado.models import Ganado, Raza ` | Importa ` Ganado, Raza ` desde ` ganado.models `. |
| 11 | ` from comercial.models import Reserva, DetalleReserva ` | Importa ` Reserva, DetalleReserva ` desde ` comercial.models `. |
| 13 | ` from comercial.reservas_services import ( ` | Importa ` registrar_reserva, cancelar_reserva, vencer_reservas ` desde ` comercial.reservas_services `. |
| 14 | ` registrar_reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 15 | ` cancelar_reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 16 | ` vencer_reservas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 13. |
| 17 | ` ) ` | Delimita la estructura de la instrucción de la línea 13. |
| 20 | ` class ReservasServicesTests(TestCase): ` | Define la clase ` ReservasServicesTests ` que hereda de ` TestCase `. |
| 22 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 23 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 25 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 26 | ` username="admin_reservas_test", ` | Asigna o pasa ` "admin_reservas_test" ` al nombre ` username `. |
| 27 | ` email="reservas_test@example.com", ` | Asigna o pasa ` "reservas_test@example.com" ` al nombre ` email `. |
| 28 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 29 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 31 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 32 | ` username="usuario_reservas_test", ` | Asigna o pasa ` "usuario_reservas_test" ` al nombre ` username `. |
| 33 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 34 | ` ) ` | Delimita la estructura de la instrucción de la línea 31. |
| 36 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 37 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 38 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 39 | ` telefono="71234567", ` | Asigna o pasa ` "71234567" ` al nombre ` telefono `. |
| 40 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 41 | ` ) ` | Delimita la estructura de la instrucción de la línea 36. |
| 43 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 44 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 47 | ` self.animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal `. |
| 48 | ` codigo="RES-001", ` | Asigna o pasa ` "RES-001" ` al nombre ` codigo `. |
| 49 | ` nombre_identificador="Toro de prueba", ` | Asigna o pasa ` "Toro de prueba" ` al nombre ` nombre_identificador `. |
| 50 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 51 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 52 | ` precio="5000.00", ` | Asigna o pasa ` "5000.00" ` al nombre ` precio `. |
| 53 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 54 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 57 | ` self.vencimiento = ( ` | Asigna ` timezone.now() + timedelta(days=3) ` a ` self.vencimiento `. |
| 58 | ` timezone.now() + timedelta(days=3) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 57. |
| 61 | ` def crear_reserva(self): ` | Define la función ` crear_reserva ` con los parámetros ` self `. |
| 62 | ` return registrar_reserva( ` | Devuelve el resultado de ` registrar_reserva ` al llamador. |
| 63 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 64 | ` ganado_ids=[self.animal.pk], ` | Asigna o pasa ` [self.animal.pk] ` al nombre ` ganado_ids `. |
| 65 | ` fecha_vencimiento=self.vencimiento, ` | Asigna o pasa ` self.vencimiento ` al nombre ` fecha_vencimiento `. |
| 66 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 67 | ` observacion="Reserva de prueba", ` | Asigna o pasa ` "Reserva de prueba" ` al nombre ` observacion `. |
| 68 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 70 | ` def test_registrar_reserva(self): ` | Define la función ` test_registrar_reserva ` con los parámetros ` self `. |
| 71 | ` reserva = self.crear_reserva() ` | Asigna ` self.crear_reserva() ` a ` reserva `. |
| 73 | ` self.assertEqual(reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 75 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 76 | ` DetalleReserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 77 | ` reserva=reserva ` | Asigna o pasa ` reserva ` al nombre ` reserva `. |
| 78 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 79 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 82 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 83 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 84 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 85 | ` "RESERVADO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 88 | ` def test_no_reservar_animal_dos_veces(self): ` | Define la función ` test_no_reservar_animal_dos_veces ` con los parámetros ` self `. |
| 89 | ` self.crear_reserva() ` | Invoca ` self.crear_reserva ` con los argumentos indicados. |
| 91 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 92 | ` self.crear_reserva() ` | Invoca ` self.crear_reserva ` con los argumentos indicados. |
| 94 | ` self.assertEqual(Reserva.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 96 | ` def test_cancelar_reserva_libera_animal(self): ` | Define la función ` test_cancelar_reserva_libera_animal ` con los parámetros ` self `. |
| 97 | ` reserva = self.crear_reserva() ` | Asigna ` self.crear_reserva() ` a ` reserva `. |
| 99 | ` cancelar_reserva( ` | Invoca ` cancelar_reserva ` con los argumentos indicados. |
| 100 | ` reserva_id=reserva.pk, ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 101 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 102 | ` motivo="El comprador desistió", ` | Asigna o pasa ` "El comprador desistió" ` al nombre ` motivo `. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 99. |
| 105 | ` reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 106 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 108 | ` self.assertEqual(reserva.estado, "CANCELADA") ` | Verifica que ambos valores sean iguales. |
| 109 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 110 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 111 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 109. |
| 112 | ` ) ` | Delimita la estructura de la instrucción de la línea 109. |
| 114 | ` def test_usuario_normal_no_crea_reserva(self): ` | Define la función ` test_usuario_normal_no_crea_reserva ` con los parámetros ` self `. |
| 115 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 116 | ` registrar_reserva( ` | Invoca ` registrar_reserva ` con los argumentos indicados. |
| 117 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 118 | ` ganado_ids=[self.animal.pk], ` | Asigna o pasa ` [self.animal.pk] ` al nombre ` ganado_ids `. |
| 119 | ` fecha_vencimiento=self.vencimiento, ` | Asigna o pasa ` self.vencimiento ` al nombre ` fecha_vencimiento `. |
| 120 | ` usuario=self.usuario_normal, ` | Asigna o pasa ` self.usuario_normal ` al nombre ` usuario `. |
| 121 | ` ) ` | Delimita la estructura de la instrucción de la línea 116. |
| 123 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 125 | ` def test_rechaza_fecha_vencida(self): ` | Define la función ` test_rechaza_fecha_vencida ` con los parámetros ` self `. |
| 126 | ` fecha_pasada = ( ` | Asigna ` timezone.now() - timedelta(days=1) ` a ` fecha_pasada `. |
| 127 | ` timezone.now() - timedelta(days=1) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 126. |
| 130 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 131 | ` registrar_reserva( ` | Invoca ` registrar_reserva ` con los argumentos indicados. |
| 132 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 133 | ` ganado_ids=[self.animal.pk], ` | Asigna o pasa ` [self.animal.pk] ` al nombre ` ganado_ids `. |
| 134 | ` fecha_vencimiento=fecha_pasada, ` | Asigna o pasa ` fecha_pasada ` al nombre ` fecha_vencimiento `. |
| 135 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 136 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 138 | ` self.assertEqual(Reserva.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 140 | ` def test_no_cancelar_reserva_dos_veces(self): ` | Define la función ` test_no_cancelar_reserva_dos_veces ` con los parámetros ` self `. |
| 141 | ` reserva = self.crear_reserva() ` | Asigna ` self.crear_reserva() ` a ` reserva `. |
| 143 | ` cancelar_reserva( ` | Invoca ` cancelar_reserva ` con los argumentos indicados. |
| 144 | ` reserva_id=reserva.pk, ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 145 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 143. |
| 148 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 149 | ` cancelar_reserva( ` | Invoca ` cancelar_reserva ` con los argumentos indicados. |
| 150 | ` reserva_id=reserva.pk, ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 151 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 152 | ` ) ` | Delimita la estructura de la instrucción de la línea 149. |
| 154 | ` def test_vencer_reserva_libera_animal(self): ` | Define la función ` test_vencer_reserva_libera_animal ` con los parámetros ` self `. |
| 155 | ` reserva = self.crear_reserva() ` | Asigna ` self.crear_reserva() ` a ` reserva `. |
| 157 | ` # Simulamos una reserva cuyo plazo terminó. ` | Comentario que describe ` Simulamos una reserva cuyo plazo terminó. `. |
| 158 | ` Reserva.objects.filter(pk=reserva.pk).update( ` | Actualiza los campos indicados. |
| 159 | ` fecha_vencimiento=( ` | Asigna o pasa ` ( ` al nombre ` fecha_vencimiento `. |
| 160 | ` timezone.now() - timedelta(minutes=1) ` | Invoca ` timezone.now ` con los argumentos indicados. |
| 161 | ` ) ` | Delimita la estructura de la instrucción de la línea 158. |
| 162 | ` ) ` | Delimita la estructura de la instrucción de la línea 158. |
| 164 | ` total = vencer_reservas() ` | Asigna ` vencer_reservas() ` a ` total `. |
| 166 | ` reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 167 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 169 | ` self.assertEqual(total, 1) ` | Verifica que ambos valores sean iguales. |
| 170 | ` self.assertEqual(reserva.estado, "VENCIDA") ` | Verifica que ambos valores sean iguales. |
| 171 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 172 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 173 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 171. |
| 174 | ` ) ` | Delimita la estructura de la instrucción de la línea 171. |
| 176 | ` def test_no_vencer_reserva_vigente(self): ` | Define la función ` test_no_vencer_reserva_vigente ` con los parámetros ` self `. |
| 177 | ` reserva = self.crear_reserva() ` | Asigna ` self.crear_reserva() ` a ` reserva `. |
| 179 | ` total = vencer_reservas() ` | Asigna ` vencer_reservas() ` a ` total `. |
| 181 | ` reserva.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 182 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 184 | ` self.assertEqual(total, 0) ` | Verifica que ambos valores sean iguales. |
| 185 | ` self.assertEqual(reserva.estado, "ACTIVA") ` | Verifica que ambos valores sean iguales. |
| 186 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 187 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 186. |
| 188 | ` "RESERVADO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 186. |
| 189 | ` ) ` | Delimita la estructura de la instrucción de la línea 186. |
