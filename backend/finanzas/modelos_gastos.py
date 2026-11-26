
from decimal import Decimal

from django.core.validators import MinValueValidator
from django.db import models
from django.db.models import Q


# ==========================================
# CATEGORÍAS DE GASTOS
# ==========================================

class CategoriaGasto(models.Model):

    nombre = models.CharField(
        max_length=100,
        unique=True,
    )

    descripcion = models.TextField(
        blank=True,
    )

    activo = models.BooleanField(
        default=True,
    )

    class Meta:
        db_table = "categorias_gasto"
        ordering = ["nombre"]
        verbose_name = "Categoría de gasto"
        verbose_name_plural = "Categorías de gastos"

    def __str__(self):
        return self.nombre


# ==========================================
# GASTOS OPERATIVOS
# ==========================================

class GastoOperativo(models.Model):

    categoria = models.ForeignKey(
        "finanzas.CategoriaGasto",
        on_delete=models.PROTECT,
        related_name="gastos",
    )

    fecha_gasto = models.DateField()

    concepto = models.CharField(
        max_length=200,
    )

    descripcion = models.TextField(
        blank=True,
    )

    monto = models.DecimalField(
        max_digits=14,
        decimal_places=2,
        validators=[
            MinValueValidator(Decimal("0.01"))
        ],
    )

    fecha_registro = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        db_table = "gastos_operativos"
        ordering = ["-fecha_gasto", "-id"]

        constraints = [
            models.CheckConstraint(
                condition=Q(monto__gt=0),
                name="gasto_operativo_monto_positivo",
            ),
        ]

    def __str__(self):
        return f"{self.concepto} - Bs {self.monto}"


# ==========================================
# DISTRIBUCIÓN DE GASTOS
# ==========================================

class DistribucionGasto(models.Model):

    gasto = models.ForeignKey(
        "finanzas.GastoOperativo",
        on_delete=models.PROTECT,
        related_name="distribuciones",
    )

    ganado = models.ForeignKey(
        "ganado.Ganado",
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name="gastos_asignados",
    )

    lote = models.ForeignKey(
        "ganado.Lote",
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name="gastos_asignados",
    )

    monto_asignado = models.DecimalField(
        max_digits=14,
        decimal_places=2,
        validators=[
            MinValueValidator(Decimal("0.01"))
        ],
    )

    class Meta:
        db_table = "distribuciones_gasto"

        constraints = [
            # Cada distribución pertenece a un
            # animal O a un lote, nunca a ambos.
            models.CheckConstraint(
                condition=(
                    Q(
                        ganado__isnull=False,
                        lote__isnull=True,
                    )
                    |
                    Q(
                        ganado__isnull=True,
                        lote__isnull=False,
                    )
                ),
                name="distribucion_gasto_destino_valido",
            ),

            # No se permite un importe negativo o cero.
            models.CheckConstraint(
                condition=Q(monto_asignado__gt=0),
                name="distribucion_gasto_monto_positivo",
            ),

            # Evitar duplicar el mismo animal
            # dentro de una distribución.
            models.UniqueConstraint(
                fields=["gasto", "ganado"],
                condition=Q(ganado__isnull=False),
                name="unique_gasto_por_animal",
            ),

            # Evitar duplicar el mismo lote
            # dentro de una distribución.
            models.UniqueConstraint(
                fields=["gasto", "lote"],
                condition=Q(lote__isnull=False),
                name="unique_gasto_por_lote",
            ),
        ]

    def __str__(self):
        destino = (
            f"Animal #{self.ganado_id}"
            if self.ganado_id is not None
            else f"Lote #{self.lote_id}"
        )

        return (
            f"Gasto #{self.gasto_id} - "
            f"{destino} - Bs {self.monto_asignado}"
        )
