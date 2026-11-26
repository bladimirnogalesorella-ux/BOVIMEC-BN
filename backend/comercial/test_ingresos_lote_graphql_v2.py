from datetime import UTC, date, datetime
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import TestCase

from comercial.models import DetalleVenta, Venta
from compradores.models import Comprador
from ganado.models import Ganado, Lote, MovimientoCabezasLote, MovimientoLote, Raza


class IngresosLoteGraphQLTests(TestCase):
    def test_cobros_colectivos_e_ingresos_adicionales_se_reflejan_en_su_lote(self):
        admin = get_user_model().objects.create_user(username="ingresos-admin", is_staff=True)
        self.client.force_login(admin)
        lote = Lote.objects.create(codigo="ING-01", nombre="Lote de ingresos")
        otro = Lote.objects.create(codigo="ING-02", nombre="Otro lote")
        comprador = Comprador.objects.create(
            nombres="Comprador", apellidos="Prueba", telefono="70000001",
        )

        def ejecutar(consulta, variables):
            respuesta = self.client.post(
                "/graphql/", {"query": consulta, "variables": variables},
                content_type="application/json",
            ).json()
            self.assertNotIn("errors", respuesta)
            return respuesta["data"]

        consulta = """
            query ($lote: ID!, $inicio: Date!, $fin: Date!) {
                resumenIngresosLoteV2(loteId: $lote, fechaInicio: $inicio, fechaFin: $fin) {
                    vendidoPeriodo cobradoPeriodo pendienteActual
                    ventasColectivas { ventaId fechaVenta pendiente }
                    cobros { monto fecha }
                    cobrosColectivos { monto fecha }
                }
                ingresosAdicionalesLoteV2(loteId: $lote, fechaInicio: $inicio, fechaFin: $fin) {
                    concepto total
                }
            }
        """
        registrar = """
            mutation ($lote: ID!, $venta: ID!) {
                registrarCobroVentaCabezasV2(
                    loteId: $lote, ventaId: $venta, monto: "120000.00",
                    medio: "EFECTIVO", fecha: "2026-11-25"
                ) { exito mensaje }
            }
        """
        variables = {"lote": str(lote.pk), "inicio": "2026-11-01", "fin": "2026-11-25"}

        with patch("django.utils.timezone.now", return_value=datetime(
            2026, 11, 26, 3, tzinfo=UTC,
        )):
            venta = Venta.objects.create(
                numero_venta="ING-V01", comprador=comprador,
                estado="CONFIRMADA", total="360000.00",
            )
            MovimientoCabezasLote.objects.create(
                lote=lote, venta=venta, tipo="VENTA", cantidad=6,
                fecha=date(2026, 11, 26), registrado_por=admin,
            )
            antes = ejecutar(consulta, variables)["resumenIngresosLoteV2"]
            self.assertEqual(antes["vendidoPeriodo"], "360000.00")
            self.assertEqual(antes["cobradoPeriodo"], "0.00")
            self.assertEqual(antes["ventasColectivas"], [{
                "ventaId": str(venta.pk), "fechaVenta": "2026-11-25", "pendiente": "360000.00",
            }])

            datos = {"lote": str(otro.pk), "venta": str(venta.pk)}
            self.assertFalse(ejecutar(registrar, datos)["registrarCobroVentaCabezasV2"]["exito"])
            datos["lote"] = str(lote.pk)
            resultado = ejecutar(registrar, datos)["registrarCobroVentaCabezasV2"]
            self.assertTrue(resultado["exito"], resultado["mensaje"])

            extra = ejecutar("""
                mutation ($lote: ID!) {
                    registrarIngresoAdicionalLoteV2(datos: {
                        loteId: $lote, categoria: "SUBPRODUCTOS", concepto: "Subproducto",
                        cantidad: "2.500", unidad: "KG", precioUnitario: "11.25",
                        fecha: "2026-11-25"
                    }) { exito mensaje }
                }
            """, {"lote": str(lote.pk)})["registrarIngresoAdicionalLoteV2"]
            self.assertTrue(extra["exito"], extra["mensaje"])

            despues = ejecutar(consulta, variables)
            resumen = despues["resumenIngresosLoteV2"]
            self.assertEqual(resumen["cobradoPeriodo"], "120000.00")
            self.assertEqual(resumen["pendienteActual"], "240000.00")
            self.assertEqual(resumen["cobrosColectivos"], [
                {"monto": "120000.00", "fecha": "2026-11-25"},
            ])
            self.assertEqual(despues["ingresosAdicionalesLoteV2"], [
                {"concepto": "Subproducto", "total": "28.13"},
            ])
            general = ejecutar("""
                query {
                    balanceGeneralInicioV2 {
                        ventasConfirmadas cobros ingresosAdicionales resultadoParcial
                    }
                }
            """, {})["balanceGeneralInicioV2"]
            self.assertEqual(general, {
                "ventasConfirmadas": "360000.00", "cobros": "120000.00",
                "ingresosAdicionales": "28.13", "resultadoParcial": "360028.13",
            })
            sin_cobro = ejecutar(consulta, {**variables, "fin": "2026-11-24"})
            self.assertEqual(sin_cobro["resumenIngresosLoteV2"]["cobradoPeriodo"], "0.00")
            self.assertEqual(sin_cobro["ingresosAdicionalesLoteV2"], [])

            individual = Venta.objects.create(
                numero_venta="ING-V02", comprador=comprador,
                estado="CONFIRMADA", total="1000.00",
            )
            animal = Ganado.objects.create(
                codigo="ING-A01", nombre_identificador="Bovino de prueba",
                raza=Raza.objects.create(nombre="Brahman"), sexo="MACHO",
                estado="VENDIDO", precio="1000.00",
            )
            detalle = DetalleVenta.objects.create(
                venta=individual, ganado=animal, precio_venta="1000.00",
            )
            MovimientoLote.objects.create(
                ganado=animal, lote_origen=lote, tipo_movimiento="SALIDA",
                motivo="Salida por venta ING-V02", usuario=admin,
            )
            abono = ejecutar("""
                mutation ($lote: ID!, $detalle: ID!) {
                    registrarCobroDetalleV2(
                        loteId: $lote, detalleId: $detalle, fecha: "2026-11-25",
                        monto: "200.00", medio: "QR"
                    ) { exito mensaje }
                }
            """, {"lote": str(lote.pk), "detalle": str(detalle.pk)})["registrarCobroDetalleV2"]
            self.assertTrue(abono["exito"], abono["mensaje"])
            otro_ingreso = ejecutar("""
                mutation ($lote: ID!) {
                    registrarIngresoAdicionalLoteV2(datos: {
                        loteId: $lote, categoria: "OTROS", concepto: "Otro ingreso",
                        cantidad: "1", unidad: "UNIDAD", precioUnitario: "25.00",
                        fecha: "2026-11-25"
                    }) { exito mensaje }
                }
            """, {"lote": str(lote.pk)})["registrarIngresoAdicionalLoteV2"]
            self.assertTrue(otro_ingreso["exito"], otro_ingreso["mensaje"])

            combinado = ejecutar(consulta, variables)
            resumen = combinado["resumenIngresosLoteV2"]
            self.assertEqual(resumen["cobradoPeriodo"], "120200.00")
            self.assertEqual(resumen["vendidoPeriodo"], "361000.00")
            self.assertEqual(resumen["pendienteActual"], "240800.00")
            self.assertEqual(resumen["cobros"], [{"monto": "200.00", "fecha": "2026-11-25"}])
            self.assertEqual(len(combinado["ingresosAdicionalesLoteV2"]), 2)
