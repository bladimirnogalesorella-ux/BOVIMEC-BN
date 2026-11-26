
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase

from compradores.models import Comprador
from ganado.models import Ganado, Raza, Lote, MovimientoLote
from comercial.models import Venta, DetalleVenta

from comercial.ventas_lotes_services import (
    registrar_venta_lote_pendiente,
)

from comercial.ventas_services import confirmar_venta


class VentasLotesTests(TestCase):

    def setUp(self):
        Usuario = get_user_model()

        self.admin = Usuario.objects.create_superuser(
            username="admin_ventas_lotes",
            email="lotes_test@example.com",
            password="ClaveTemporal123!",
        )

        self.usuario_normal = Usuario.objects.create_user(
            username="usuario_lotes_test",
            password="ClaveTemporal123!",
        )

        self.comprador = Comprador.objects.create(
            nombres="Carlos",
            apellidos="Mendoza",
            telefono="70000001",
            estado="ACTIVO",
        )

        self.raza = Raza.objects.create(
            nombre="Brahman",
        )

        self.lote = Lote.objects.create(
            codigo="LOT-PRUEBA-001",
            nombre="Lote comercial de prueba",
            estado="ACTIVO",
        )

        self.otro_lote = Lote.objects.create(
            codigo="LOT-PRUEBA-002",
            nombre="Segundo lote",
            estado="ACTIVO",
        )

        self.animal1 = Ganado.objects.create(
            codigo="VL-001",
            nombre_identificador="Toro uno",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("8000.00"),
            estado="DISPONIBLE",
            publicado=True,
            lote_actual=self.lote,
        )

        self.animal2 = Ganado.objects.create(
            codigo="VL-002",
            nombre_identificador="Toro dos",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("7000.00"),
            estado="DISPONIBLE",
            publicado=True,
            lote_actual=self.lote,
        )

        self.animal3 = Ganado.objects.create(
            codigo="VL-003",
            nombre_identificador="Toro tres",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("5000.00"),
            estado="DISPONIBLE",
            publicado=True,
            lote_actual=self.lote,
        )

    def registrar(self, **opciones):
        datos = {
            "lote_id": self.lote.pk,
            "comprador_id": self.comprador.pk,
            "usuario": self.admin,
        }

        datos.update(opciones)

        return registrar_venta_lote_pendiente(**datos)

    # ======================================
    # VENTA COMPLETA
    # ======================================

    def test_registrar_lote_completo(self):
        venta = self.registrar()

        self.assertEqual(venta.estado, "PENDIENTE")
        self.assertEqual(venta.total, Decimal("20000.00"))
        self.assertEqual(venta.detalles.count(), 3)

    # ======================================
    # VENTA PARCIAL
    # ======================================

    def test_vender_animales_seleccionados(self):
        venta = self.registrar(
            ganado_ids=[
                self.animal1.pk,
                self.animal3.pk,
            ]
        )

        self.assertEqual(venta.total, Decimal("13000.00"))
        self.assertEqual(venta.detalles.count(), 2)

        self.assertFalse(
            venta.detalles.filter(
                ganado=self.animal2
            ).exists()
        )

    # ======================================
    # PRECIO TOTAL NEGOCIADO
    # ======================================

    def test_precio_negociado_proporcional(self):
        venta = self.registrar(
            precio_total_negociado="18000.00"
        )

        self.assertEqual(
            venta.total,
            Decimal("18000.00"),
        )

        precios = dict(
            venta.detalles.values_list(
                "ganado_id",
                "precio_venta",
            )
        )

        self.assertEqual(
            precios[self.animal1.pk],
            Decimal("7200.00"),
        )

        self.assertEqual(
            precios[self.animal2.pk],
            Decimal("6300.00"),
        )

        self.assertEqual(
            precios[self.animal3.pk],
            Decimal("4500.00"),
        )

    # ======================================
    # REDONDEO A CENTAVOS
    # ======================================

    def test_distribucion_con_redondeo(self):
        venta = self.registrar(
            precio_total_negociado="0.01"
        )

        precios = list(
            venta.detalles.values_list(
                "precio_venta",
                flat=True,
            )
        )

        self.assertEqual(
            sum(precios, Decimal("0.00")),
            Decimal("0.01"),
        )

        self.assertEqual(
            venta.total,
            Decimal("0.01"),
        )

    # ======================================
    # TODOS LOS PRECIOS EN CERO
    # ======================================

    def test_distribucion_si_precios_son_cero(self):
        Ganado.objects.filter(
            lote_actual=self.lote
        ).update(
            precio=Decimal("0.00")
        )

        venta = self.registrar(
            precio_total_negociado="0.02"
        )

        precios = list(
            venta.detalles.order_by(
                "ganado_id"
            ).values_list(
                "precio_venta",
                flat=True,
            )
        )

        self.assertEqual(
            precios,
            [
                Decimal("0.01"),
                Decimal("0.01"),
                Decimal("0.00"),
            ],
        )

    # ======================================
    # VENTA PENDIENTE
    # ======================================

    def test_venta_pendiente_no_cambia_ganado(self):
        self.registrar()

        for animal in Ganado.objects.filter(
            lote_actual=self.lote
        ):
            self.assertEqual(
                animal.estado,
                "DISPONIBLE",
            )

            self.assertTrue(animal.publicado)

        self.assertEqual(
            MovimientoLote.objects.filter(
                tipo_movimiento="SALIDA"
            ).count(),
            0,
        )

    # ======================================
    # CONFIRMACION COMPLETA
    # ======================================

    def test_confirmacion_retira_animales_lote(self):
        venta = self.registrar()

        confirmar_venta(
            venta_id=venta.pk,
            usuario=self.admin,
        )

        venta.refresh_from_db()

        self.assertEqual(
            venta.estado,
            "CONFIRMADA",
        )

        for animal in [
            self.animal1,
            self.animal2,
            self.animal3,
        ]:
            animal.refresh_from_db()

            self.assertEqual(
                animal.estado,
                "VENDIDO",
            )

            self.assertIsNone(
                animal.lote_actual_id
            )

            self.assertFalse(
                animal.publicado
            )

            self.assertTrue(
                MovimientoLote.objects.filter(
                    ganado=animal,
                    lote_origen=self.lote,
                    tipo_movimiento="SALIDA",
                ).exists()
            )

    # ======================================
    # LOTE SIN ANIMALES
    # ======================================

    def test_rechazar_lote_vacio(self):
        with self.assertRaises(ValidationError):
            self.registrar(
                lote_id=self.otro_lote.pk
            )

        self.assertEqual(
            Venta.objects.count(),
            0,
        )

    # ======================================
    # LOTE INACTIVO
    # ======================================

    def test_rechazar_lote_inactivo(self):
        self.lote.estado = "INACTIVO"
        self.lote.save(
            update_fields=["estado"]
        )

        with self.assertRaises(ValidationError):
            self.registrar()

    # ======================================
    # ANIMAL DE OTRO LOTE
    # ======================================

    def test_rechazar_animal_ajeno_lote(self):
        otro_animal = Ganado.objects.create(
            codigo="VL-004",
            nombre_identificador="Animal externo",
            raza=self.raza,
            sexo="MACHO",
            precio=Decimal("6000.00"),
            estado="DISPONIBLE",
            lote_actual=self.otro_lote,
        )

        with self.assertRaises(ValidationError):
            self.registrar(
                ganado_ids=[otro_animal.pk]
            )

    # ======================================
    # ANIMAL RESERVADO
    # ======================================

    def test_rechazar_animal_reservado(self):
        self.animal1.estado = "RESERVADO"
        self.animal1.save(
            update_fields=["estado"]
        )

        with self.assertRaises(ValidationError):
            self.registrar()

    # ======================================
    # ANIMAL VENDIDO
    # ======================================

    def test_rechazar_animal_vendido(self):
        self.animal1.estado = "VENDIDO"
        self.animal1.save(
            update_fields=["estado"]
        )

        with self.assertRaises(ValidationError):
            self.registrar()

    # ======================================
    # ANIMALES DUPLICADOS
    # ======================================

    def test_rechazar_animal_duplicado(self):
        with self.assertRaises(ValidationError):
            self.registrar(
                ganado_ids=[
                    self.animal1.pk,
                    self.animal1.pk,
                ]
            )

    # ======================================
    # PRECIO NEGOCIADO NEGATIVO
    # ======================================

    def test_rechazar_precio_negativo(self):
        with self.assertRaises(ValidationError):
            self.registrar(
                precio_total_negociado="-100.00"
            )

        self.assertEqual(
            Venta.objects.count(),
            0,
        )

    # ======================================
    # PERMISOS ADMINISTRATIVOS
    # ======================================

    def test_usuario_no_autorizado(self):
        with self.assertRaises(ValidationError):
            self.registrar(
                usuario=self.usuario_normal
            )

        self.assertEqual(
            Venta.objects.count(),
            0,
        )

    # ======================================
    # CAMBIO DE DISPONIBILIDAD
    # ======================================

    def test_rechazar_confirmacion_si_animal_cambia(self):
        venta = self.registrar()

        self.animal1.estado = "RESERVADO"
        self.animal1.save(
            update_fields=["estado"]
        )

        with self.assertRaises(ValidationError):
            confirmar_venta(
                venta_id=venta.pk,
                usuario=self.admin,
            )

        venta.refresh_from_db()

        self.assertEqual(
            venta.estado,
            "PENDIENTE",
        )

        self.assertEqual(
            DetalleVenta.objects.filter(
                venta=venta
            ).count(),
            3,
        )

        self.assertEqual(
            MovimientoLote.objects.filter(
                tipo_movimiento="SALIDA"
            ).count(),
            0,
        )
