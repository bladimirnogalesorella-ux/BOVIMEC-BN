
from types import SimpleNamespace
from unittest.mock import patch

from django.core.exceptions import ValidationError
from django.test import SimpleTestCase

from ganado.cabezas_lote_graphql_v2 import _saldo


class PruebasSaldoCabezasV2(SimpleTestCase):
    """
    Verifica el calculo de existencias por lote.

    No utiliza ni modifica la base de datos real.
    Los resultados de las consultas se simulan
    para probar la logica de _saldo.
    """

    def calcular(
        self,
        inicial,
        adicionales=0,
        bajas=0,
        vendidos=0,
        pendientes=0,
    ):
        lote = SimpleNamespace(
            pk=999,
            cantidad_inicial=inicial,
        )

        with (
            patch(
                "ganado.cabezas_lote_graphql_v2."
                "MovimientoCabezasLote.objects.filter"
            ) as movimientos,
            patch(
                "finanzas.models."
                "CompraCabezasLote.objects.filter"
            ) as compras,
        ):
            movimientos.return_value.aggregate.return_value = {
                "bajas": bajas,
                "vendidos": vendidos,
                "pendientes": pendientes,
            }

            compras.return_value.aggregate.return_value = {
                "total": adicionales,
            }

            resultado = _saldo(lote)

            # Verificar que solo se sumen compras ADICIONALES.
            self.assertEqual(
                compras.call_args.kwargs["tipo"],
                "ADICIONAL",
            )

            self.assertEqual(
                compras.call_args.kwargs["lote_id"],
                lote.pk,
            )

            return resultado

    def test_lote_inicial(self):
        resultado = self.calcular(inicial=100)

        self.assertEqual(resultado, (0, 0, 0, 100))

    def test_compra_adicional_aumenta_existencias(self):
        resultado = self.calcular(
            inicial=100,
            adicionales=20,
        )

        self.assertEqual(resultado, (0, 0, 0, 120))

    def test_venta_confirmada_disminuye_existencias(self):
        resultado = self.calcular(
            inicial=100,
            adicionales=20,
            vendidos=15,
        )

        self.assertEqual(resultado, (0, 15, 0, 105))

    def test_baja_disminuye_existencias(self):
        resultado = self.calcular(
            inicial=100,
            adicionales=20,
            vendidos=15,
            bajas=2,
        )

        self.assertEqual(resultado, (2, 15, 0, 103))

    def test_venta_pendiente_no_descuenta(self):
        resultado = self.calcular(
            inicial=100,
            adicionales=20,
            vendidos=15,
            bajas=2,
            pendientes=10,
        )

        self.assertEqual(resultado, (2, 15, 10, 103))

    def test_inventario_sin_movimientos(self):
        resultado = self.calcular(inicial=0)

        self.assertEqual(resultado, (0, 0, 0, 0))

    def test_inventario_negativo_es_rechazado(self):
        with self.assertRaises(ValidationError):
            self.calcular(
                inicial=10,
                vendidos=15,
            )

    def test_caso_wadalajara(self):
        resultado = self.calcular(
            inicial=100,
            adicionales=1,
            bajas=1,
            vendidos=51,
        )

        self.assertEqual(resultado, (1, 51, 0, 49))

    def test_caso_el_nono(self):
        resultado = self.calcular(
            inicial=20000,
            adicionales=22000,
            vendidos=2000,
        )

        self.assertEqual(
            resultado,
            (0, 2000, 0, 40000),
        )
