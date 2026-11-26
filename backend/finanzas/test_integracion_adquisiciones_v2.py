from ganado.models import Lote
from datetime import date
from decimal import Decimal
from finanzas.services.gastos_services import (
    DistribucionGastoEntrada,
)
from django.core.exceptions import ValidationError
from django.test import TestCase

from finanzas.models import (
    CategoriaGasto,
    CompraCabezasLote,
    DistribucionGasto,
    GastoOperativo,
)

from finanzas.services.adquisiciones_cabezas_services import (
    registrar_gasto_y_compra_cabezas,
)


class IntegracionAdquisicionesV2Tests(TestCase):

    @classmethod
    def setUpTestData(cls):
        cls.categoria = CategoriaGasto.objects.create(
            nombre="Manejo de ganado",
            descripcion="Gastos de ganado",
            activo=True,
        )

        cls.otra_categoria = CategoriaGasto.objects.create(
            nombre="Transporte",
            descripcion="Gastos de transporte",
            activo=True,
        )
    def test_compra_adicional_exitosa_y_conciliada(self):
        """
        Comprueba la creación conjunta de:
        gasto, distribución y compra colectiva.
        """

        lote = Lote.objects.create(
            nombre="LOTE PRUEBA INTEGRACION",
            fecha_inicio=date(2026, 11, 1),
            cantidad_inicial=0,
            estado="ACTIVO",
        )

        distribuciones = [
            DistribucionGastoEntrada(
                lote_id=lote.pk,
                ganado_id=None,
                monto_asignado=Decimal("6000.00"),
            )
        ]

        gasto, compra = registrar_gasto_y_compra_cabezas(
            categoria_id=self.categoria.pk,
            fecha_gasto=date(2026, 11, 23),
            concepto="Compra adicional de prueba",
            monto=Decimal("6000.00"),
            descripcion="Prueba de integración completa",
            distribuciones=distribuciones,
            lote_id=lote.pk,
            tipo="ADICIONAL",
            cantidad=2,
            precio_unitario=Decimal("3000.00"),
        )

        self.assertEqual(GastoOperativo.objects.count(), 1)
        self.assertEqual(DistribucionGasto.objects.count(), 1)
        self.assertEqual(CompraCabezasLote.objects.count(), 1)

        self.assertEqual(compra.gasto_origen_id, gasto.pk)
        self.assertEqual(compra.lote_id, lote.pk)
        self.assertEqual(compra.tipo, "ADICIONAL")
        self.assertEqual(compra.cantidad, 2)
        self.assertEqual(compra.total, Decimal("6000.00"))

        distribucion = DistribucionGasto.objects.get(
            gasto_id=gasto.pk
        )

        self.assertEqual(distribucion.lote_id, lote.pk)
        self.assertEqual(
            distribucion.monto_asignado,
            Decimal("6000.00"),
        )

        self.assertEqual(
            lote.cantidad_inicial + compra.cantidad,
            2,
        )

    def test_compra_con_monto_incorrecto_revierte_todo(self):
        """
        Si el costo de la compra no coincide
        con el gasto, no debe persistir nada.
        """

        lote = Lote.objects.create(
            nombre="LOTE PRUEBA REVERSIÓN",
            fecha_inicio=date(2026, 11, 1),
            cantidad_inicial=0,
            estado="ACTIVO",
        )

        distribuciones = [
            DistribucionGastoEntrada(
                lote_id=lote.pk,
                ganado_id=None,
                monto_asignado=Decimal("5000.00"),
            )
        ]

        with self.assertRaises(ValidationError):
            registrar_gasto_y_compra_cabezas(
                categoria_id=self.categoria.pk,
                fecha_gasto=date(2026, 11, 23),
                concepto="Compra con importe incorrecto",
                monto=Decimal("5000.00"),
                descripcion="Prueba de reversión",
                distribuciones=distribuciones,
                lote_id=lote.pk,
                tipo="ADICIONAL",
                cantidad=2,
                precio_unitario=Decimal("3000.00"),
            )

        self.comprobar_sin_registros()
    def registrar(self, categoria_id, lote_id):
        return registrar_gasto_y_compra_cabezas(
            categoria_id=categoria_id,
            fecha_gasto=date(2026, 11, 23),
            concepto="Compra colectiva de prueba",
            monto=Decimal("3000.00"),
            descripcion="Prueba automatizada",
            distribuciones=[],
            lote_id=lote_id,
            tipo="ADICIONAL",
            cantidad=1,
            precio_unitario=Decimal("3000.00"),
        )

    def comprobar_sin_registros(self):
        self.assertEqual(
            GastoOperativo.objects.count(),
            0,
        )

        self.assertEqual(
            DistribucionGasto.objects.count(),
            0,
        )

        self.assertEqual(
            CompraCabezasLote.objects.count(),
            0,
        )

    def test_lote_inexistente_revierte_gasto(self):
        """
        El gasto se intenta guardar primero.
        Como el lote no existe, toda la
        transaccion debe revertirse.
        """

        with self.assertRaises(ValidationError):
            self.registrar(
                categoria_id=self.categoria.pk,
                lote_id=999999999,
            )

        self.comprobar_sin_registros()

    def test_categoria_incorrecta_no_registra_compra(self):
        """
        Una adquisicion no puede utilizar
        una categoria operativa diferente
        de Manejo de ganado.
        """

        with self.assertRaises(ValidationError):
            self.registrar(
                categoria_id=self.otra_categoria.pk,
                lote_id=999999999,
            )

        self.comprobar_sin_registros()
