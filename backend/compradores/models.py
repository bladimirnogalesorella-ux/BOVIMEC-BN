from django.db import models


# MODELO COMPRADOR
class Comprador(models.Model):

    ESTADOS = [
        ('ACTIVO', 'Activo'),
        ('INACTIVO', 'Inactivo'),
    ]

    nombres = models.CharField(
        max_length=100
    )

    apellidos = models.CharField(
        max_length=100
    )

    ci_nit = models.CharField(
        max_length=30,
        unique=True,
        null=True,
        blank=True
    )

    telefono = models.CharField(
        max_length=20
    )

    email = models.EmailField(
        blank=True
    )

    direccion = models.TextField(
        blank=True
    )

    estado = models.CharField(
        max_length=10,
        choices=ESTADOS,
        default='ACTIVO'
    )

    fecha_registro = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        db_table = 'compradores'
        verbose_name = 'Comprador'
        verbose_name_plural = 'Compradores'
        ordering = ['nombres', 'apellidos']

    def __str__(self):
        return f"{self.nombres} {self.apellidos}"