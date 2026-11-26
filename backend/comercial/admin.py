
from django.contrib import admin

from .models import (
    SolicitudCompra,
    DetalleSolicitud,
)


# ============================================================
# DETALLES DE SOLICITUDES DE COMPRA
# ============================================================

class DetalleSolicitudInline(admin.TabularInline):
    model = DetalleSolicitud

    extra = 1

    autocomplete_fields = (
        "ganado",
    )

    verbose_name = "Animal solicitado"
    verbose_name_plural = "Animales solicitados"


# ============================================================
# ADMINISTRACION DE SOLICITUDES DE COMPRA
# ============================================================

@admin.register(SolicitudCompra)
class SolicitudCompraAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "comprador",
        "fecha",
        "estado",
        "observacion",
    )

    list_display_links = (
        "id",
        "comprador",
    )

    search_fields = (
        "comprador__nombres",
        "comprador__apellidos",
        "comprador__ci_nit",
    )

    list_filter = (
        "estado",
        "fecha",
    )

    ordering = (
        "-fecha",
        "-id",
    )

    list_select_related = (
        "comprador",
    )

    readonly_fields = (
        "fecha",
    )

    inlines = (
        DetalleSolicitudInline,
    )

    list_per_page = 20
