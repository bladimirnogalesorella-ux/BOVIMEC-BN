from django.db import models
from django.conf import settings
from decimal import Decimal

from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import MinValueValidator
from django.db import models

# MODELO RAZA
class Raza(models.Model):

    nombre = models.CharField(
        max_length=100,
        unique=True
    )

    descripcion = models.TextField(
        blank=True
    )

    activo = models.BooleanField(
        default=True
    )

    class Meta:
        db_table = 'razas'
        verbose_name = 'Raza'
        verbose_name_plural = 'Razas'
        ordering = ['nombre']

    def __str__(self):
        return self.nombre


# MODELO LOTE
class Lote(models.Model):

    ESTADOS = [
        ('ACTIVO', 'Activo'),
        ('INACTIVO', 'Inactivo'),
    ]

    codigo = models.CharField(
        max_length=30,
        unique=True
    )

    nombre = models.CharField(
        max_length=100
    )

    descripcion = models.TextField(
        blank=True
    )

    estado = models.CharField(
        max_length=15,
        choices=ESTADOS,
        default='ACTIVO'
    )

    fecha_creacion = models.DateTimeField(
        auto_now_add=True
    )
    archivado_en = models.DateTimeField(null=True, blank=True)

    # Cantidad física declarada al iniciar el lote.
    # No representa fichas individuales de Ganado.
    cantidad_inicial = models.PositiveIntegerField(
        default=0,
        verbose_name="Cantidad inicial de bovinos",
    )
    machos_iniciales = models.PositiveIntegerField(default=0)
    hembras_iniciales = models.PositiveIntegerField(default=0)

    # Fecha declarada de inicio del lote.
    fecha_inicio = models.DateField(
        null=True,
        blank=True,
        verbose_name="Fecha de inicio",
    )

    class Meta:
        db_table = 'lotes'
        verbose_name = 'Lote'
        verbose_name_plural = 'Lotes'
        ordering = ['codigo']
        constraints = [
            models.CheckConstraint(
                condition=models.Q(cantidad_inicial__gte=(
                    models.F("machos_iniciales") + models.F("hembras_iniciales")
                )),
                name="lote_sexo_inicial_dentro_del_total",
                violation_error_message=(
                    "La suma de machos y hembras no puede superar la cantidad inicial del lote."
                ),
            ),
        ]

    def __str__(self):
        return f"{self.codigo} - {self.nombre}"

    def validar_disponible(self):
        if self.archivado_en is not None:
            raise ValidationError("El lote no está disponible para registrar operaciones.")
    # MODELO GANADO
class Ganado(models.Model):

    SEXOS = [
        ('MACHO', 'Macho'),
        ('HEMBRA', 'Hembra'),
    ]

    ESTADOS = [
        ('DISPONIBLE', 'Disponible'),
        ('RESERVADO', 'Reservado'),
        ('VENDIDO', 'Vendido'),
        ('NO_DISPONIBLE', 'No disponible'),
    ]

    codigo = models.CharField(
        max_length=30,
        unique=True
    )

    nombre_identificador = models.CharField(
        max_length=100
    )

    raza = models.ForeignKey(
        Raza,
        on_delete=models.PROTECT,
        related_name='animales'
    )

    sexo = models.CharField(
        max_length=10,
        choices=SEXOS
    )

    fecha_nacimiento = models.DateField(
        null=True,
        blank=True
    )

    precio = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    estado = models.CharField(
        max_length=20,
        choices=ESTADOS,
        default='DISPONIBLE'
    )

    publicado = models.BooleanField(
        default=False
    )

    lote_actual = models.ForeignKey(
        Lote,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name='animales'
    )

    fecha_registro = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        db_table = 'ganado'
        verbose_name = 'Ganado'
        verbose_name_plural = 'Ganado'
        ordering = ['codigo']
        constraints = [
            models.CheckConstraint(
                condition=models.Q(precio__gte=0),
                name='ganado_precio_no_negativo'
            )
        ]

    def __str__(self):
        return f"{self.codigo} - {self.nombre_identificador}"
    # MODELO PESAJE
class Pesaje(models.Model):

    ganado = models.ForeignKey(
        Ganado,
        on_delete=models.PROTECT,
        related_name='pesajes'
    )

    peso = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    fecha_pesaje = models.DateField()

    observacion = models.TextField(
        blank=True
    )

    class Meta:
        db_table = 'pesajes'
        verbose_name = 'Pesaje'
        verbose_name_plural = 'Pesajes'
        ordering = ['-fecha_pesaje', '-id']
        constraints = [
            models.CheckConstraint(
                condition=models.Q(peso__gt=0),
                name='pesaje_peso_positivo'
            )
        ]

    def __str__(self):
        return f"{self.ganado.codigo} - {self.peso} kg"
    # MODELO MOVIMIENTO DE LOTE
class MovimientoLote(models.Model):

    TIPOS_MOVIMIENTO = [
        ('INGRESO', 'Ingreso'),
        ('TRASLADO', 'Traslado'),
        ('SALIDA', 'Salida'),
    ]

    ganado = models.ForeignKey(
        Ganado,
        on_delete=models.PROTECT,
        related_name='movimientos_lote'
    )

    lote_origen = models.ForeignKey(
        Lote,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name='movimientos_salida'
    )

    lote_destino = models.ForeignKey(
        Lote,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name='movimientos_entrada'
    )

    tipo_movimiento = models.CharField(
        max_length=10,
        choices=TIPOS_MOVIMIENTO
    )

    fecha_movimiento = models.DateTimeField(
        auto_now_add=True
    )

    motivo = models.CharField(
        max_length=255,
        blank=True
    )

    usuario = models.ForeignKey(
    settings.AUTH_USER_MODEL,
    on_delete=models.PROTECT,
    related_name='movimientos_ganado'
)
    class Meta:
        db_table = 'movimientos_lote'
        verbose_name = 'Movimiento de lote'
        verbose_name_plural = 'Movimientos de lotes'
        ordering = ['-fecha_movimiento', '-id']
        constraints = [
            models.CheckConstraint(
                condition=(
                    models.Q(
                        tipo_movimiento='INGRESO',
                        lote_origen__isnull=True,
                        lote_destino__isnull=False
                    )
                    |
                    models.Q(
                        tipo_movimiento='TRASLADO',
                        lote_origen__isnull=False,
                        lote_destino__isnull=False
                    )
                    |
                    models.Q(
                        tipo_movimiento='SALIDA',
                        lote_origen__isnull=False,
                        lote_destino__isnull=True
                    )
                ),
                               name='movimiento_lote_tipo_valido'
            ),

            models.CheckConstraint(
                condition=(
                    models.Q(lote_origen__isnull=True)
                    | models.Q(lote_destino__isnull=True)
                    | ~models.Q(
                        lote_origen=models.F('lote_destino')
                    )
                ),
                name='movimiento_lotes_diferentes'
            )
        ]

    def __str__(self):
        return (
            f"{self.ganado.codigo} - "
            f"{self.tipo_movimiento} - "
            f"{self.fecha_movimiento:%d/%m/%Y}"
        )

# ============================================================
# BOVIMEC V2 - REGISTRO DE MORTALIDAD
# ============================================================

class BajaGanado(models.Model):
    ganado = models.OneToOneField(
        "ganado.Ganado",
        on_delete=models.PROTECT,
        related_name="baja_mortalidad",
    )

    lote = models.ForeignKey(
        "ganado.Lote",
        on_delete=models.PROTECT,
        related_name="bajas_mortalidad",
    )

    fecha = models.DateField()

    causa = models.CharField(
        max_length=150,
    )

    observacion = models.TextField(
        blank=True,
    )

    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="bajas_ganado_registradas",
    )

    registrado_en = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        db_table = "bajas_ganado"
        verbose_name = "Baja de ganado"
        verbose_name_plural = "Bajas de ganado"
        ordering = ["-fecha", "-id"]

        indexes = [
            models.Index(
                fields=["lote", "-fecha"],
                name="baja_lote_fecha_idx",
            ),
        ]

    def __str__(self):
        return (
            f"{self.ganado.codigo} - "
            f"{self.fecha} - {self.causa}"
        )

# ============================================================
# BOVIMEC V2 - TRATAMIENTOS DEL GANADO
# ============================================================

class TratamientoGanado(models.Model):

    class Tipo(models.TextChoices):
        VACUNA = "VACUNA", "Vacuna"
        DESPARASITACION = "DESPARASITACION", "Desparasitación"
        MEDICACION = "MEDICACION", "Medicación"
        OTRO = "OTRO", "Otro"

    class Unidad(models.TextChoices):
        ML = "ML", "Mililitros"
        MG = "MG", "Miligramos"
        G = "G", "Gramos"
        DOSIS = "DOSIS", "Dosis"
        TABLETA = "TABLETA", "Tabletas"

    ganado = models.ForeignKey(
        "ganado.Ganado",
        on_delete=models.PROTECT,
        related_name="tratamientos",
    )

    lote = models.ForeignKey(
        "ganado.Lote",
        on_delete=models.PROTECT,
        related_name="tratamientos_ganado",
    )

    fecha = models.DateField()

    tipo = models.CharField(
        max_length=20,
        choices=Tipo.choices,
    )

    producto = models.CharField(
        max_length=120,
    )

    dosis = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[
            MinValueValidator(Decimal("0.01")),
        ],
    )

    unidad = models.CharField(
        max_length=10,
        choices=Unidad.choices,
    )

    proxima_aplicacion = models.DateField(
        null=True,
        blank=True,
    )

    observacion = models.TextField(
        blank=True,
    )

    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="tratamientos_registrados",
    )

    registrado_en = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        db_table = "tratamientos_ganado"
        verbose_name = "Tratamiento de ganado"
        verbose_name_plural = "Tratamientos de ganado"
        ordering = ["-fecha", "-id"]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(dosis__gt=0),
                name="tratamiento_dosis_positiva",
            ),
            models.CheckConstraint(
                condition=(
                    models.Q(proxima_aplicacion__isnull=True)
                    | models.Q(
                        proxima_aplicacion__gte=models.F("fecha")
                    )
                ),
                name="tratamiento_proxima_fecha_valida",
            ),
        ]

        indexes = [
            models.Index(
                fields=["lote", "-fecha"],
                name="trat_lote_fecha_idx",
            ),
            models.Index(
                fields=["ganado", "-fecha"],
                name="trat_ganado_fecha_idx",
            ),
        ]

    def clean(self):
        super().clean()

        if (
            self.fecha
            and self.proxima_aplicacion
            and self.proxima_aplicacion < self.fecha
        ):
            raise ValidationError({
                "proxima_aplicacion":
                    "La próxima aplicación no puede ser anterior."
            })

    def __str__(self):
        return (
            f"{self.ganado.codigo} - "
            f"{self.producto} - {self.fecha}"
        )

# ==================================================
# BOVIMEC-V2
# PESAJE PROMEDIO DE UN GRUPO DE BOVINOS
# ==================================================

from decimal import Decimal as DecimalPesoGrupal
from django.db import models as ModelosPesoGrupal
from django.core.validators import (
    MinValueValidator as ValidarMinimoPesoGrupal,
)


class PesajeGrupalLote(ModelosPesoGrupal.Model):
    lote = ModelosPesoGrupal.ForeignKey(
        "ganado.Lote",
        on_delete=ModelosPesoGrupal.PROTECT,
        related_name="pesajes_grupales",
    )

    cantidad_bovinos = (
        ModelosPesoGrupal.PositiveIntegerField()
    )

    peso_promedio_kg = ModelosPesoGrupal.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[
            ValidarMinimoPesoGrupal(
                DecimalPesoGrupal("0.01")
            )
        ],
    )

    fecha_pesaje = ModelosPesoGrupal.DateField()

    observacion = ModelosPesoGrupal.TextField(
        blank=True,
        default="",
    )

    class Meta:
        db_table = "pesajes_grupales_lote"

        ordering = ["-fecha_pesaje", "-id"]

        indexes = [
            ModelosPesoGrupal.Index(
                fields=["lote", "-fecha_pesaje"],
                name="pes_grup_lote_fecha_idx",
            )
        ]

        constraints = [
            ModelosPesoGrupal.CheckConstraint(
                condition=ModelosPesoGrupal.Q(
                    cantidad_bovinos__gt=0
                ),
                name="pes_grupal_cantidad_positiva",
            ),
            ModelosPesoGrupal.CheckConstraint(
                condition=ModelosPesoGrupal.Q(
                    peso_promedio_kg__gt=0
                ),
                name="pes_grupal_peso_positivo",
            ),
        ]

    def __str__(self):
        return (
            f"Lote {self.lote_id} · "
            f"{self.cantidad_bovinos} bovinos · "
            f"{self.peso_promedio_kg} kg"
        )

# ==============================================
# BOVIMEC-V2
# TRATAMIENTOS VETERINARIOS POR LOTE
# ==============================================

class TratamientoLote(models.Model):
    TIPOS = [
        ("VITAMINA", "Vitamina"),
        ("ANTIBIOTICO", "Antibiótico"),
        ("OTRO", "Otro"),
    ]

    UNIDADES = [
        ("mL", "mL"),
        ("mg", "mg"),
        ("g", "g"),
        ("L", "L"),
        ("dosis", "dosis"),
    ]

    VIAS = [
        ("Sin especificar", "Sin especificar"),
        ("Oral", "Oral"),
        ("En agua", "En agua"),
        ("Inyectable", "Inyectable"),
        ("Tópica", "Tópica"),
        ("Otra", "Otra"),
    ]

    lote = models.ForeignKey(
        "ganado.Lote",
        on_delete=models.PROTECT,
        related_name="tratamientos_v2",
    )

    tipo = models.CharField(
        max_length=12,
        choices=TIPOS,
    )

    medicamento = models.CharField(
        max_length=150,
    )

    dosis = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    unidad = models.CharField(
        max_length=12,
        choices=UNIDADES,
    )

    via = models.CharField(
        max_length=22,
        choices=VIAS,
    )

    duracion_dias = models.PositiveSmallIntegerField()

    fecha = models.DateField()

    hora = models.TimeField()

    observacion = models.TextField(
        blank=True,
        default="",
    )

    class Meta:
        db_table = "tratamientos_lote_v2"

        ordering = [
            "-fecha",
            "-hora",
            "-id",
        ]

        indexes = [
            models.Index(
                fields=["lote", "-fecha"],
                name="trat_lote_v2_fecha_idx",
            ),
        ]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(dosis__gt=0),
                name="trat_lote_v2_dosis_pos",
            ),
            models.CheckConstraint(
                condition=(
                    models.Q(duracion_dias__gte=1)
                    & models.Q(duracion_dias__lte=365)
                ),
                name="trat_lote_v2_dias_rango",
            ),
        ]

    def __str__(self):
        return (
            f"Lote {self.lote_id}: "
            f"{self.medicamento} ({self.fecha})"
        )

# ============================================
# BOVIMEC-V2
# CONTROL DE CONVERSION ALIMENTICIA
# ============================================

class ConversionAlimenticiaLote(models.Model):
    lote = models.ForeignKey(
        "ganado.Lote",
        on_delete=models.PROTECT,
        related_name="conversiones_alimenticias",
    )

    fecha_inicio = models.DateField()
    fecha_fin = models.DateField()

    cantidad_bovinos = models.PositiveIntegerField()

    peso_inicial_kg = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    peso_final_kg = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    alimento_consumido_kg = models.DecimalField(
        max_digits=12,
        decimal_places=2,
    )

    observacion = models.TextField(
        blank=True,
        default="",
    )

    class Meta:
        db_table = "conversiones_alimenticias_lote"

        ordering = [
            "-fecha_fin",
            "-id",
        ]

        indexes = [
            models.Index(
                fields=["lote", "-fecha_fin"],
                name="conv_lote_fecha_idx",
            ),
        ]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(
                    cantidad_bovinos__gt=0
                ),
                name="conv_cantidad_positiva",
            ),
            models.CheckConstraint(
                condition=models.Q(
                    peso_inicial_kg__gt=0
                ),
                name="conv_peso_inicial_pos",
            ),
            models.CheckConstraint(
                condition=models.Q(
                    peso_final_kg__gt=models.F(
                        "peso_inicial_kg"
                    )
                ),
                name="conv_ganancia_positiva",
            ),
            models.CheckConstraint(
                condition=models.Q(
                    alimento_consumido_kg__gt=0
                ),
                name="conv_alimento_positivo",
            ),
            models.CheckConstraint(
                condition=models.Q(
                    fecha_fin__gt=models.F(
                        "fecha_inicio"
                    )
                ),
                name="conv_periodo_valido",
            ),
            models.UniqueConstraint(
                fields=[
                    "lote",
                    "fecha_inicio",
                    "fecha_fin",
                ],
                name="conv_lote_periodo_unico",
            ),
        ]

    @property
    def indice_conversion(self):
        ganancia_total = (self.peso_final_kg - self.peso_inicial_kg) * self.cantidad_bovinos
        return (self.alimento_consumido_kg / ganancia_total).quantize(Decimal("0.01"))

    def __str__(self):
        return (
            f"Lote {self.lote_id} | "
            f"{self.fecha_inicio} - {self.fecha_fin}"
        )
# ================================================
# BOVIMEC-V2 | MOVIMIENTOS POR CANTIDAD DE CABEZAS
# ================================================

class MovimientoCabezasLote(models.Model):

    class Tipo(models.TextChoices):
        BAJA = "BAJA", "Mortalidad por cantidad"
        VENTA = "VENTA", "Venta por cantidad"

    lote = models.ForeignKey(
        "ganado.Lote",
        on_delete=models.PROTECT,
        related_name="movimientos_cabezas",
    )

    venta = models.OneToOneField(
        "comercial.Venta",
        on_delete=models.PROTECT,
        related_name="movimiento_cabezas_lote",
        null=True,
        blank=True,
    )

    tipo = models.CharField(
        max_length=10,
        choices=Tipo.choices,
    )

    cantidad = models.PositiveIntegerField()
    fecha = models.DateField()

    causa = models.CharField(
        max_length=150,
        blank=True,
    )

    observacion = models.TextField(blank=True)

    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="movimientos_cabezas_registrados",
    )

    registrado_en = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        db_table = "movimientos_cabezas_lote"
        ordering = ["-fecha", "-id"]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(cantidad__gt=0),
                name="mov_cabezas_cantidad_positiva",
            ),
            models.CheckConstraint(
                condition=(
                    models.Q(
                        tipo="BAJA",
                        venta__isnull=True,
                    )
                    |
                    models.Q(
                        tipo="VENTA",
                        venta__isnull=False,
                    )
                ),
                name="mov_cabezas_tipo_venta_valido",
            ),
        ]
