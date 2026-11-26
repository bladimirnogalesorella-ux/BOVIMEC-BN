
from django.conf import settings
from django.db import models
from django.db.models.functions import Lower


class Alimento(models.Model):
    nombre = models.CharField(max_length=120)
    activo = models.BooleanField(default=True)

    class Meta:
        db_table = "alimentos"
        ordering = ["nombre"]
        constraints = [
            models.UniqueConstraint(
                Lower("nombre"),
                name="alimento_nombre_ci_unico",
            ),
        ]

    def __str__(self):
        return self.nombre


class EntradaAlimento(models.Model):
    alimento = models.ForeignKey(
        Alimento,
        on_delete=models.PROTECT,
        related_name="entradas",
    )
    cantidad_kg = models.DecimalField(
        max_digits=12,
        decimal_places=2,
    )
    fecha = models.DateField()
    observacion = models.TextField(blank=True)
    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
    )

    class Meta:
        db_table = "entradas_alimento"
        ordering = ["-fecha", "-id"]
        constraints = [
            models.CheckConstraint(
                condition=models.Q(cantidad_kg__gt=0),
                name="entrada_alimento_cantidad_positiva",
            ),
        ]


class ConsumoAlimento(models.Model):
    alimento = models.ForeignKey(
        Alimento,
        on_delete=models.PROTECT,
        related_name="consumos",
    )
    lote = models.ForeignKey(
        "ganado.Lote",
        on_delete=models.PROTECT,
        related_name="consumos_alimento",
    )
    cantidad_kg = models.DecimalField(
        max_digits=12,
        decimal_places=2,
    )
    fecha = models.DateField()
    observacion = models.TextField(blank=True)
    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
    )

    class Meta:
        db_table = "consumos_alimento"
        ordering = ["-fecha", "-id"]
        constraints = [
            models.CheckConstraint(
                condition=models.Q(cantidad_kg__gt=0),
                name="consumo_alimento_cantidad_positiva",
            ),
        ]
