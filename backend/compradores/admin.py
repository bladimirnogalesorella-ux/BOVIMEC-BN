
from django.contrib import admin

from .models import Comprador


# ============================================================
# ADMINISTRACION DE COMPRADORES - BOVIMEC
# ============================================================

@admin.register(Comprador)
class CompradorAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "nombres",
        "apellidos",
        "ci_nit",
        "telefono",
        "email",
        "estado",
        "fecha_registro",
    )

    list_display_links = (
        "id",
        "nombres",
    )

    search_fields = (
        "nombres",
        "apellidos",
        "ci_nit",
        "telefono",
        "email",
    )

    list_filter = (
        "estado",
        "fecha_registro",
    )

    ordering = (
        "apellidos",
        "nombres",
    )

    list_per_page = 20
