from django.db import models
from compradores.models import Comprador
from django.conf import settings

# MODELO SOLICITUD DE COMPRA
class SolicitudCompra(models.Model):

    ESTADOS = [
        ('PENDIENTE', 'Pendiente'),
        ('REVISADA', 'Revisada'),
        ('ACEPTADA', 'Aceptada'),
        ('RECHAZADA', 'Rechazada'),
        ('CANCELADA', 'Cancelada'),
    ]

    comprador = models.ForeignKey(
        Comprador,
        on_delete=models.PROTECT,
        related_name='solicitudes'
    )

    fecha = models.DateTimeField(
        auto_now_add=True
    )

    estado = models.CharField(
        max_length=15,
        choices=ESTADOS,
        default='PENDIENTE'
    )

    observacion = models.TextField(
        blank=True
    )

    class Meta:
        db_table = 'solicitudes_compra'
        verbose_name = 'Solicitud de compra'
        verbose_name_plural = 'Solicitudes de compra'
        ordering = ['-fecha', '-id']

    def __str__(self):
        return f"Solicitud {self.id} - {self.comprador}"
    # MODELO DETALLE DE SOLICITUD
class DetalleSolicitud(models.Model):

    solicitud = models.ForeignKey(
        SolicitudCompra,
        on_delete=models.PROTECT,
        related_name='detalles'
    )

    ganado = models.ForeignKey(
        'ganado.Ganado',
        on_delete=models.PROTECT,
        related_name='detalles_solicitud'
    )

    class Meta:
        db_table = 'detalles_solicitud'
        verbose_name = 'Detalle de solicitud'
        verbose_name_plural = 'Detalles de solicitud'

        constraints = [
            models.UniqueConstraint(
                fields=['solicitud', 'ganado'],
                name='unique_ganado_por_solicitud'
            )
        ]

    def __str__(self):
        return (
            f"Solicitud {self.solicitud_id} - "
            f"Ganado {self.ganado.codigo}"
        )
    # MODELO RESERVA
class Reserva(models.Model):
    solicitud = models.OneToOneField(
        "comercial.SolicitudCompra",
        on_delete=models.PROTECT,
        related_name="reserva",
        null=True,
        blank=True,
        verbose_name="Solicitud de compra",
    )
    ESTADOS = [
        ('ACTIVA', 'Activa'),
        ('VENCIDA', 'Vencida'),
        ('CANCELADA', 'Cancelada'),
        ('CONCRETADA', 'Concretada'),
    ]

    comprador = models.ForeignKey(
        'compradores.Comprador',
        on_delete=models.PROTECT,
        related_name='reservas',
          null=True,
        blank=True,
    )

    fecha_reserva = models.DateTimeField(
        auto_now_add=True
    )

    fecha_vencimiento = models.DateTimeField()

    estado = models.CharField(
        max_length=15,
        choices=ESTADOS,
        default='ACTIVA'
    )

    observacion = models.TextField(
        blank=True
    )

    class Meta:
        db_table = 'reservas'
        verbose_name = 'Reserva'
        verbose_name_plural = 'Reservas'
        ordering = ['-fecha_reserva', '-id']

        constraints = [
            models.CheckConstraint(
                condition=(
                    models.Q(
                        comprador__isnull=False,
                        solicitud__isnull=True,
                    )
                    |
                    models.Q(
                        comprador__isnull=True,
                        solicitud__isnull=False,
                    )
                ),
                name='reserva_comprador_o_solicitud',
            ),
        ]

    def __str__(self):
        return f"Reserva {self.id} - {self.comprador}"
    @property
    def comprador_efectivo(self):
        if self.solicitud_id is not None:
            return self.solicitud.comprador

        return self.comprador
    # MODELO DETALLE DE RESERVA
class DetalleReserva(models.Model):

    reserva = models.ForeignKey(
        Reserva,
        on_delete=models.PROTECT,
        related_name='detalles'
    )

    ganado = models.ForeignKey(
        'ganado.Ganado',
        on_delete=models.PROTECT,
        related_name='detalles_reserva'
    )

    class Meta:
        db_table = 'detalles_reserva'
        verbose_name = 'Detalle de reserva'
        verbose_name_plural = 'Detalles de reserva'

        constraints = [
            models.UniqueConstraint(
                fields=['reserva', 'ganado'],
                name='unique_ganado_por_reserva'
            )
        ]

    def __str__(self):
        return (
            f"Reserva {self.reserva_id} - "
            f"Ganado {self.ganado.codigo}"
        )
    # MODELO VENTA
class Venta(models.Model):

    ESTADOS = [
        ('PENDIENTE', 'Pendiente'),
        ('CONFIRMADA', 'Confirmada'),
        ('CANCELADA', 'Cancelada'),
    ]

    numero_venta = models.CharField(
        max_length=30,
        unique=True
    )

    comprador = models.ForeignKey(
        'compradores.Comprador',
        on_delete=models.PROTECT,
        related_name='ventas',
        null=True,
        blank=True,
    )
    reserva = models.ForeignKey(
    "Reserva",
    on_delete=models.PROTECT,
    null=True,
    blank=True,
    related_name="ventas",
)

    fecha = models.DateTimeField(
        auto_now_add=True
    )

    total = models.DecimalField(
        max_digits=14,
        decimal_places=2,
        default=0
    )

    estado = models.CharField(
        max_length=15,
        choices=ESTADOS,
        default='PENDIENTE'
    )

    observacion = models.TextField(
        blank=True
    )

    class Meta:
        db_table = 'ventas'
        verbose_name = 'Venta'
        verbose_name_plural = 'Ventas'
        ordering = ['-fecha', '-id']
        constraints = [
            models.CheckConstraint(
                condition=models.Q(total__gte=0),
                name='venta_total_no_negativo',
            ),

            models.CheckConstraint(
                condition=(
                    models.Q(
                        comprador__isnull=False,
                        reserva__isnull=True,
                    )
                    |
                    models.Q(
                        comprador__isnull=True,
                        reserva__isnull=False,
                    )
                ),
                name='venta_comprador_o_reserva',
            ),
        ]
    @property
    def comprador_efectivo(self):
        if self.reserva_id is not None:
            return self.reserva.comprador_efectivo

        return self.comprador
    # MODELO DETALLE DE VENTA
class DetalleVenta(models.Model):

    venta = models.ForeignKey(
        Venta,
        on_delete=models.PROTECT,
        related_name='detalles'
    )

    ganado = models.ForeignKey(
        'ganado.Ganado',
        on_delete=models.PROTECT,
        related_name='detalles_venta'
    )

    precio_venta = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    class Meta:
        db_table = 'detalles_venta'
        verbose_name = 'Detalle de venta'
        verbose_name_plural = 'Detalles de venta'

        constraints = [
            models.UniqueConstraint(
                fields=['venta', 'ganado'],
                name='unique_ganado_por_venta'
            ),
            models.CheckConstraint(
                condition=models.Q(precio_venta__gte=0),
                name='detalle_venta_precio_no_negativo'
            )
        ]
def __str__(self):
        return (
            f"{self.venta.numero_venta} - "
            f"{self.ganado.codigo} - "
            f"Bs {self.precio_venta}"
        )

# ==========================================
# BOVIMEC - COBROS REALES DE VENTAS
# ==========================================

class CobroDetalleVenta(models.Model):

    class Medio(models.TextChoices):
        EFECTIVO = "EFECTIVO", "Efectivo"
        QR = "QR", "QR"
        TRANSFERENCIA = "TRANSFERENCIA", "Transferencia"
        OTRO = "OTRO", "Otro"

    detalle_venta = models.ForeignKey(
        "comercial.DetalleVenta",
        on_delete=models.PROTECT,
        related_name="cobros",
    )

    fecha_cobro = models.DateField()

    monto = models.DecimalField(
        max_digits=14,
        decimal_places=2,
    )

    medio = models.CharField(
        max_length=20,
        choices=Medio.choices,
    )

    observacion = models.TextField(blank=True)

    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="cobros_ventas_registrados",
    )

    registrado_en = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        db_table = "cobros_detalle_venta"
        ordering = ["-fecha_cobro", "-id"]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(monto__gt=0),
                name="cobro_detalle_monto_positivo",
            ),
        ]

        indexes = [
            models.Index(
                fields=["detalle_venta", "-fecha_cobro"],
                name="cobro_detalle_fecha_idx",
            ),
        ]

    def __str__(self):
        return (
            f"Cobro {self.pk} - "
            f"Detalle de venta {self.detalle_venta_id}"
        )
# ======================================================
# BOVIMEC-V2 | COBROS Y ENTREGAS DE VENTAS POR CABEZAS
# ======================================================

class CobroVentaCabezas(models.Model):
    class Medio(models.TextChoices):
        EFECTIVO = "EFECTIVO", "Efectivo"
        QR = "QR", "QR"
        TRANSFERENCIA = "TRANSFERENCIA", "Transferencia"
        OTRO = "OTRO", "Otro"

    venta = models.ForeignKey(
        "comercial.Venta",
        on_delete=models.PROTECT,
        related_name="cobros_cabezas",
    )

    fecha = models.DateField()

    monto = models.DecimalField(
        max_digits=14,
        decimal_places=2,
    )

    medio = models.CharField(
        max_length=20,
        choices=Medio.choices,
    )

    observacion = models.TextField(
        blank=True,
        default="",
    )

    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="cobros_cabezas_registrados",
    )

    registrado_en = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        db_table = "cobros_ventas_cabezas"
        ordering = ["-fecha", "-id"]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(monto__gt=0),
                name="cobro_cabezas_monto_pos",
            ),
        ]


class EntregaVentaCabezas(models.Model):

    venta = models.ForeignKey(
        "comercial.Venta",
        on_delete=models.PROTECT,
        related_name="entregas_cabezas",
    )

    fecha = models.DateField()

    cantidad = models.PositiveIntegerField()

    lugar = models.CharField(
        max_length=255,
        blank=True,
        default="",
    )

    observacion = models.TextField(
        blank=True,
        default="",
    )

    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="entregas_cabezas_registradas",
    )

    registrado_en = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        db_table = "entregas_ventas_cabezas"
        ordering = ["-fecha", "-id"]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(cantidad__gt=0),
                name="entrega_cabezas_cantidad_pos",
            ),
        ]


class EntregaProgramadaVentaCabezas(models.Model):
    venta = models.OneToOneField(
        Venta,
        on_delete=models.PROTECT,
        related_name="entrega_programada_cabezas",
    )
    fecha = models.DateField()
    cantidad = models.PositiveIntegerField()
    lugar = models.CharField(max_length=255, blank=True, default="")
    observacion = models.TextField(blank=True, default="")
    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="entregas_cabezas_programadas",
    )

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=models.Q(cantidad__gt=0),
                name="entrega_programada_cant_pos",
            ),
        ]
