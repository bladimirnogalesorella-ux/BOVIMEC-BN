# backend/comercial/test_ventas_lotes.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/comercial/test_ventas_lotes.py)

364 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 5 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 8 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 9 | ` from ganado.models import Ganado, Raza, Lote, MovimientoLote ` | Importa ` Ganado, Raza, Lote, MovimientoLote ` desde ` ganado.models `. |
| 10 | ` from comercial.models import Venta, DetalleVenta ` | Importa ` Venta, DetalleVenta ` desde ` comercial.models `. |
| 12 | ` from comercial.ventas_lotes_services import ( ` | Importa ` registrar_venta_lote_pendiente ` desde ` comercial.ventas_lotes_services `. |
| 13 | ` registrar_venta_lote_pendiente, ` | Aporta un valor o parte de la instrucción iniciada en la línea 12. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 12. |
| 16 | ` from comercial.ventas_services import confirmar_venta ` | Importa ` confirmar_venta ` desde ` comercial.ventas_services `. |
| 19 | ` class VentasLotesTests(TestCase): ` | Define la clase ` VentasLotesTests ` que hereda de ` TestCase `. |
| 21 | ` def setUp(self): ` | Define la función ` setUp ` con los parámetros ` self `. |
| 22 | ` Usuario = get_user_model() ` | Asigna ` get_user_model() ` a ` Usuario `. |
| 24 | ` self.admin = Usuario.objects.create_superuser( ` | Asigna el resultado de ` Usuario.objects.create_superuser ` a ` self.admin `. |
| 25 | ` username="admin_ventas_lotes", ` | Asigna o pasa ` "admin_ventas_lotes" ` al nombre ` username `. |
| 26 | ` email="lotes_test@example.com", ` | Asigna o pasa ` "lotes_test@example.com" ` al nombre ` email `. |
| 27 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 24. |
| 30 | ` self.usuario_normal = Usuario.objects.create_user( ` | Asigna el resultado de ` Usuario.objects.create_user ` a ` self.usuario_normal `. |
| 31 | ` username="usuario_lotes_test", ` | Asigna o pasa ` "usuario_lotes_test" ` al nombre ` username `. |
| 32 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporal123!" ` al nombre ` password `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 35 | ` self.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` self.comprador `. |
| 36 | ` nombres="Carlos", ` | Asigna o pasa ` "Carlos" ` al nombre ` nombres `. |
| 37 | ` apellidos="Mendoza", ` | Asigna o pasa ` "Mendoza" ` al nombre ` apellidos `. |
| 38 | ` telefono="70000001", ` | Asigna o pasa ` "70000001" ` al nombre ` telefono `. |
| 39 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 40 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 42 | ` self.raza = Raza.objects.create( ` | Asigna el resultado de ` Raza.objects.create ` a ` self.raza `. |
| 43 | ` nombre="Brahman", ` | Asigna o pasa ` "Brahman" ` al nombre ` nombre `. |
| 44 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 46 | ` self.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.lote `. |
| 47 | ` codigo="LOT-PRUEBA-001", ` | Asigna o pasa ` "LOT-PRUEBA-001" ` al nombre ` codigo `. |
| 48 | ` nombre="Lote comercial de prueba", ` | Asigna o pasa ` "Lote comercial de prueba" ` al nombre ` nombre `. |
| 49 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 50 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 52 | ` self.otro_lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` self.otro_lote `. |
| 53 | ` codigo="LOT-PRUEBA-002", ` | Asigna o pasa ` "LOT-PRUEBA-002" ` al nombre ` codigo `. |
| 54 | ` nombre="Segundo lote", ` | Asigna o pasa ` "Segundo lote" ` al nombre ` nombre `. |
| 55 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 52. |
| 58 | ` self.animal1 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal1 `. |
| 59 | ` codigo="VL-001", ` | Asigna o pasa ` "VL-001" ` al nombre ` codigo `. |
| 60 | ` nombre_identificador="Toro uno", ` | Asigna o pasa ` "Toro uno" ` al nombre ` nombre_identificador `. |
| 61 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 62 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 63 | ` precio=Decimal("8000.00"), ` | Asigna o pasa ` Decimal("8000.00") ` al nombre ` precio `. |
| 64 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 65 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 66 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 67 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 69 | ` self.animal2 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal2 `. |
| 70 | ` codigo="VL-002", ` | Asigna o pasa ` "VL-002" ` al nombre ` codigo `. |
| 71 | ` nombre_identificador="Toro dos", ` | Asigna o pasa ` "Toro dos" ` al nombre ` nombre_identificador `. |
| 72 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 73 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 74 | ` precio=Decimal("7000.00"), ` | Asigna o pasa ` Decimal("7000.00") ` al nombre ` precio `. |
| 75 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 76 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 77 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 80 | ` self.animal3 = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` self.animal3 `. |
| 81 | ` codigo="VL-003", ` | Asigna o pasa ` "VL-003" ` al nombre ` codigo `. |
| 82 | ` nombre_identificador="Toro tres", ` | Asigna o pasa ` "Toro tres" ` al nombre ` nombre_identificador `. |
| 83 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 84 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 85 | ` precio=Decimal("5000.00"), ` | Asigna o pasa ` Decimal("5000.00") ` al nombre ` precio `. |
| 86 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 87 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 88 | ` lote_actual=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 80. |
| 91 | ` def registrar(self, **opciones): ` | Define la función ` registrar ` con los parámetros ` self `. |
| 92 | ` datos = { ` | Asigna ` {'lote_id': self.lote.pk, 'comprador_id': self.comprador.pk, 'usuario': self.admin} ` a ` datos `. |
| 93 | ` "lote_id": self.lote.pk, ` | Especifica el valor o tipo de ` lote_id ` mediante ` self.lote.pk `. |
| 94 | ` "comprador_id": self.comprador.pk, ` | Especifica el valor o tipo de ` comprador_id ` mediante ` self.comprador.pk `. |
| 95 | ` "usuario": self.admin, ` | Especifica el valor o tipo de ` usuario ` mediante ` self.admin `. |
| 96 | ` } ` | Delimita la estructura de la instrucción de la línea 92. |
| 98 | ` datos.update(opciones) ` | Actualiza los campos indicados. |
| 100 | ` return registrar_venta_lote_pendiente(**datos) ` | Devuelve ` registrar_venta_lote_pendiente(**datos) ` al llamador. |
| 102 | ` # ====================================== ` | Comentario o separador visual del código. |
| 103 | ` # VENTA COMPLETA ` | Comentario que describe ` VENTA COMPLETA `. |
| 104 | ` # ====================================== ` | Comentario o separador visual del código. |
| 106 | ` def test_registrar_lote_completo(self): ` | Define la función ` test_registrar_lote_completo ` con los parámetros ` self `. |
| 107 | ` venta = self.registrar() ` | Asigna ` self.registrar() ` a ` venta `. |
| 109 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 110 | ` self.assertEqual(venta.total, Decimal("20000.00")) ` | Verifica que ambos valores sean iguales. |
| 111 | ` self.assertEqual(venta.detalles.count(), 3) ` | Verifica que ambos valores sean iguales. |
| 113 | ` # ====================================== ` | Comentario o separador visual del código. |
| 114 | ` # VENTA PARCIAL ` | Comentario que describe ` VENTA PARCIAL `. |
| 115 | ` # ====================================== ` | Comentario o separador visual del código. |
| 117 | ` def test_vender_animales_seleccionados(self): ` | Define la función ` test_vender_animales_seleccionados ` con los parámetros ` self `. |
| 118 | ` venta = self.registrar( ` | Asigna el resultado de ` self.registrar ` a ` venta `. |
| 119 | ` ganado_ids=[ ` | Asigna o pasa ` [ ` al nombre ` ganado_ids `. |
| 120 | ` self.animal1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 121 | ` self.animal3.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 118. |
| 122 | ` ] ` | Delimita la estructura de la instrucción de la línea 118. |
| 123 | ` ) ` | Delimita la estructura de la instrucción de la línea 118. |
| 125 | ` self.assertEqual(venta.total, Decimal("13000.00")) ` | Verifica que ambos valores sean iguales. |
| 126 | ` self.assertEqual(venta.detalles.count(), 2) ` | Verifica que ambos valores sean iguales. |
| 128 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 129 | ` venta.detalles.filter( ` | Filtra los resultados con los criterios indicados. |
| 130 | ` ganado=self.animal2 ` | Asigna o pasa ` self.animal2 ` al nombre ` ganado `. |
| 131 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 132 | ` ) ` | Delimita la estructura de la instrucción de la línea 128. |
| 134 | ` # ====================================== ` | Comentario o separador visual del código. |
| 135 | ` # PRECIO TOTAL NEGOCIADO ` | Comentario que describe ` PRECIO TOTAL NEGOCIADO `. |
| 136 | ` # ====================================== ` | Comentario o separador visual del código. |
| 138 | ` def test_precio_negociado_proporcional(self): ` | Define la función ` test_precio_negociado_proporcional ` con los parámetros ` self `. |
| 139 | ` venta = self.registrar( ` | Asigna el resultado de ` self.registrar ` a ` venta `. |
| 140 | ` precio_total_negociado="18000.00" ` | Asigna o pasa ` "18000.00" ` al nombre ` precio_total_negociado `. |
| 141 | ` ) ` | Delimita la estructura de la instrucción de la línea 139. |
| 143 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 144 | ` venta.total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 145 | ` Decimal("18000.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 143. |
| 148 | ` precios = dict( ` | Asigna el resultado de ` dict ` a ` precios `. |
| 149 | ` venta.detalles.values_list( ` | Invoca ` venta.detalles.values_list ` con los argumentos indicados. |
| 150 | ` "ganado_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 151 | ` "precio_venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 152 | ` ) ` | Delimita la estructura de la instrucción de la línea 148. |
| 153 | ` ) ` | Delimita la estructura de la instrucción de la línea 148. |
| 155 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 156 | ` precios[self.animal1.pk], ` | Aporta un valor o parte de la instrucción iniciada en la línea 155. |
| 157 | ` Decimal("7200.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 158 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
| 160 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 161 | ` precios[self.animal2.pk], ` | Aporta un valor o parte de la instrucción iniciada en la línea 160. |
| 162 | ` Decimal("6300.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 163 | ` ) ` | Delimita la estructura de la instrucción de la línea 160. |
| 165 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 166 | ` precios[self.animal3.pk], ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 167 | ` Decimal("4500.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 168 | ` ) ` | Delimita la estructura de la instrucción de la línea 165. |
| 170 | ` # ====================================== ` | Comentario o separador visual del código. |
| 171 | ` # REDONDEO A CENTAVOS ` | Comentario que describe ` REDONDEO A CENTAVOS `. |
| 172 | ` # ====================================== ` | Comentario o separador visual del código. |
| 174 | ` def test_distribucion_con_redondeo(self): ` | Define la función ` test_distribucion_con_redondeo ` con los parámetros ` self `. |
| 175 | ` venta = self.registrar( ` | Asigna el resultado de ` self.registrar ` a ` venta `. |
| 176 | ` precio_total_negociado="0.01" ` | Asigna o pasa ` "0.01" ` al nombre ` precio_total_negociado `. |
| 177 | ` ) ` | Delimita la estructura de la instrucción de la línea 175. |
| 179 | ` precios = list( ` | Asigna el resultado de ` list ` a ` precios `. |
| 180 | ` venta.detalles.values_list( ` | Invoca ` venta.detalles.values_list ` con los argumentos indicados. |
| 181 | ` "precio_venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 182 | ` flat=True, ` | Asigna o pasa ` True ` al nombre ` flat `. |
| 183 | ` ) ` | Delimita la estructura de la instrucción de la línea 179. |
| 184 | ` ) ` | Delimita la estructura de la instrucción de la línea 179. |
| 186 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 187 | ` sum(precios, Decimal("0.00")), ` | Invoca ` sum ` con los argumentos indicados. |
| 188 | ` Decimal("0.01"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 189 | ` ) ` | Delimita la estructura de la instrucción de la línea 186. |
| 191 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 192 | ` venta.total, ` | Aporta un valor o parte de la instrucción iniciada en la línea 191. |
| 193 | ` Decimal("0.01"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 191. |
| 196 | ` # ====================================== ` | Comentario o separador visual del código. |
| 197 | ` # TODOS LOS PRECIOS EN CERO ` | Comentario que describe ` TODOS LOS PRECIOS EN CERO `. |
| 198 | ` # ====================================== ` | Comentario o separador visual del código. |
| 200 | ` def test_distribucion_si_precios_son_cero(self): ` | Define la función ` test_distribucion_si_precios_son_cero ` con los parámetros ` self `. |
| 201 | ` Ganado.objects.filter( ` | Actualiza los campos indicados. |
| 202 | ` lote_actual=self.lote ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 203 | ` ).update( ` | Actualiza los campos indicados. |
| 204 | ` precio=Decimal("0.00") ` | Asigna o pasa ` Decimal("0.00") ` al nombre ` precio `. |
| 205 | ` ) ` | Delimita la estructura de la instrucción de la línea 201. |
| 207 | ` venta = self.registrar( ` | Asigna el resultado de ` self.registrar ` a ` venta `. |
| 208 | ` precio_total_negociado="0.02" ` | Asigna o pasa ` "0.02" ` al nombre ` precio_total_negociado `. |
| 209 | ` ) ` | Delimita la estructura de la instrucción de la línea 207. |
| 211 | ` precios = list( ` | Asigna el resultado de ` list ` a ` precios `. |
| 212 | ` venta.detalles.order_by( ` | Ordena la consulta por los campos indicados. |
| 213 | ` "ganado_id" ` | Aporta un valor o parte de la instrucción iniciada en la línea 211. |
| 214 | ` ).values_list( ` | Invoca ` .values_list ` con los argumentos indicados. |
| 215 | ` "precio_venta", ` | Aporta un valor o parte de la instrucción iniciada en la línea 211. |
| 216 | ` flat=True, ` | Asigna o pasa ` True ` al nombre ` flat `. |
| 217 | ` ) ` | Delimita la estructura de la instrucción de la línea 211. |
| 218 | ` ) ` | Delimita la estructura de la instrucción de la línea 211. |
| 220 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 221 | ` precios, ` | Aporta un valor o parte de la instrucción iniciada en la línea 220. |
| 222 | ` [ ` | Delimita la estructura de la instrucción de la línea 220. |
| 223 | ` Decimal("0.01"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 224 | ` Decimal("0.01"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 225 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 226 | ` ], ` | Delimita la estructura de la instrucción de la línea 220. |
| 227 | ` ) ` | Delimita la estructura de la instrucción de la línea 220. |
| 229 | ` # ====================================== ` | Comentario o separador visual del código. |
| 230 | ` # VENTA PENDIENTE ` | Comentario que describe ` VENTA PENDIENTE `. |
| 231 | ` # ====================================== ` | Comentario o separador visual del código. |
| 233 | ` def test_venta_pendiente_no_cambia_ganado(self): ` | Define la función ` test_venta_pendiente_no_cambia_ganado ` con los parámetros ` self `. |
| 234 | ` self.registrar() ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 236 | ` for animal in Ganado.objects.filter( ` | Recorre el resultado de ` Ganado.objects.filter ` y asigna cada elemento a ` animal `. |
| 237 | ` lote_actual=self.lote ` | Asigna o pasa ` self.lote ` al nombre ` lote_actual `. |
| 238 | ` ): ` | Delimita la estructura de la instrucción de la línea 236. |
| 239 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 240 | ` animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 239. |
| 241 | ` "DISPONIBLE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 239. |
| 242 | ` ) ` | Delimita la estructura de la instrucción de la línea 239. |
| 244 | ` self.assertTrue(animal.publicado) ` | Verifica que la condición sea verdadera. |
| 246 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 247 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 248 | ` tipo_movimiento="SALIDA" ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 249 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 250 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 246. |
| 251 | ` ) ` | Delimita la estructura de la instrucción de la línea 246. |
| 253 | ` # ====================================== ` | Comentario o separador visual del código. |
| 254 | ` # CONFIRMACION COMPLETA ` | Comentario que describe ` CONFIRMACION COMPLETA `. |
| 255 | ` # ====================================== ` | Comentario o separador visual del código. |
| 257 | ` def test_confirmacion_retira_animales_lote(self): ` | Define la función ` test_confirmacion_retira_animales_lote ` con los parámetros ` self `. |
| 258 | ` venta = self.registrar() ` | Asigna ` self.registrar() ` a ` venta `. |
| 260 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 261 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 262 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 263 | ` ) ` | Delimita la estructura de la instrucción de la línea 260. |
| 265 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 267 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 268 | ` venta.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 267. |
| 269 | ` "CONFIRMADA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 267. |
| 270 | ` ) ` | Delimita la estructura de la instrucción de la línea 267. |
| 272 | ` for animal in [ ` | Recorre ` [self.animal1, self.animal2, self.animal3] ` y asigna cada elemento a ` animal `. |
| 273 | ` self.animal1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 272. |
| 274 | ` self.animal2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 272. |
| 275 | ` self.animal3, ` | Aporta un valor o parte de la instrucción iniciada en la línea 272. |
| 276 | ` ]: ` | Delimita la estructura de la instrucción de la línea 272. |
| 277 | ` animal.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 279 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 280 | ` animal.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 279. |
| 281 | ` "VENDIDO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 279. |
| 282 | ` ) ` | Delimita la estructura de la instrucción de la línea 279. |
| 284 | ` self.assertIsNone( ` | Invoca ` self.assertIsNone ` con los argumentos indicados. |
| 285 | ` animal.lote_actual_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 284. |
| 286 | ` ) ` | Delimita la estructura de la instrucción de la línea 284. |
| 288 | ` self.assertFalse( ` | Verifica que la condición sea falsa. |
| 289 | ` animal.publicado ` | Aporta un valor o parte de la instrucción iniciada en la línea 288. |
| 290 | ` ) ` | Delimita la estructura de la instrucción de la línea 288. |
| 292 | ` self.assertTrue( ` | Verifica que la condición sea verdadera. |
| 293 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 294 | ` ganado=animal, ` | Asigna o pasa ` animal ` al nombre ` ganado `. |
| 295 | ` lote_origen=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote_origen `. |
| 296 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 297 | ` ).exists() ` | Comprueba si existe alguna coincidencia. |
| 298 | ` ) ` | Delimita la estructura de la instrucción de la línea 292. |
| 300 | ` # ====================================== ` | Comentario o separador visual del código. |
| 301 | ` # LOTE SIN ANIMALES ` | Comentario que describe ` LOTE SIN ANIMALES `. |
| 302 | ` # ====================================== ` | Comentario o separador visual del código. |
| 304 | ` def test_rechazar_lote_vacio(self): ` | Define la función ` test_rechazar_lote_vacio ` con los parámetros ` self `. |
| 305 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 306 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 307 | ` lote_id=self.otro_lote.pk ` | Asigna o pasa ` self.otro_lote.pk ` al nombre ` lote_id `. |
| 308 | ` ) ` | Delimita la estructura de la instrucción de la línea 306. |
| 310 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 311 | ` Venta.objects.count(), ` | Cuenta los elementos que coinciden. |
| 312 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 310. |
| 313 | ` ) ` | Delimita la estructura de la instrucción de la línea 310. |
| 315 | ` # ====================================== ` | Comentario o separador visual del código. |
| 316 | ` # LOTE INACTIVO ` | Comentario que describe ` LOTE INACTIVO `. |
| 317 | ` # ====================================== ` | Comentario o separador visual del código. |
| 319 | ` def test_rechazar_lote_inactivo(self): ` | Define la función ` test_rechazar_lote_inactivo ` con los parámetros ` self `. |
| 320 | ` self.lote.estado = "INACTIVO" ` | Asigna ` 'INACTIVO' ` a ` self.lote.estado `. |
| 321 | ` self.lote.save( ` | Guarda los cambios de la instancia. |
| 322 | ` update_fields=["estado"] ` | Asigna o pasa ` ["estado"] ` al nombre ` update_fields `. |
| 323 | ` ) ` | Delimita la estructura de la instrucción de la línea 321. |
| 325 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 326 | ` self.registrar() ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 328 | ` # ====================================== ` | Comentario o separador visual del código. |
| 329 | ` # ANIMAL DE OTRO LOTE ` | Comentario que describe ` ANIMAL DE OTRO LOTE `. |
| 330 | ` # ====================================== ` | Comentario o separador visual del código. |
| 332 | ` def test_rechazar_animal_ajeno_lote(self): ` | Define la función ` test_rechazar_animal_ajeno_lote ` con los parámetros ` self `. |
| 333 | ` otro_animal = Ganado.objects.create( ` | Asigna el resultado de ` Ganado.objects.create ` a ` otro_animal `. |
| 334 | ` codigo="VL-004", ` | Asigna o pasa ` "VL-004" ` al nombre ` codigo `. |
| 335 | ` nombre_identificador="Animal externo", ` | Asigna o pasa ` "Animal externo" ` al nombre ` nombre_identificador `. |
| 336 | ` raza=self.raza, ` | Asigna o pasa ` self.raza ` al nombre ` raza `. |
| 337 | ` sexo="MACHO", ` | Asigna o pasa ` "MACHO" ` al nombre ` sexo `. |
| 338 | ` precio=Decimal("6000.00"), ` | Asigna o pasa ` Decimal("6000.00") ` al nombre ` precio `. |
| 339 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 340 | ` lote_actual=self.otro_lote, ` | Asigna o pasa ` self.otro_lote ` al nombre ` lote_actual `. |
| 341 | ` ) ` | Delimita la estructura de la instrucción de la línea 333. |
| 343 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 344 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 345 | ` ganado_ids=[otro_animal.pk] ` | Asigna o pasa ` [otro_animal.pk] ` al nombre ` ganado_ids `. |
| 346 | ` ) ` | Delimita la estructura de la instrucción de la línea 344. |
| 348 | ` # ====================================== ` | Comentario o separador visual del código. |
| 349 | ` # ANIMAL RESERVADO ` | Comentario que describe ` ANIMAL RESERVADO `. |
| 350 | ` # ====================================== ` | Comentario o separador visual del código. |
| 352 | ` def test_rechazar_animal_reservado(self): ` | Define la función ` test_rechazar_animal_reservado ` con los parámetros ` self `. |
| 353 | ` self.animal1.estado = "RESERVADO" ` | Asigna ` 'RESERVADO' ` a ` self.animal1.estado `. |
| 354 | ` self.animal1.save( ` | Guarda los cambios de la instancia. |
| 355 | ` update_fields=["estado"] ` | Asigna o pasa ` ["estado"] ` al nombre ` update_fields `. |
| 356 | ` ) ` | Delimita la estructura de la instrucción de la línea 354. |
| 358 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 359 | ` self.registrar() ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 361 | ` # ====================================== ` | Comentario o separador visual del código. |
| 362 | ` # ANIMAL VENDIDO ` | Comentario que describe ` ANIMAL VENDIDO `. |
| 363 | ` # ====================================== ` | Comentario o separador visual del código. |
| 365 | ` def test_rechazar_animal_vendido(self): ` | Define la función ` test_rechazar_animal_vendido ` con los parámetros ` self `. |
| 366 | ` self.animal1.estado = "VENDIDO" ` | Asigna ` 'VENDIDO' ` a ` self.animal1.estado `. |
| 367 | ` self.animal1.save( ` | Guarda los cambios de la instancia. |
| 368 | ` update_fields=["estado"] ` | Asigna o pasa ` ["estado"] ` al nombre ` update_fields `. |
| 369 | ` ) ` | Delimita la estructura de la instrucción de la línea 367. |
| 371 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 372 | ` self.registrar() ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 374 | ` # ====================================== ` | Comentario o separador visual del código. |
| 375 | ` # ANIMALES DUPLICADOS ` | Comentario que describe ` ANIMALES DUPLICADOS `. |
| 376 | ` # ====================================== ` | Comentario o separador visual del código. |
| 378 | ` def test_rechazar_animal_duplicado(self): ` | Define la función ` test_rechazar_animal_duplicado ` con los parámetros ` self `. |
| 379 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 380 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 381 | ` ganado_ids=[ ` | Asigna o pasa ` [ ` al nombre ` ganado_ids `. |
| 382 | ` self.animal1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 380. |
| 383 | ` self.animal1.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 380. |
| 384 | ` ] ` | Delimita la estructura de la instrucción de la línea 380. |
| 385 | ` ) ` | Delimita la estructura de la instrucción de la línea 380. |
| 387 | ` # ====================================== ` | Comentario o separador visual del código. |
| 388 | ` # PRECIO NEGOCIADO NEGATIVO ` | Comentario que describe ` PRECIO NEGOCIADO NEGATIVO `. |
| 389 | ` # ====================================== ` | Comentario o separador visual del código. |
| 391 | ` def test_rechazar_precio_negativo(self): ` | Define la función ` test_rechazar_precio_negativo ` con los parámetros ` self `. |
| 392 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 393 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 394 | ` precio_total_negociado="-100.00" ` | Asigna o pasa ` "-100.00" ` al nombre ` precio_total_negociado `. |
| 395 | ` ) ` | Delimita la estructura de la instrucción de la línea 393. |
| 397 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 398 | ` Venta.objects.count(), ` | Cuenta los elementos que coinciden. |
| 399 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 397. |
| 400 | ` ) ` | Delimita la estructura de la instrucción de la línea 397. |
| 402 | ` # ====================================== ` | Comentario o separador visual del código. |
| 403 | ` # PERMISOS ADMINISTRATIVOS ` | Comentario que describe ` PERMISOS ADMINISTRATIVOS `. |
| 404 | ` # ====================================== ` | Comentario o separador visual del código. |
| 406 | ` def test_usuario_no_autorizado(self): ` | Define la función ` test_usuario_no_autorizado ` con los parámetros ` self `. |
| 407 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 408 | ` self.registrar( ` | Invoca ` self.registrar ` con los argumentos indicados. |
| 409 | ` usuario=self.usuario_normal ` | Asigna o pasa ` self.usuario_normal ` al nombre ` usuario `. |
| 410 | ` ) ` | Delimita la estructura de la instrucción de la línea 408. |
| 412 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 413 | ` Venta.objects.count(), ` | Cuenta los elementos que coinciden. |
| 414 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 412. |
| 415 | ` ) ` | Delimita la estructura de la instrucción de la línea 412. |
| 417 | ` # ====================================== ` | Comentario o separador visual del código. |
| 418 | ` # CAMBIO DE DISPONIBILIDAD ` | Comentario que describe ` CAMBIO DE DISPONIBILIDAD `. |
| 419 | ` # ====================================== ` | Comentario o separador visual del código. |
| 421 | ` def test_rechazar_confirmacion_si_animal_cambia(self): ` | Define la función ` test_rechazar_confirmacion_si_animal_cambia ` con los parámetros ` self `. |
| 422 | ` venta = self.registrar() ` | Asigna ` self.registrar() ` a ` venta `. |
| 424 | ` self.animal1.estado = "RESERVADO" ` | Asigna ` 'RESERVADO' ` a ` self.animal1.estado `. |
| 425 | ` self.animal1.save( ` | Guarda los cambios de la instancia. |
| 426 | ` update_fields=["estado"] ` | Asigna o pasa ` ["estado"] ` al nombre ` update_fields `. |
| 427 | ` ) ` | Delimita la estructura de la instrucción de la línea 425. |
| 429 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 430 | ` confirmar_venta( ` | Invoca ` confirmar_venta ` con los argumentos indicados. |
| 431 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 432 | ` usuario=self.admin, ` | Asigna o pasa ` self.admin ` al nombre ` usuario `. |
| 433 | ` ) ` | Delimita la estructura de la instrucción de la línea 430. |
| 435 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 437 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 438 | ` venta.estado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 437. |
| 439 | ` "PENDIENTE", ` | Aporta un valor o parte de la instrucción iniciada en la línea 437. |
| 440 | ` ) ` | Delimita la estructura de la instrucción de la línea 437. |
| 442 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 443 | ` DetalleVenta.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 444 | ` venta=venta ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 445 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 446 | ` 3, ` | Aporta un valor o parte de la instrucción iniciada en la línea 442. |
| 447 | ` ) ` | Delimita la estructura de la instrucción de la línea 442. |
| 449 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 450 | ` MovimientoLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 451 | ` tipo_movimiento="SALIDA" ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 452 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 453 | ` 0, ` | Aporta un valor o parte de la instrucción iniciada en la línea 449. |
| 454 | ` ) ` | Delimita la estructura de la instrucción de la línea 449. |
