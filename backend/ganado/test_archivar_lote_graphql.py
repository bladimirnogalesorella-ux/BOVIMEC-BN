from datetime import date

from django.contrib.auth import get_user_model
from django.test import TestCase

from alimentacion.models import Alimento, ConsumoAlimento
from ganado.models import Lote


class ArchivarLoteGraphQLTests(TestCase):
    def test_elimina_de_la_operacion_y_conserva_el_informe(self):
        admin = get_user_model().objects.create_user(username="admin-archivo", is_staff=True)
        self.client.force_login(admin)
        lote = Lote.objects.create(codigo="ARCH-01", nombre="Lote histórico")
        consumo = ConsumoAlimento.objects.create(
            lote=lote, alimento=Alimento.objects.create(nombre="Heno"),
            fecha=date(2026, 1, 5), cantidad_kg="12.50", registrado_por=admin,
        )

        def graphql(query, variables):
            respuesta = self.client.post(
                "/graphql/", {"query": query, "variables": variables},
                content_type="application/json",
            ).json()
            self.assertNotIn("errors", respuesta)
            return respuesta["data"]

        archivar = """
            mutation ($id: Int!) { archivarLote(loteId: $id) { exito mensaje } }
        """
        respuesta = graphql(archivar, {"id": lote.pk})["archivarLote"]
        self.assertTrue(respuesta["exito"], respuesta["mensaje"])
        lote.refresh_from_db()
        self.assertEqual(lote.estado, "INACTIVO")
        self.assertIsNotNone(lote.archivado_en)
        fecha_archivo = lote.archivado_en
        self.assertTrue(graphql(archivar, {"id": lote.pk})["archivarLote"]["exito"])
        lote.refresh_from_db()
        self.assertEqual(lote.archivado_en, fecha_archivo)

        resultado = graphql("""
            query ($id: ID!) {
                lotesAdministrativos { id estado archivadoEn }
                informeControlLoteV2(
                    loteId: $id, fechaInicio: "2026-01-05", fechaFin: "2026-01-11"
                ) { archivadoEn registros { tipo detalle } }
            }
        """, {"id": str(lote.pk)})
        listado = resultado["lotesAdministrativos"][0]
        informe = resultado["informeControlLoteV2"]
        self.assertEqual(listado["id"], str(lote.pk))
        self.assertEqual(listado["estado"], "INACTIVO")
        self.assertEqual(listado["archivadoEn"], informe["archivadoEn"])
        self.assertEqual(informe["registros"], [{"tipo": "ALIMENTACION", "detalle": "Heno"}])

        edicion = graphql("""
            mutation ($datos: EditarLoteInput!) { actualizarLote(datos: $datos) { exito } }
        """, {"datos": {
            "loteId": lote.pk, "nombre": lote.nombre, "descripcion": "", "estado": "ACTIVO",
        }})
        self.assertFalse(edicion["actualizarLote"]["exito"])
        eliminacion = graphql("""
            mutation ($lote: ID!, $consumo: ID!) {
                eliminarConsumoAlimentoV2(loteId: $lote, consumoId: $consumo) { exito mensaje }
            }
        """, {"lote": str(lote.pk), "consumo": str(consumo.pk)})
        respuesta = eliminacion["eliminarConsumoAlimentoV2"]
        self.assertFalse(respuesta["exito"])
        self.assertIn("no está disponible", respuesta["mensaje"])
        self.assertTrue(ConsumoAlimento.objects.filter(pk=consumo.pk, lote=lote).exists())
