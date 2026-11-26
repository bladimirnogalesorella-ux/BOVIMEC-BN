from django.db import models


# MODELO RUTA
class Ruta(models.Model):

    ESTADOS = [
        ('ACTIVA', 'Activa'),
        ('INACTIVA', 'Inactiva'),
    ]

    origen = models.CharField(
        max_length=150
    )

    destino = models.CharField(
        max_length=150
    )

    distancia_km = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    estado = models.CharField(
        max_length=10,
        choices=ESTADOS,
        default='ACTIVA'
    )

    class Meta:
        db_table = 'rutas'
        verbose_name = 'Ruta'
        verbose_name_plural = 'Rutas'
        ordering = ['origen', 'destino']

        constraints = [
            models.CheckConstraint(
                condition=models.Q(distancia_km__gt=0),
                name='ruta_distancia_positiva'
            ),
            models.CheckConstraint(
                condition=~models.Q(origen=models.F('destino')),
                name='ruta_origen_destino_diferentes'
            )
        ]

    def __str__(self):
        return f"{self.origen} - {self.destino}"
    # MODELO TRANSPORTE
class Transporte(models.Model):

    ESTADOS = [
        ('PROGRAMADO', 'Programado'),
        ('EN_RUTA', 'En ruta'),
        ('FINALIZADO', 'Finalizado'),
        ('CANCELADO', 'Cancelado'),
    ]

    ruta = models.ForeignKey(
        Ruta,
        on_delete=models.PROTECT,
        related_name='transportes'
    )

    fecha = models.DateTimeField()

    conductor = models.CharField(
        max_length=150
    )

    transportista = models.CharField(
        max_length=150
    )

    estado = models.CharField(
        max_length=15,
        choices=ESTADOS,
        default='PROGRAMADO'
    )

    class Meta:
        db_table = 'transportes'
        verbose_name = 'Transporte'
        verbose_name_plural = 'Transportes'
        ordering = ['-fecha', '-id']

    def __str__(self):
        return f"Transporte {self.id} - {self.ruta}"
    # MODELO TRANSPORTE GANADO
class TransporteGanado(models.Model):

    transporte = models.ForeignKey(
        Transporte,
        on_delete=models.PROTECT,
        related_name='animales_transportados'
    )

    ganado = models.ForeignKey(
        'ganado.Ganado',
        on_delete=models.PROTECT,
        related_name='historial_transportes'
    )

    class Meta:
        db_table = 'transporte_ganado'
        verbose_name = 'Animal transportado'
        verbose_name_plural = 'Animales transportados'

        constraints = [
            models.UniqueConstraint(
                fields=['transporte', 'ganado'],
                name='unique_ganado_por_transporte'
            )
        ]

    def __str__(self):
        return (
            f"Transporte {self.transporte_id} - "
            f"Ganado {self.ganado.codigo}"
        )
    # MODELO COSTO DE TRANSPORTE
class CostoTransporte(models.Model):

    TIPOS_COSTO = [
        ('COMBUSTIBLE', 'Combustible'),
        ('PEAJE', 'Peaje'),
        ('VIATICO', 'Viático'),
        ('OTRO', 'Otro'),
    ]

    transporte = models.ForeignKey(
        Transporte,
        on_delete=models.PROTECT,
        related_name='costos'
    )

    tipo_costo = models.CharField(
        max_length=20,
        choices=TIPOS_COSTO
    )

    descripcion = models.CharField(
        max_length=255,
        blank=True
    )

    monto = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    class Meta:
        db_table = 'costos_transporte'
        verbose_name = 'Costo de transporte'
        verbose_name_plural = 'Costos de transporte'
        ordering = ['id']

        constraints = [
            models.CheckConstraint(
                condition=models.Q(monto__gte=0),
                name='costo_transporte_monto_no_negativo'
            )
        ]

    def __str__(self):
        return (
            f"Transporte {self.transporte_id} - "
            f"{self.get_tipo_costo_display()} - "
            f"Bs {self.monto}"
        )