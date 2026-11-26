
from decimal import Decimal

from django.core.validators import MinValueValidator
from django.db import models


# ==========================================
# PROVEEDORES DE GANADO
# ==========================================

class ProveedorGanado(models.Model):

    nombre = models.CharField(
        max_length=160
    )

    numero_documento = models.CharField(
        max_length=40,
        unique=True,
        blank=True,
        null=True
    )

    telefono = models.CharField(
        max_length=30,
        blank=True
    )

    direccion = models.CharField(
        max_length=250,
        blank=True
    )

    activo = models.BooleanField(
        default=True
    )

    class Meta:
        db_table = "proveedores_ganado"
        ordering = ["nombre"]
        verbose_name = "Proveedor de ganado"
        verbose_name_plural = "Proveedores de ganado"

    def __str__(self):
        return self.nombre


# ==========================================
# COMPRAS DE GANADO
# ==========================================

class CompraGanado(models.Model):

    proveedor = models.ForeignKey(
        ProveedorGanado,
        on_delete=models.PROTECT,
        related_name="compras"
    )

    fecha_compra = models.DateField()

    observaciones = models.TextField(
        blank=True
    )

    fecha_registro = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        db_table = "compras_ganado"
        ordering = ["-fecha_compra", "-id"]
        verbose_name = "Compra de ganado"
        verbose_name_plural = "Compras de ganado"

    def __str__(self):
        return f"Compra #{self.pk}"


# ==========================================
# DETALLES DE COMPRA
# ==========================================

class DetalleCompraGanado(models.Model):

    compra = models.ForeignKey(
        CompraGanado,
        on_delete=models.PROTECT,
        related_name="detalles"
    )

    # Un animal tiene una sola adquisición
    # registrada en esta primera versión.
    ganado = models.OneToOneField(
        "ganado.Ganado",
        on_delete=models.PROTECT,
        related_name="detalle_adquisicion"
    )

    precio_compra = models.DecimalField(
        max_digits=14,
        decimal_places=2,
        validators=[
            MinValueValidator(Decimal("0.00"))
        ]
    )

    class Meta:
        db_table = "detalles_compra_ganado"

        verbose_name = "Detalle de compra"
        verbose_name_plural = "Detalles de compra"

        constraints = [
            models.CheckConstraint(
                condition=models.Q(
                    precio_compra__gte=0
                ),
                name="precio_compra_ganado_no_negativo"
            )
        ]

    def __str__(self):
        return (
            f"Animal #{self.ganado_id} - "
            f"Bs {self.precio_compra}"
        )
# Modelos de gastos operativos
from .modelos_gastos import (
    CategoriaGasto,
    GastoOperativo,
    DistribucionGasto,
)

# ==================================================
# BOVIMEC-V2 | INGRESOS ADICIONALES POR LOTE
# No incluye ventas de ganado ni sus cobros.
# ==================================================

from decimal import Decimal, ROUND_HALF_UP
from django.core.exceptions import ValidationError
from django.db import models


class IngresoAdicionalLote(models.Model):

    class Categoria(models.TextChoices):
        SUBPRODUCTOS = "SUBPRODUCTOS", "Subproductos"
        OTROS = "OTROS", "Otros ingresos"

    class Unidad(models.TextChoices):
        KG = "KG", "Kilogramos"
        LB = "LB", "Libras"
        UNIDAD = "UNIDAD", "Unidad"

    lote = models.ForeignKey(
        "ganado.Lote",
        on_delete=models.PROTECT,
        related_name="ingresos_adicionales",
    )

    categoria = models.CharField(
        max_length=16,
        choices=Categoria.choices,
    )

    concepto = models.CharField(max_length=160)

    cantidad = models.DecimalField(
        max_digits=12,
        decimal_places=3,
    )

    unidad = models.CharField(
        max_length=10,
        choices=Unidad.choices,
    )

    precio_unitario = models.DecimalField(
        max_digits=14,
        decimal_places=2,
    )

    fecha = models.DateField()

    observacion = models.TextField(
        blank=True,
        default="",
    )

    fecha_registro = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        db_table = "ingresos_adicionales_lote"

        ordering = ["-fecha", "-id"]

        indexes = [
            models.Index(
                fields=["lote", "fecha"],
                name="idx_ing_extra_lote_fecha",
            ),
        ]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(cantidad__gt=0),
                name="ing_extra_cantidad_positiva",
            ),
            models.CheckConstraint(
                condition=models.Q(precio_unitario__gt=0),
                name="ing_extra_precio_positivo",
            ),
        ]

    @property
    def total(self):
        return (
            self.cantidad * self.precio_unitario
        ).quantize(
            Decimal("0.01"),
            rounding=ROUND_HALF_UP,
        )

    def clean(self):
        super().clean()

        if (
            self.categoria == self.Categoria.SUBPRODUCTOS
            and self.unidad not in (
                self.Unidad.KG,
                self.Unidad.LB,
            )
        ):
            raise ValidationError({
                "unidad": (
                    "Los subproductos se registran "
                    "en kilogramos o libras."
                )
            })

        if self.categoria == self.Categoria.OTROS:
            if self.unidad != self.Unidad.UNIDAD:
                raise ValidationError({
                    "unidad": (
                        "Otros ingresos deben usar "
                        "la unidad UNIDAD."
                    )
                })

            if self.cantidad != Decimal("1"):
                raise ValidationError({
                    "cantidad": (
                        "Para Otros ingresos se guarda "
                        "el importe total con cantidad 1."
                    )
                })

    def __str__(self):
        return (
            f"{self.lote_id} - "
            f"{self.concepto} - "
            f"Bs {self.total}"
        )
from finanzas.models_compra_cabezas_v2 import CompraCabezasLote