
from django.contrib import admin
from django.db.models import Sum

from .models import (
    ProveedorGanado,
    CompraGanado,
    DetalleCompraGanado,
)


# ==========================================
# ADMINISTRACIÓN DE PROVEEDORES
# ==========================================

@admin.register(ProveedorGanado)
class ProveedorGanadoAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "nombre",
        "numero_documento",
        "telefono",
        "activo",
    )

    search_fields = (
        "nombre",
        "numero_documento",
        "telefono",
    )

    list_filter = ("activo",)


# ==========================================
# DETALLES DE COMPRA
# ==========================================

class DetalleCompraGanadoInline(admin.TabularInline):

    model = DetalleCompraGanado

    extra = 1

    raw_id_fields = ("ganado",)

    fields = (
        "ganado",
        "precio_compra",
    )


# ==========================================
# ADMINISTRACIÓN DE COMPRAS
# ==========================================

@admin.register(CompraGanado)
class CompraGanadoAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "fecha_compra",
        "proveedor",
        "mostrar_total",
    )

    list_filter = (
        "fecha_compra",
    )

    search_fields = (
        "proveedor__nombre",
        "proveedor__numero_documento",
    )

    inlines = [
        DetalleCompraGanadoInline
    ]

    def get_queryset(self, request):
        return (
            super()
            .get_queryset(request)
            .select_related("proveedor")
            .annotate(
                total_calculado=Sum(
                    "detalles__precio_compra"
                )
            )
        )

    @admin.display(description="Total (Bs)")
    def mostrar_total(self, obj):

        total = obj.total_calculado or 0

        return f"{total:.2f}"


# ==========================================
# ADMINISTRACIÓN DE DETALLES
# ==========================================

@admin.register(DetalleCompraGanado)
class DetalleCompraGanadoAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "compra",
        "ganado",
        "precio_compra",
    )

    search_fields = (
        "ganado__codigo",
        "compra__proveedor__nombre",
    )

    raw_id_fields = (
        "compra",
        "ganado",
    )

# ==========================================
# ADMINISTRACIÓN DE GASTOS OPERATIVOS
# ==========================================

from .modelos_gastos import (
    CategoriaGasto,
    GastoOperativo,
)


@admin.register(CategoriaGasto)
class CategoriaGastoAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "nombre",
        "activo",
    )

    search_fields = (
        "nombre",
    )

    list_filter = (
        "activo",
    )


@admin.register(GastoOperativo)
class GastoOperativoAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "fecha_gasto",
        "categoria",
        "concepto",
        "monto",
    )

    list_filter = (
        "categoria",
        "fecha_gasto",
    )

    search_fields = (
        "concepto",
        "descripcion",
    )

    list_select_related = (
        "categoria",
    )
def get_readonly_fields(self, request, obj=None):
    if obj is not None:
        return (
            "categoria",
            "fecha_gasto",
            "concepto",
            "descripcion",
            "monto",
        )

    return ()