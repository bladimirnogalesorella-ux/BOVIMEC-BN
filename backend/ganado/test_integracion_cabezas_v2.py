
from datetime import date
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase

from comercial.models import Venta
from compradores.models import Comprador
from finanzas.models import CompraCabezasLote
from ganado.models import Lote, MovimientoCabezasLote

from ganado.cabezas_lote_graphql_v2 import (
    _saldo,
    confirmar_venta_cabezas,
    cancelar_venta_cabezas,
)


class IntegracionInventarioCabezasV2Tests(TestCase):
    """
    Pruebas de inventario con modelos y BD de pruebas.

    No modifica los datos de los lotes reales.
    """

    @classmethod
    def setUpTestData(cls):
        User = get_user_model()

        cls.usuario = User.objects.create_user(
            username="pruebas_inventario_v2",
            password="ClaveTemporalPruebas123!",
        )

        cls.lote = Lote.objects.create(
            nombre="LOTE PRUEBA CABEZAS V2",
            fecha_inicio=date(2026, 11, 1),
            cantidad_inicial=100,
            estado="ACTIVO",

        )
        cls.comprador = Comprador.objects.create(
    nombres="Comprador",
    apellidos="Prueba Integracion",
    ci_nit="TEST-CABEZAS-001",
    telefono="70000000",
    email="prueba-cabezas@example.com",
    direccion="Direccion de prueba",
    estado="ACTIVO",
)

    def crear_venta_pendiente(self, cantidad, numero):
        venta = Venta.objects.create(
    numero_venta=numero,
    comprador=self.comprador,
    estado="PENDIENTE",
    total=Decimal("10000.00"),
    observacion="Venta de prueba",
)

        MovimientoCabezasLote.objects.create(
            lote=self.lote,
            venta=venta,
            tipo="VENTA",
            cantidad=cantidad,
            fecha=date(2026, 11, 23),
            registrado_por=self.usuario,
        )

        return venta

    def registrar_baja(self, cantidad):
        return MovimientoCabezasLote.objects.create(
            lote=self.lote,
            tipo="BAJA",
            cantidad=cantidad,
            fecha=date(2026, 11, 23),
            causa="Baja de prueba",
            registrado_por=self.usuario,
        )

    def registrar_compra(self, cantidad, tipo="ADICIONAL"):
        return CompraCabezasLote.objects.create(
            lote=self.lote,
            tipo=tipo,
            fecha_compra=date(2026, 11, 23),
            cantidad=cantidad,
            precio_unitario=Decimal("3000.00"),
            observacion="Compra de prueba",
        )

    def test_01_lote_inicial(self):
        self.assertEqual(
            _saldo(self.lote),
            (0, 0, 0, 100),
        )

    def test_02_compra_adicional_aumenta_stock(self):
        self.registrar_compra(20)

        self.assertEqual(
            _saldo(self.lote),
            (0, 0, 0, 120),
        )

    def test_03_compra_inicial_no_se_suma_dos_veces(self):
        self.registrar_compra(100, tipo="INICIAL")

        self.assertEqual(
            _saldo(self.lote),
            (0, 0, 0, 100),
        )

    def test_04_venta_pendiente_no_descuenta(self):
        self.crear_venta_pendiente(
            cantidad=15,
            numero="PRUEBA-V-001",
        )

        self.assertEqual(
            _saldo(self.lote),
            (0, 0, 15, 100),
        )

    def test_05_confirmar_venta_descuenta(self):
        venta = self.crear_venta_pendiente(
            cantidad=15,
            numero="PRUEBA-V-002",
        )

        confirmar_venta_cabezas(venta.pk)

        venta.refresh_from_db()

        self.assertEqual(venta.estado, "CONFIRMADA")
        self.assertEqual(
            _saldo(self.lote),
            (0, 15, 0, 85),
        )

    def test_06_no_confirmar_dos_veces(self):
        venta = self.crear_venta_pendiente(
            cantidad=15,
            numero="PRUEBA-V-003",
        )

        confirmar_venta_cabezas(venta.pk)

        with self.assertRaises(ValidationError):
            confirmar_venta_cabezas(venta.pk)

        self.assertEqual(
            _saldo(self.lote),
            (0, 15, 0, 85),
        )

    def test_07_cancelar_pendiente_no_descuenta(self):
        venta = self.crear_venta_pendiente(
            cantidad=20,
            numero="PRUEBA-V-004",
        )

        cancelar_venta_cabezas(
            venta.pk,
            motivo="Cancelacion de prueba",
        )

        venta.refresh_from_db()

        self.assertEqual(venta.estado, "CANCELADA")
        self.assertEqual(
            _saldo(self.lote),
            (0, 0, 0, 100),
        )

    def test_08_no_confirmar_venta_sin_stock(self):
        venta = self.crear_venta_pendiente(
            cantidad=110,
            numero="PRUEBA-V-005",
        )

        with self.assertRaises(ValidationError):
            confirmar_venta_cabezas(venta.pk)

        venta.refresh_from_db()

        self.assertEqual(venta.estado, "PENDIENTE")
        self.assertEqual(
            _saldo(self.lote),
            (0, 0, 110, 100),
        )

    def test_09_baja_disminuye_stock(self):
        self.registrar_baja(2)

        self.assertEqual(
            _saldo(self.lote),
            (2, 0, 0, 98),
        )

    def test_10_movimientos_combinados(self):
        self.registrar_compra(20)
        self.registrar_baja(2)

        venta = self.crear_venta_pendiente(
            cantidad=15,
            numero="PRUEBA-V-006",
        )

        # Antes de confirmar, la venta no descuenta.
        self.assertEqual(
            _saldo(self.lote),
            (2, 0, 15, 118),
        )

        confirmar_venta_cabezas(venta.pk)

        # 100 iniciales + 20 comprados
        # - 2 bajas - 15 vendidos = 103.
        self.assertEqual(
            _saldo(self.lote),
            (2, 15, 0, 103),
        )

        self.assertEqual(
            MovimientoCabezasLote.objects.filter(
                lote=self.lote,
                tipo="VENTA",
                venta=venta,
            ).count(),
            1,
        )
