
from decimal import Decimal

from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Sum


class CompraCabezasLote(models.Model):
    """
    Compra colectiva de ganado.

    No requiere crear una ficha individual
    para cada bovino.

    gasto_origen permite reclasificar un gasto
    histórico sin borrarlo ni duplicarlo.
    """

    TIPO_INICIAL = "INICIAL"
    TIPO_ADICIONAL = "ADICIONAL"

    TIPO_CHOICES = [
        (TIPO_INICIAL, "Compra inicial"),
        (TIPO_ADICIONAL, "Compra adicional"),
    ]

    tipo = models.CharField(
        max_length=10,
        choices=TIPO_CHOICES,
        default=TIPO_INICIAL,
    )

    lote = models.ForeignKey(
        "ganado.Lote",
        on_delete=models.PROTECT,
        related_name="compras_cabezas",
    )

    proveedor = models.ForeignKey(
        "finanzas.ProveedorGanado",
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name="compras_colectivas",
    )

    gasto_origen = models.OneToOneField(
        "finanzas.GastoOperativo",
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name="compra_colectiva_reclasificada",
    )

    fecha_compra = models.DateField()

    cantidad = models.PositiveIntegerField()

    precio_unitario = models.DecimalField(
        max_digits=12,
        decimal_places=2,
    )

    observacion = models.TextField(
        blank=True,
        default="",
    )

    class Meta:
        db_table = "compras_cabezas_lote"

        ordering = [
            "-fecha_compra",
            "-id",
        ]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(cantidad__gt=0),
                name="compra_cabezas_cantidad_positiva",
            ),
            models.CheckConstraint(
                condition=models.Q(precio_unitario__gt=0),
                name="compra_cabezas_precio_positivo",
            ),
        ]

    @property
    def total(self):
        return self.cantidad * self.precio_unitario

    def clean(self):
        super().clean()

        if not self.gasto_origen_id or not self.lote_id:
            return

        from finanzas.models import DistribucionGasto

        asignado = (
            DistribucionGasto.objects
            .filter(
                gasto_id=self.gasto_origen_id,
                lote_id=self.lote_id,
            )
            .aggregate(
                total=Sum("monto_asignado")
            )["total"]
            or Decimal("0.00")
        )

        if asignado != self.total:
            raise ValidationError({
                "gasto_origen": (
                    "El gasto original debe estar "
                    "asignado a este lote por el "
                    "mismo importe de la compra."
                )
            })

    def __str__(self):
        return (
            f"Compra colectiva {self.pk} - "
            f"Lote {self.lote_id}: "
            f"{self.cantidad} cabezas"
        )
