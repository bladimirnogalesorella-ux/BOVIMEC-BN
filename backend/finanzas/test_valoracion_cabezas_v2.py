
from decimal import Decimal
from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase

from finanzas.valoracion_cabezas_graphql_v2 import (
    ConsultasValoracionCabezasV2,
)


class PruebasValoracionCabezasV2(SimpleTestCase):

    def compra(self, tipo, cantidad, precio):
        return SimpleNamespace(
            tipo=tipo,
            cantidad=cantidad,
            precio_unitario=Decimal(precio),
        )

    def movimiento(self, tipo, cantidad):
        venta = (
            SimpleNamespace(estado="CONFIRMADA")
            if tipo == "VENTA"
            else None
        )

        return SimpleNamespace(
            tipo=tipo,
            cantidad=cantidad,
            venta=venta,
            venta_id=1 if venta else None,
        )

    def valorar(
        self,
        iniciales,
        compras,
        movimientos=None,
    ):
        if movimientos is None:
            movimientos = []

        ruta = (
            "finanzas."
            "valoracion_cabezas_graphql_v2"
        )

        with (
            patch(
                f"{ruta}.verificar_administrador"
            ),
            patch(f"{ruta}.Lote") as modelo_lote,
            patch(
                f"{ruta}.CompraCabezasLote"
            ) as modelo_compra,
            patch(
                f"{ruta}.MovimientoCabezasLote"
            ) as modelo_movimiento,
        ):
            modelo_lote.objects.filter.return_value.first.return_value = (
                SimpleNamespace(
                    pk=1,
                    cantidad_inicial=iniciales,
                )
            )

            modelo_compra.objects.filter.return_value.order_by.return_value = (
                compras
            )

            modelo_movimiento.objects.filter.return_value.select_related.return_value.order_by.return_value = (
                movimientos
            )

            return (
                ConsultasValoracionCabezasV2()
                .valoracion_cabezas_lote_v2(
                    info=None,
                    lote_id="1",
                )
            )

    def test_compras_iniciales_y_adicionales(self):
        resultado = self.valorar(
            iniciales=3,
            compras=[
                self.compra("INICIAL", 3, "1000.00"),
                self.compra("ADICIONAL", 2, "1000.00"),
            ],
            movimientos=[
                self.movimiento("VENTA", 1),
                self.movimiento("BAJA", 1),
            ],
        )

        self.assertEqual(
            resultado.cabezas_compradas,
            5,
        )

        self.assertEqual(
            resultado.cabezas_restantes,
            3,
        )

        self.assertEqual(
            Decimal(resultado.compra_total),
            Decimal("5000.00"),
        )

        self.assertEqual(
            Decimal(resultado.costo_vendidos_estimado),
            Decimal("1000.00"),
        )

        self.assertEqual(
            Decimal(resultado.costo_bajas_estimado),
            Decimal("1000.00"),
        )

        self.assertEqual(
            Decimal(resultado.valor_inventario_estimado),
            Decimal("3000.00"),
        )

        self.assertTrue(resultado.conciliado)

    def test_sin_costo_inicial_completo(self):
        resultado = self.valorar(
            iniciales=3,
            compras=[
                self.compra(
                    "ADICIONAL",
                    2,
                    "1500.00",
                ),
            ],
        )

        self.assertEqual(
            resultado.cabezas_restantes,
            5,
        )

        self.assertIsNone(
            resultado.precio_unitario_uniforme
        )

        self.assertIsNone(
            resultado.valor_inventario_estimado
        )

        self.assertFalse(resultado.conciliado)

    def test_precios_diferentes(self):
        resultado = self.valorar(
            iniciales=3,
            compras=[
                self.compra(
                    "INICIAL", 3, "1000.00"
                ),
                self.compra(
                    "ADICIONAL", 2, "1500.00"
                ),
            ],
        )

        self.assertEqual(
            resultado.cabezas_restantes, 5
        )

        self.assertEqual(
            Decimal(resultado.valor_inventario_estimado),
            Decimal("6000.00"),
        )

        self.assertIsNone(
            resultado.precio_unitario_uniforme
        )

        self.assertTrue(resultado.conciliado)

        self.assertIn(
            "promedio ponderado",
            resultado.observacion,
        )

    def test_promedio_con_venta_y_baja(self):
        resultado = self.valorar(
            iniciales=3,
            compras=[
                self.compra(
                    "INICIAL", 3, "1000.00"
                ),
                self.compra(
                    "ADICIONAL", 2, "1500.00"
                ),
            ],
            movimientos=[
                self.movimiento("VENTA", 1),
                self.movimiento("BAJA", 1),
            ],
        )

        # 5 cabezas a costo promedio de Bs 1200.
        # Se vende una y se da de baja otra.
        self.assertEqual(
            resultado.cabezas_restantes, 3
        )

        self.assertEqual(
            Decimal(resultado.costo_vendidos_estimado),
            Decimal("1200.00"),
        )

        self.assertEqual(
            Decimal(resultado.costo_bajas_estimado),
            Decimal("1200.00"),
        )

        self.assertEqual(
            Decimal(resultado.valor_inventario_estimado),
            Decimal("3600.00"),
        )

        self.assertTrue(resultado.conciliado)


    def test_ventas_superan_existencias(self):
        resultado = self.valorar(
            iniciales=2,
            compras=[
                self.compra(
                    "INICIAL",
                    2,
                    "1000.00",
                ),
                self.compra(
                    "ADICIONAL",
                    1,
                    "1000.00",
                ),
            ],
            movimientos=[
                self.movimiento("VENTA", 4),
            ],
        )

        self.assertEqual(
            resultado.cabezas_restantes,
            -1,
        )

        self.assertIsNone(
            resultado.valor_inventario_estimado
        )

        self.assertFalse(resultado.conciliado)
