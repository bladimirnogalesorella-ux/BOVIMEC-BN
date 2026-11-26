# backend/comercial/test_ventas.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_ventas.py)

246 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 5 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 8 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 9 | ` from ganado.models import Ganado, Raza, Lote, MovimientoLote ` | Importa ` Ganado, Raza, Lote, MovimientoLote ` desde ` ganado.models `. |
| 10 | ` from comercial.models import Venta, DetalleVenta ` | Importa ` Venta, DetalleVenta ` desde ` comercial.models `. |
| 12 | ` from comercial.ventas_services import ( ` | Importa ` registrar_venta_pendiente, confirmar_venta, cancelar_venta_pendiente ` desde ` comercial.ventas_services `. |
| 13 | ` registrar_venta_pendiente, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 14 | ` confirmar_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 15 | ` cancelar_venta_pendiente, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 12. |
| 19 | ` class VentasServicesTests(TestCase): ` | Define la clase ` VentasServicesTests ` que hereda de ` TestCase `. |
| 21 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 22 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 24 | ` self.administrador = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.administrador `. |
| 25 | ` username="admin_ventas_test", ` | Asigna o pasa ` "admin_ventas_test" ` al nombre ` username `. |
| 26 | ` email="ventas_test@example.com", ` | Asigna o pasa ` "ventas_test@example.com" ` al nombre ` email `. |
| 27 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 24. |
| 30 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 31 | ` username="usuario_ventas_test", ` | Asigna o pasa ` "usuario_ventas_test" ` al nombre ` username `. |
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
| 47 | ` codigo="VEN-001", ` | Asigna o pasa ` "VEN-001" ` al nombre ` codigo `. |
| 48 | ` nombre_identificador="Toro de prueba", ` | Asigna o pasa ` "Toro de prueba" ` al nombre ` nombre_identificador `. |
| 49 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 50 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 51 | ` precio=Decimal("8500.00"), ` | Asigna o pasa ` Decimal("8500.00") ` al nombre ` precio `. |
| 52 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 53 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 54 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 56 | ` self.animal2 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal2 `. |
| 57 | ` codigo="VEN-002", ` | Asigna o pasa ` "VEN-002" ` al nombre ` codigo `. |
| 58 | ` nombre_identificador="Segundo toro", ` | Asigna o pasa ` "Segundo toro" ` al nombre ` nombre_identificador `. |
| 59 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 60 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 61 | ` precio=Decimal("7500.00"), ` | Asigna o pasa ` Decimal("7500.00") ` al nombre ` precio `. |
| 62 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 63 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 56. |
| 66 | ` def registrar(self): ` | Define la función ` registrar ` con los parámetros ` self `. |
| 67 | ` return registrar_venta_pendiente( ` | Devuelve el resultado de ` registrar_venta_pendiente ` al llamador. |
| 68 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 69 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 70 | ` { ` | Delimita la estructura de la instrucción de la línea 67. |
| 71 | ` "ganado_id": self.animal.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal.pk `. |
| 72 | ` "precio_venta": "8500.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "8500.00" `. |
| 73 | ` } ` | Delimita la estructura de la instrucción de la línea 67. |
| 74 | ` ], ` | Delimita la estructura de la instrucción de la línea 67. |
| 75 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 76 | ` observacion="Venta de prueba", ` | Asigna o pasa ` "Venta de prueba" ` al nombre ` observacion `. |
| 77 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 79 | ` def test_registrar_venta_pendiente(self): ` | Define la función ` test_registrar_venta_pendiente ` con los parámetros ` self `. |
| 80 | ` venta = self.registrar() ` | Asigna ` self.registrar() ` a ` venta `. |
| 82 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 83 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 84 | ` venta.total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 85 | ` Decimal("8500.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 86 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 87 | ` self.assertEqual(DetalleVenta.objects.count(), 1) ` | Verifica que ambos valores sean iguales. |
| 89 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 90 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 91 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 92 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 90. |
| 93 | ` ) ` | Delimita la estructura de la instrucción de la línea 90. |
| 95 | ` def test_confirmar_venta(self): ` | Define la función ` test_confirmar_venta ` con los parámetros ` self `. |
| 96 | ` venta = self.registrar() ` | Asigna ` self.registrar() ` a ` venta `. |
| 98 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 99 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 100 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 98. |
| 103 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 104 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 106 | ` self.assertEqual(venta.estado, "CONFIRMADA") ` | Verifica que ambos valores sean iguales. |
| 107 | ` self.assertEqual(self.animal.estado, "VENDIDO") ` | Verifica que ambos valores sean iguales. |
| 108 | ` self.assertFalse(self.animal.publicado) ` | Verifica que la condición sea falsa. |
| 110 | ` def test_no_confirmar_venta_dos_veces(self): ` | Define la función ` test_no_confirmar_venta_dos_veces ` con los parámetros ` self `. |
| 111 | ` venta = self.registrar() ` | Asigna ` self.registrar() ` a ` venta `. |
| 113 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 114 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 115 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 116 | ` ) ` | Delimita la estructura de la instrucción de la línea 113. |
| 118 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 119 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 120 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 121 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 122 | ` ) ` | Delimita la estructura de la instrucción de la línea 119. |
| 124 | ` def test_no_vender_animal_vendido(self): ` | Define la función ` test_no_vender_animal_vendido ` con los parámetros ` self `. |
| 125 | ` self.animal.estado = "VENDIDO" ` | Asigna ` 'VENDIDO' ` a ` self.animal.estado `. |
| 126 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 128 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 129 | ` self.registrar() ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 131 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 133 | ` def test_no_confirmar_animal_reservado(self): ` | Define la función ` test_no_confirmar_animal_reservado ` con los parámetros ` self `. |
| 134 | ` venta = self.registrar() ` | Asigna ` self.registrar() ` a ` venta `. |
| 136 | ` self.animal.estado = "RESERVADO" ` | Asigna ` 'RESERVADO' ` a ` self.animal.estado `. |
| 137 | ` self.animal.save(update_fields=["estado"]) ` | Guarda los cambios de la instancia. |
| 139 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 140 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 141 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 142 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 143 | ` ) ` | Delimita la estructura de la instrucción de la línea 140. |
| 145 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 146 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 148 | ` def test_cancelar_venta_pendiente(self): ` | Define la función ` test_cancelar_venta_pendiente ` con los parámetros ` self `. |
| 149 | ` venta = self.registrar() ` | Asigna ` self.registrar() ` a ` venta `. |
| 151 | ` cancelar_venta_pendiente( ` | Invoca ` cancelar_venta_pendiente ` con los argumentos indicados. |
| 152 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 153 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 154 | ` motivo="Comprador desistió", ` | Asigna o pasa ` "Comprador desistió" ` al nombre ` motivo `. |
| 155 | ` ) ` | Delimita la estructura de la instrucción de la línea 151. |
| 157 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 158 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 160 | ` self.assertEqual(venta.estado, "CANCELADA") ` | Verifica que ambos valores sean iguales. |
| 161 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 162 | ` self.animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 163 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 161. |
| 164 | ` ) ` | Delimita la estructura de la instrucción de la línea 161. |
| 166 | ` def test_usuario_normal_no_registra_venta(self): ` | Define la función ` test_usuario_normal_no_registra_venta ` con los parámetros ` self `. |
| 167 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 168 | ` registrar_venta_pendiente( ` | Invoca ` registrar_venta_pendiente ` con los argumentos indicados. |
| 169 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 170 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 171 | ` { ` | Delimita la estructura de la instrucción de la línea 168. |
| 172 | ` "ganado_id": self.animal.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal.pk `. |
| 173 | ` "precio_venta": "8500.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "8500.00" `. |
| 174 | ` } ` | Delimita la estructura de la instrucción de la línea 168. |
| 175 | ` ], ` | Delimita la estructura de la instrucción de la línea 168. |
| 176 | ` usuario=self.usuario_normal, ` | Asigna o pasa ` self.usuario_normal ` al nombre ` usuario `. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 168. |
| 179 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 181 | ` def test_rechaza_precio_negativo(self): ` | Define la función ` test_rechaza_precio_negativo ` con los parámetros ` self `. |
| 182 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 183 | ` registrar_venta_pendiente( ` | Invoca ` registrar_venta_pendiente ` con los argumentos indicados. |
| 184 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 185 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 186 | ` { ` | Delimita la estructura de la instrucción de la línea 183. |
| 187 | ` "ganado_id": self.animal.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal.pk `. |
| 188 | ` "precio_venta": "-100.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "-100.00" `. |
| 189 | ` } ` | Delimita la estructura de la instrucción de la línea 183. |
| 190 | ` ], ` | Delimita la estructura de la instrucción de la línea 183. |
| 191 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 192 | ` ) ` | Delimita la estructura de la instrucción de la línea 183. |
| 194 | ` self.assertEqual(Venta.objects.count(), 0) ` | Verifica que ambos valores sean iguales. |
| 196 | ` def test_calcular_total_varios_animales(self): ` | Define la función ` test_calcular_total_varios_animales ` con los parámetros ` self `. |
| 197 | ` venta = registrar_venta_pendiente( ` | Asigna el resultado de ` registrar_venta_pendiente ` a ` venta `. |
| 198 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 199 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 200 | ` { ` | Delimita la estructura de la instrucción de la línea 197. |
| 201 | ` "ganado_id": self.animal.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal.pk `. |
| 202 | ` "precio_venta": "8500.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "8500.00" `. |
| 203 | ` }, ` | Delimita la estructura de la instrucción de la línea 197. |
| 204 | ` { ` | Delimita la estructura de la instrucción de la línea 197. |
| 205 | ` "ganado_id": self.animal2.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal2.pk `. |
| 206 | ` "precio_venta": "7500.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "7500.00" `. |
| 207 | ` }, ` | Delimita la estructura de la instrucción de la línea 197. |
| 208 | ` ], ` | Delimita la estructura de la instrucción de la línea 197. |
| 209 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 210 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 212 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 213 | ` venta.total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 212. |
| 214 | ` Decimal("16000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 215 | ` ) ` | Delimita la estructura de la instrucción de la línea 212. |
| 216 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 217 | ` venta.detalles.count(), ` | Cuenta los elementos que coinciden. |
| 218 | ` 2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 216. |
| 219 | ` ) ` | Delimita la estructura de la instrucción de la línea 216. |
| 221 | ` def test_no_repetir_animal_en_venta(self): ` | Define la función ` test_no_repetir_animal_en_venta ` con los parámetros ` self `. |
| 222 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 223 | ` registrar_venta_pendiente( ` | Invoca ` registrar_venta_pendiente ` con los argumentos indicados. |
| 224 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 225 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 226 | ` { ` | Delimita la estructura de la instrucción de la línea 223. |
| 227 | ` "ganado_id": self.animal.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal.pk `. |
| 228 | ` "precio_venta": "8500.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "8500.00" `. |
| 229 | ` }, ` | Delimita la estructura de la instrucción de la línea 223. |
| 230 | ` { ` | Delimita la estructura de la instrucción de la línea 223. |
| 231 | ` "ganado_id": self.animal.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal.pk `. |
| 232 | ` "precio_venta": "8500.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "8500.00" `. |
| 233 | ` }, ` | Delimita la estructura de la instrucción de la línea 223. |
| 234 | ` ], ` | Delimita la estructura de la instrucción de la línea 223. |
| 235 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 236 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 238 | ` def test_confirmar_venta_retira_animal_lote(self): ` | Define la función ` test_confirmar_venta_retira_animal_lote ` con los parámetros ` self `. |
| 239 | ` lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` lote `. |
| 240 | ` codigo="LOT-VENTA-001", ` | Asigna o pasa ` "LOT-VENTA-001" ` al nombre ` codigo `. |
| 241 | ` nombre="Lote de ventas", ` | Asigna o pasa ` "Lote de ventas" ` al nombre ` nombre `. |
| 242 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 243 | ` ) ` | Delimita la estructura de la instrucción de la línea 239. |
| 245 | ` self.animal.lote_actual = lote ` | Asigna ` lote ` a ` self.animal.lote_actual `. |
| 246 | ` self.animal.save(update_fields=["lote_actual"]) ` | Guarda los cambios de la instancia. |
| 248 | ` venta = self.registrar() ` | Asigna ` self.registrar() ` a ` venta `. |
| 250 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 251 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 252 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 253 | ` ) ` | Delimita la estructura de la instrucción de la línea 250. |
| 255 | ` self.animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 257 | ` self.assertIsNone(self.animal.lote_actual_id) ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 258 | ` self.assertEqual(self.animal.estado, "VENDIDO") ` | Verifica que ambos valores sean iguales. |
| 260 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 261 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 262 | ` ganado=self.animal, ` | Asigna o pasa ` self.animal ` al nombre ` ganado `. |
| 263 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 264 | ` lote_origen=lote, ` | Asigna o pasa ` lote ` al nombre ` lote_origen `. |
| 265 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 266 | ` ) ` | Delimita la estructura de la instrucción de la línea 260. |
| 268 | ` def test_no_confirmar_mismo_animal_en_dos_ventas(self): ` | Define la función ` test_no_confirmar_mismo_animal_en_dos_ventas ` con los parámetros ` self `. |
| 269 | ` venta1 = self.registrar() ` | Asigna ` self.registrar() ` a ` venta1 `. |
| 271 | ` venta2 = registrar_venta_pendiente( ` | Asigna el resultado de ` registrar_venta_pendiente ` a ` venta2 `. |
| 272 | ` comprador_id=self.comprador.pk, ` | Asigna o pasa ` self.comprador.pk ` al nombre ` comprador_id `. |
| 273 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 274 | ` { ` | Delimita la estructura de la instrucción de la línea 271. |
| 275 | ` "ganado_id": self.animal.pk, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` self.animal.pk `. |
| 276 | ` "precio_venta": "9000.00", ` | Especifica el valor o tipo de ` precio_venta ` mediante ` "9000.00" `. |
| 277 | ` } ` | Delimita la estructura de la instrucción de la línea 271. |
| 278 | ` ], ` | Delimita la estructura de la instrucción de la línea 271. |
| 279 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 280 | ` ) ` | Delimita la estructura de la instrucción de la línea 271. |
| 282 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 283 | ` venta_id=venta1.pk, ` | Asigna o pasa ` venta1.pk ` al nombre ` venta_id `. |
| 284 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 285 | ` ) ` | Delimita la estructura de la instrucción de la línea 282. |
| 287 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 288 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 289 | ` venta_id=venta2.pk, ` | Asigna o pasa ` venta2.pk ` al nombre ` venta_id `. |
| 290 | ` usuario=self.administrador, ` | Asigna o pasa ` self.administrador ` al nombre ` usuario `. |
| 291 | ` ) ` | Delimita la estructura de la instrucción de la línea 288. |
| 293 | ` venta2.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 295 | ` self.assertEqual(venta2.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 296 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 297 | ` Venta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 298 | ` estado="CONFIRMADA" ` | Asigna o pasa ` "CONFIRMADA" ` al nombre ` estado `. |
| 299 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 300 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 296. |
| 301 | ` ) ` | Delimita la estructura de la instrucción de la línea 296. |
