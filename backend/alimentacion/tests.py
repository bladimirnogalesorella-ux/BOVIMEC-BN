from datetime import UTC, date, datetime
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import TestCase

from alimentacion.models import Alimento, EntradaAlimento
from ganado.models import Lote


class AlimentacionGraphQLTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.admin = get_user_model().objects.create_user(
            username="admin-alimentacion", is_staff=True,
        )
        cls.lote = Lote.objects.create(codigo="AL-01", nombre="Lote de prueba")
        cls.otro_lote = Lote.objects.create(codigo="AL-02", nombre="Otro lote")

    def setUp(self):
        self.client.force_login(self.admin)
        self.enterContext(patch(
            "django.utils.timezone.now",
            return_value=datetime(2026, 11, 26, 2, tzinfo=UTC),
        ))

    def graphql(self, query, variables=None):
        respuesta = self.client.post(
            "/graphql/", {"query": query, "variables": variables or {}},
            content_type="application/json",
        ).json()
        self.assertNotIn("errors", respuesta)
        return respuesta["data"]

    def estado(self):
        return self.graphql("""
            query ($lote: ID!) {
                inventarioAlimentosV2 { stockKg }
                entradasAlimentoV2 { id cantidadKg }
                consumosLoteV2(loteId: $lote) { id cantidadKg }
            }
        """, {"lote": str(self.lote.pk)})

    def test_nuevo_alimento_admite_kilos_iniciales_y_coma_decimal(self):
        crear = """
            mutation ($kg: String!) {
                crearAlimentoV2(nombre: "Heno", cantidadInicialKg: $kg) { exito mensaje }
            }
        """
        invalido = self.graphql(crear, {"kg": "12,555"})["crearAlimentoV2"]
        self.assertFalse(invalido["exito"])
        self.assertFalse(Alimento.objects.exists())
        self.assertFalse(EntradaAlimento.objects.exists())

        resultado = self.graphql(crear, {"kg": "12,50"})["crearAlimentoV2"]
        self.assertTrue(resultado["exito"], resultado["mensaje"])
        self.assertEqual(EntradaAlimento.objects.get().fecha.isoformat(), "2026-11-25")
        estado = self.estado()
        self.assertEqual(estado["inventarioAlimentosV2"], [{"stockKg": "12.50"}])
        self.assertEqual(estado["entradasAlimentoV2"][0]["cantidadKg"], "12.50")

    def test_eliminacion_individual_recalcula_stock_y_protege_otras_filas(self):
        alimento = Alimento.objects.create(nombre="Heno")
        datos = {"alimento": str(alimento.pk), "lote": str(self.lote.pk)}
        for kilos in ("50,25", "20"):
            resultado = self.graphql("""
                mutation ($alimento: ID!, $kg: String!) {
                    registrarEntradaAlimentoV2(
                        alimentoId: $alimento, cantidadKg: $kg, fecha: "2026-11-25"
                    ) { exito mensaje }
                }
            """, {**datos, "kg": kilos})["registrarEntradaAlimentoV2"]
            self.assertTrue(resultado["exito"], resultado["mensaje"])
        resultado = self.graphql("""
            mutation ($alimento: ID!, $lote: ID!) {
                registrarConsumoAlimentoV2(
                    loteId: $lote, alimentoId: $alimento,
                    cantidadKg: "35,25", fecha: "2026-11-25"
                ) { exito mensaje }
            }
        """, datos)["registrarConsumoAlimentoV2"]
        self.assertTrue(resultado["exito"], resultado["mensaje"])
        estado = self.estado()
        self.assertEqual(estado["inventarioAlimentosV2"], [{"stockKg": "35.00"}])
        entrada_protegida = estado["entradasAlimentoV2"][1]["id"]
        entrada_libre = estado["entradasAlimentoV2"][0]
        consumo = estado["consumosLoteV2"][0]["id"]

        borrar_entrada = """
            mutation ($id: ID!) {
                eliminarEntradaAlimentoV2(entradaId: $id) { exito mensaje }
            }
        """
        borrar_consumo = """
            mutation ($id: ID!, $lote: ID!) {
                eliminarConsumoAlimentoV2(consumoId: $id, loteId: $lote) { exito mensaje }
            }
        """
        resultado = self.graphql(
            borrar_entrada, {"id": entrada_protegida},
        )["eliminarEntradaAlimentoV2"]
        self.assertFalse(resultado["exito"])
        resultado = self.graphql(
            borrar_consumo, {"id": consumo, "lote": str(self.otro_lote.pk)},
        )["eliminarConsumoAlimentoV2"]
        self.assertFalse(resultado["exito"])
        self.assertEqual(self.estado(), estado)

        resultado = self.graphql(
            borrar_consumo, {"id": consumo, "lote": datos["lote"]},
        )["eliminarConsumoAlimentoV2"]
        self.assertTrue(resultado["exito"], resultado["mensaje"])
        self.assertEqual(self.estado()["inventarioAlimentosV2"], [{"stockKg": "70.25"}])
        resultado = self.graphql(
            borrar_entrada, {"id": entrada_protegida},
        )["eliminarEntradaAlimentoV2"]
        self.assertTrue(resultado["exito"], resultado["mensaje"])
        self.assertEqual(self.estado(), {
            "inventarioAlimentosV2": [{"stockKg": "20.00"}],
            "entradasAlimentoV2": [entrada_libre],
            "consumosLoteV2": [],
        })

    def test_elimina_solo_la_ficha_sin_historial(self):
        libre = Alimento.objects.create(nombre="Heno sin movimientos")
        con_historial = Alimento.objects.create(nombre="Heno en bodega")
        EntradaAlimento.objects.create(
            alimento=con_historial, cantidad_kg="5.00",
            fecha=date(2026, 11, 25), registrado_por=self.admin,
        )
        consulta = """
            mutation ($id: ID!) {
                eliminarAlimentoV2(alimentoId: $id) { exito mensaje }
            }
        """
        resultado = self.graphql(consulta, {"id": str(con_historial.pk)})["eliminarAlimentoV2"]
        self.assertFalse(resultado["exito"])
        resultado = self.graphql(consulta, {"id": str(libre.pk)})["eliminarAlimentoV2"]
        self.assertTrue(resultado["exito"], resultado["mensaje"])
        self.assertEqual(list(Alimento.objects.values_list("pk", flat=True)), [con_historial.pk])
        self.assertEqual(self.estado()["inventarioAlimentosV2"], [{"stockKg": "5.00"}])
