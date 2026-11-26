from django.contrib.auth import get_user_model
from django.test import TestCase

from ganado.models import Lote


class SexoInicialLoteGraphQLTests(TestCase):
    def setUp(self):
        self.client.force_login(get_user_model().objects.create_user(
            username="admin-sexo-lote", is_staff=True,
        ))

    def graphql(self, consulta, variables=None):
        respuesta = self.client.post(
            "/graphql/", {"query": consulta, "variables": variables or {}},
            content_type="application/json",
        ).json()
        self.assertNotIn("errors", respuesta)
        return respuesta["data"]

    def test_creacion_con_desglose_y_validacion_del_total(self):
        consulta = """
            mutation ($datos: RegistroLoteInput!) {
                crearLote(datos: $datos) { exito mensaje loteId }
            }
        """
        datos = {
            "codigo": "SEXO-01", "nombre": "Lote mixto", "cantidadInicial": 10,
            "machosIniciales": 6, "hembrasIniciales": 3,
        }
        exceso = self.graphql(consulta, {"datos": {**datos, "hembrasIniciales": 5}})["crearLote"]
        self.assertFalse(exceso["exito"])
        self.assertFalse(Lote.objects.filter(codigo=datos["codigo"]).exists())

        creado = self.graphql(consulta, {"datos": datos})["crearLote"]
        self.assertTrue(creado["exito"], creado["mensaje"])
        resultado = self.graphql("""
            query ($lote: Int!, $id: ID!) {
                lotesAdministrativos { cantidadInicial machosIniciales hembrasIniciales }
                detalleLoteAdministrativo(loteId: $lote) {
                    lote { cantidadInicial machosIniciales hembrasIniciales }
                }
                informeControlLoteV2(loteId: $id) {
                    cantidadInicial machosIniciales hembrasIniciales
                }
            }
        """, {"lote": creado["loteId"], "id": str(creado["loteId"])})
        esperado = {"cantidadInicial": 10, "machosIniciales": 6, "hembrasIniciales": 3}
        self.assertEqual(resultado["lotesAdministrativos"], [esperado])
        self.assertEqual(resultado["detalleLoteAdministrativo"]["lote"], esperado)
        self.assertEqual(resultado["informeControlLoteV2"], esperado)

    def test_puede_completar_un_lote_anterior_y_las_ediciones_existentes_conservan_el_sexo(self):
        lote = Lote.objects.create(codigo="SEXO-02", nombre="Lote anterior", cantidad_inicial=5)
        self.assertEqual((lote.machos_iniciales, lote.hembras_iniciales), (0, 0))
        consulta = """
            mutation ($datos: EditarLoteInput!) {
                actualizarLote(datos: $datos) { exito mensaje }
            }
        """
        datos = {"loteId": lote.pk, "nombre": lote.nombre, "descripcion": "", "estado": "ACTIVO"}
        resultado = self.graphql(consulta, {"datos": {
            **datos, "machosIniciales": 2, "hembrasIniciales": 3,
        }})["actualizarLote"]
        self.assertTrue(resultado["exito"], resultado["mensaje"])
        resultado = self.graphql(consulta, {"datos": {**datos, "machosIniciales": -1}})["actualizarLote"]
        self.assertFalse(resultado["exito"])
        resultado = self.graphql(consulta, {"datos": {**datos, "nombre": "Lote actualizado"}})["actualizarLote"]
        self.assertTrue(resultado["exito"], resultado["mensaje"])
        lote.refresh_from_db()
        self.assertEqual((lote.machos_iniciales, lote.hembras_iniciales), (2, 3))
