# backend/ganado/test_integracion_cabezas_v2.py

Pruebas que comprueban los comportamientos y resultados indicados en sus casos.

[Abrir el archivo del proyecto](../../../backend/ganado/test_integracion_cabezas_v2.py)

187 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 3 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 5 | ` from django.contrib.auth import get_user_model ` | Importa ` get_user_model ` desde ` django.contrib.auth `. |
| 6 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 7 | ` from django.test import TestCase ` | Importa ` TestCase ` desde ` django.test `. |
| 9 | ` from comercial.models import Venta ` | Importa ` Venta ` desde ` comercial.models `. |
| 10 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 11 | ` from finanzas.models import CompraCabezasLote ` | Importa ` CompraCabezasLote ` desde ` finanzas.models `. |
| 12 | ` from ganado.models import Lote, MovimientoCabezasLote ` | Importa ` Lote, MovimientoCabezasLote ` desde ` ganado.models `. |
| 14 | ` from ganado.cabezas_lote_graphql_v2 import ( ` | Importa ` _saldo, confirmar_venta_cabezas, cancelar_venta_cabezas ` desde ` ganado.cabezas_lote_graphql_v2 `. |
| 15 | ` _saldo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` confirmar_venta_cabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` cancelar_venta_cabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 21 | ` class IntegracionInventarioCabezasV2Tests(TestCase): ` | Define la clase ` IntegracionInventarioCabezasV2Tests ` que hereda de ` TestCase `. |
| 22 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 23 | ` Pruebas de inventario con modelos y BD de pruebas. ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 25 | ` No modifica los datos de los lotes reales. ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 26 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 22. |
| 28 | ` @classmethod ` | Aplica ` classmethod ` como decorador a ` setUpTestData `. |
| 29 | ` def setUpTestData(cls): ` | Define la función ` setUpTestData ` con los parámetros ` cls `. |
| 30 | ` User = get_user_model() ` | Asigna ` get_user_model() ` a ` User `. |
| 32 | ` cls.usuario = User.objects.create_user( ` | Asigna el resultado de ` User.objects.create_user ` a ` cls.usuario `. |
| 33 | ` username="pruebas_inventario_v2", ` | Asigna o pasa ` "pruebas_inventario_v2" ` al nombre ` username `. |
| 34 | ` password = [valor omitido], ` | Asigna o pasa ` "ClaveTemporalPruebas123!" ` al nombre ` password `. |
| 35 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 37 | ` cls.lote = Lote.objects.create( ` | Asigna el resultado de ` Lote.objects.create ` a ` cls.lote `. |
| 38 | ` nombre="LOTE PRUEBA CABEZAS V2", ` | Asigna o pasa ` "LOTE PRUEBA CABEZAS V2" ` al nombre ` nombre `. |
| 39 | ` fecha_inicio=date(2026, 11, 1), ` | Asigna o pasa ` date(2026, 11, 1) ` al nombre ` fecha_inicio `. |
| 40 | ` cantidad_inicial=100, ` | Asigna o pasa ` 100 ` al nombre ` cantidad_inicial `. |
| 41 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 37. |
| 44 | ` cls.comprador = Comprador.objects.create( ` | Asigna el resultado de ` Comprador.objects.create ` a ` cls.comprador `. |
| 45 | ` nombres="Comprador", ` | Asigna o pasa ` "Comprador" ` al nombre ` nombres `. |
| 46 | ` apellidos="Prueba Integracion", ` | Asigna o pasa ` "Prueba Integracion" ` al nombre ` apellidos `. |
| 47 | ` ci_nit="TEST-CABEZAS-001", ` | Asigna o pasa ` "TEST-CABEZAS-001" ` al nombre ` ci_nit `. |
| 48 | ` telefono="70000000", ` | Asigna o pasa ` "70000000" ` al nombre ` telefono `. |
| 49 | ` email="prueba-cabezas@example.com", ` | Asigna o pasa ` "prueba-cabezas@example.com" ` al nombre ` email `. |
| 50 | ` direccion="Direccion de prueba", ` | Asigna o pasa ` "Direccion de prueba" ` al nombre ` direccion `. |
| 51 | ` estado="ACTIVO", ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 52 | ` ) ` | Delimita la estructura de la instrucción de la línea 44. |
| 54 | ` def crear_venta_pendiente(self, cantidad, numero): ` | Define la función ` crear_venta_pendiente ` con los parámetros ` self, cantidad, numero `. |
| 55 | ` venta = Venta.objects.create( ` | Asigna el resultado de ` Venta.objects.create ` a ` venta `. |
| 56 | ` numero_venta=numero, ` | Asigna o pasa ` numero ` al nombre ` numero_venta `. |
| 57 | ` comprador=self.comprador, ` | Asigna o pasa ` self.comprador ` al nombre ` comprador `. |
| 58 | ` estado="PENDIENTE", ` | Asigna o pasa ` "PENDIENTE" ` al nombre ` estado `. |
| 59 | ` total=Decimal("10000.00"), ` | Asigna o pasa ` Decimal("10000.00") ` al nombre ` total `. |
| 60 | ` observacion="Venta de prueba", ` | Asigna o pasa ` "Venta de prueba" ` al nombre ` observacion `. |
| 61 | ` ) ` | Delimita la estructura de la instrucción de la línea 55. |
| 63 | ` MovimientoCabezasLote.objects.create( ` | Crea una instancia con los valores indicados. |
| 64 | ` lote=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote `. |
| 65 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 66 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 67 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 68 | ` fecha=date(2026, 11, 23), ` | Asigna o pasa ` date(2026, 11, 23) ` al nombre ` fecha `. |
| 69 | ` registrado_por=self.usuario, ` | Asigna o pasa ` self.usuario ` al nombre ` registrado_por `. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 63. |
| 72 | ` return venta ` | Devuelve ` venta ` al llamador. |
| 74 | ` def registrar_baja(self, cantidad): ` | Define la función ` registrar_baja ` con los parámetros ` self, cantidad `. |
| 75 | ` return MovimientoCabezasLote.objects.create( ` | Devuelve el resultado de ` MovimientoCabezasLote.objects.create ` al llamador. |
| 76 | ` lote=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote `. |
| 77 | ` tipo="BAJA", ` | Asigna o pasa ` "BAJA" ` al nombre ` tipo `. |
| 78 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 79 | ` fecha=date(2026, 11, 23), ` | Asigna o pasa ` date(2026, 11, 23) ` al nombre ` fecha `. |
| 80 | ` causa="Baja de prueba", ` | Asigna o pasa ` "Baja de prueba" ` al nombre ` causa `. |
| 81 | ` registrado_por=self.usuario, ` | Asigna o pasa ` self.usuario ` al nombre ` registrado_por `. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 75. |
| 84 | ` def registrar_compra(self, cantidad, tipo="ADICIONAL"): ` | Define la función ` registrar_compra ` con los parámetros ` self, cantidad, tipo `. |
| 85 | ` return CompraCabezasLote.objects.create( ` | Devuelve el resultado de ` CompraCabezasLote.objects.create ` al llamador. |
| 86 | ` lote=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote `. |
| 87 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 88 | ` fecha_compra=date(2026, 11, 23), ` | Asigna o pasa ` date(2026, 11, 23) ` al nombre ` fecha_compra `. |
| 89 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 90 | ` precio_unitario=Decimal("3000.00"), ` | Asigna o pasa ` Decimal("3000.00") ` al nombre ` precio_unitario `. |
| 91 | ` observacion="Compra de prueba", ` | Asigna o pasa ` "Compra de prueba" ` al nombre ` observacion `. |
| 92 | ` ) ` | Delimita la estructura de la instrucción de la línea 85. |
| 94 | ` def test_01_lote_inicial(self): ` | Define la función ` test_01_lote_inicial ` con los parámetros ` self `. |
| 95 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 96 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 97 | ` (0, 0, 0, 100), ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 100 | ` def test_02_compra_adicional_aumenta_stock(self): ` | Define la función ` test_02_compra_adicional_aumenta_stock ` con los parámetros ` self `. |
| 101 | ` self.registrar_compra(20) ` | Invoca ` self.registrar_compra ` con los argumentos indicados. |
| 103 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 104 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 105 | ` (0, 0, 0, 120), ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 108 | ` def test_03_compra_inicial_no_se_suma_dos_veces(self): ` | Define la función ` test_03_compra_inicial_no_se_suma_dos_veces ` con los parámetros ` self `. |
| 109 | ` self.registrar_compra(100, tipo="INICIAL") ` | Invoca ` self.registrar_compra ` con los argumentos indicados. |
| 111 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 112 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 113 | ` (0, 0, 0, 100), ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 116 | ` def test_04_venta_pendiente_no_descuenta(self): ` | Define la función ` test_04_venta_pendiente_no_descuenta ` con los parámetros ` self `. |
| 117 | ` self.crear_venta_pendiente( ` | Invoca ` self.crear_venta_pendiente ` con los argumentos indicados. |
| 118 | ` cantidad=15, ` | Asigna o pasa ` 15 ` al nombre ` cantidad `. |
| 119 | ` numero="PRUEBA-V-001", ` | Asigna o pasa ` "PRUEBA-V-001" ` al nombre ` numero `. |
| 120 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 122 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 123 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 124 | ` (0, 0, 15, 100), ` | Aporta un valor o parte de la instrucción iniciada en la línea 122. |
| 125 | ` ) ` | Delimita la estructura de la instrucción de la línea 122. |
| 127 | ` def test_05_confirmar_venta_descuenta(self): ` | Define la función ` test_05_confirmar_venta_descuenta ` con los parámetros ` self `. |
| 128 | ` venta = self.crear_venta_pendiente( ` | Asigna el resultado de ` self.crear_venta_pendiente ` a ` venta `. |
| 129 | ` cantidad=15, ` | Asigna o pasa ` 15 ` al nombre ` cantidad `. |
| 130 | ` numero="PRUEBA-V-002", ` | Asigna o pasa ` "PRUEBA-V-002" ` al nombre ` numero `. |
| 131 | ` ) ` | Delimita la estructura de la instrucción de la línea 128. |
| 133 | ` confirmar_venta_cabezas(venta.pk) ` | Invoca ` confirmar_venta_cabezas ` con los argumentos indicados. |
| 135 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 137 | ` self.assertEqual(venta.estado, "CONFIRMADA") ` | Verifica que ambos valores sean iguales. |
| 138 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 139 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 140 | ` (0, 15, 0, 85), ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 141 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 143 | ` def test_06_no_confirmar_dos_veces(self): ` | Define la función ` test_06_no_confirmar_dos_veces ` con los parámetros ` self `. |
| 144 | ` venta = self.crear_venta_pendiente( ` | Asigna el resultado de ` self.crear_venta_pendiente ` a ` venta `. |
| 145 | ` cantidad=15, ` | Asigna o pasa ` 15 ` al nombre ` cantidad `. |
| 146 | ` numero="PRUEBA-V-003", ` | Asigna o pasa ` "PRUEBA-V-003" ` al nombre ` numero `. |
| 147 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 149 | ` confirmar_venta_cabezas(venta.pk) ` | Invoca ` confirmar_venta_cabezas ` con los argumentos indicados. |
| 151 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 152 | ` confirmar_venta_cabezas(venta.pk) ` | Invoca ` confirmar_venta_cabezas ` con los argumentos indicados. |
| 154 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 155 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 156 | ` (0, 15, 0, 85), ` | Aporta un valor o parte de la instrucción iniciada en la línea 154. |
| 157 | ` ) ` | Delimita la estructura de la instrucción de la línea 154. |
| 159 | ` def test_07_cancelar_pendiente_no_descuenta(self): ` | Define la función ` test_07_cancelar_pendiente_no_descuenta ` con los parámetros ` self `. |
| 160 | ` venta = self.crear_venta_pendiente( ` | Asigna el resultado de ` self.crear_venta_pendiente ` a ` venta `. |
| 161 | ` cantidad=20, ` | Asigna o pasa ` 20 ` al nombre ` cantidad `. |
| 162 | ` numero="PRUEBA-V-004", ` | Asigna o pasa ` "PRUEBA-V-004" ` al nombre ` numero `. |
| 163 | ` ) ` | Delimita la estructura de la instrucción de la línea 160. |
| 165 | ` cancelar_venta_cabezas( ` | Invoca ` cancelar_venta_cabezas ` con los argumentos indicados. |
| 166 | ` venta.pk, ` | Aporta un valor o parte de la instrucción iniciada en la línea 165. |
| 167 | ` motivo="Cancelacion de prueba", ` | Asigna o pasa ` "Cancelacion de prueba" ` al nombre ` motivo `. |
| 168 | ` ) ` | Delimita la estructura de la instrucción de la línea 165. |
| 170 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 172 | ` self.assertEqual(venta.estado, "CANCELADA") ` | Verifica que ambos valores sean iguales. |
| 173 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 174 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 175 | ` (0, 0, 0, 100), ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 173. |
| 178 | ` def test_08_no_confirmar_venta_sin_stock(self): ` | Define la función ` test_08_no_confirmar_venta_sin_stock ` con los parámetros ` self `. |
| 179 | ` venta = self.crear_venta_pendiente( ` | Asigna el resultado de ` self.crear_venta_pendiente ` a ` venta `. |
| 180 | ` cantidad=110, ` | Asigna o pasa ` 110 ` al nombre ` cantidad `. |
| 181 | ` numero="PRUEBA-V-005", ` | Asigna o pasa ` "PRUEBA-V-005" ` al nombre ` numero `. |
| 182 | ` ) ` | Delimita la estructura de la instrucción de la línea 179. |
| 184 | ` with self.assertRaises(ValidationError): ` | Ejecuta el bloque bajo el contexto de ` self.assertRaises(ValidationError) `. |
| 185 | ` confirmar_venta_cabezas(venta.pk) ` | Invoca ` confirmar_venta_cabezas ` con los argumentos indicados. |
| 187 | ` venta.refresh_from_db() ` | Vuelve a cargar los datos guardados en la base. |
| 189 | ` self.assertEqual(venta.estado, "PENDIENTE") ` | Verifica que ambos valores sean iguales. |
| 190 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 191 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 192 | ` (0, 0, 110, 100), ` | Aporta un valor o parte de la instrucción iniciada en la línea 190. |
| 193 | ` ) ` | Delimita la estructura de la instrucción de la línea 190. |
| 195 | ` def test_09_baja_disminuye_stock(self): ` | Define la función ` test_09_baja_disminuye_stock ` con los parámetros ` self `. |
| 196 | ` self.registrar_baja(2) ` | Invoca ` self.registrar_baja ` con los argumentos indicados. |
| 198 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 199 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 200 | ` (2, 0, 0, 98), ` | Aporta un valor o parte de la instrucción iniciada en la línea 198. |
| 201 | ` ) ` | Delimita la estructura de la instrucción de la línea 198. |
| 203 | ` def test_10_movimientos_combinados(self): ` | Define la función ` test_10_movimientos_combinados ` con los parámetros ` self `. |
| 204 | ` self.registrar_compra(20) ` | Invoca ` self.registrar_compra ` con los argumentos indicados. |
| 205 | ` self.registrar_baja(2) ` | Invoca ` self.registrar_baja ` con los argumentos indicados. |
| 207 | ` venta = self.crear_venta_pendiente( ` | Asigna el resultado de ` self.crear_venta_pendiente ` a ` venta `. |
| 208 | ` cantidad=15, ` | Asigna o pasa ` 15 ` al nombre ` cantidad `. |
| 209 | ` numero="PRUEBA-V-006", ` | Asigna o pasa ` "PRUEBA-V-006" ` al nombre ` numero `. |
| 210 | ` ) ` | Delimita la estructura de la instrucción de la línea 207. |
| 212 | ` # Antes de confirmar, la venta no descuenta. ` | Comentario que describe ` Antes de confirmar, la venta no descuenta. `. |
| 213 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 214 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 215 | ` (2, 0, 15, 118), ` | Aporta un valor o parte de la instrucción iniciada en la línea 213. |
| 216 | ` ) ` | Delimita la estructura de la instrucción de la línea 213. |
| 218 | ` confirmar_venta_cabezas(venta.pk) ` | Invoca ` confirmar_venta_cabezas ` con los argumentos indicados. |
| 220 | ` # 100 iniciales + 20 comprados ` | Comentario que describe ` 100 iniciales + 20 comprados `. |
| 221 | ` # - 2 bajas - 15 vendidos = 103. ` | Comentario que describe ` 2 bajas - 15 vendidos = 103. `. |
| 222 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 223 | ` _saldo(self.lote), ` | Invoca ` _saldo ` con los argumentos indicados. |
| 224 | ` (2, 15, 0, 103), ` | Aporta un valor o parte de la instrucción iniciada en la línea 222. |
| 225 | ` ) ` | Delimita la estructura de la instrucción de la línea 222. |
| 227 | ` self.assertEqual( ` | Verifica que ambos valores sean iguales. |
| 228 | ` MovimientoCabezasLote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 229 | ` lote=self.lote, ` | Asigna o pasa ` self.lote ` al nombre ` lote `. |
| 230 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 231 | ` venta=venta, ` | Asigna o pasa ` venta ` al nombre ` venta `. |
| 232 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 233 | ` 1, ` | Aporta un valor o parte de la instrucción iniciada en la línea 227. |
| 234 | ` ) ` | Delimita la estructura de la instrucción de la línea 227. |
