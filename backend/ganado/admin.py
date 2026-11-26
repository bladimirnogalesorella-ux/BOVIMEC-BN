
from django.contrib import admin, messages
from django.core.exceptions import PermissionDenied, ValidationError
from django.shortcuts import redirect, render
from django.urls import path

from .models import (
    Raza,
    Lote,
    Ganado,
    Pesaje,
    MovimientoLote,
)

from .forms import (
    IngresoGanadoLoteForm,
    TrasladoGanadoLoteForm,
    SalidaGanadoLoteForm,
)

from .services import (
    ingresar_ganado_lote,
    trasladar_ganado_lote,
    retirar_ganado_lote,
)


# ============================================================
# ADMINISTRACION DE RAZAS
# ============================================================

@admin.register(Raza)
class RazaAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "nombre",
        "activo",
    )

    list_display_links = (
        "id",
        "nombre",
    )

    search_fields = ("nombre",)
    list_filter = ("activo",)
    ordering = ("nombre",)
    list_per_page = 20


# ============================================================
# ADMINISTRACION DE LOTES
# ============================================================

@admin.register(Lote)
class LoteAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "codigo",
        "nombre",
        "estado",
        "fecha_creacion",
    )

    search_fields = (
        "codigo",
        "nombre",
    )

    list_filter = ("estado",)
    ordering = ("codigo",)
    list_per_page = 20


# ============================================================
# ADMINISTRACION DE GANADO
# ============================================================

@admin.register(Ganado)
class GanadoAdmin(admin.ModelAdmin):

    list_display = (
        "codigo",
        "nombre_identificador",
        "raza",
        "sexo",
        "precio",
        "estado",
        "lote_actual",
        "publicado",
    )

    search_fields = (
        "codigo",
        "nombre_identificador",
        "raza__nombre",
    )

    list_filter = (
        "estado",
        "sexo",
        "raza",
        "lote_actual",
        "publicado",
    )

    ordering = ("codigo",)
    list_per_page = 20

    list_select_related = (
        "raza",
        "lote_actual",
    )

    readonly_fields = (
        "lote_actual",
    )

    # ========================================================
    # RUTAS ADMINISTRATIVAS
    # ========================================================

    def get_urls(self):
        urls = super().get_urls()

        rutas_personalizadas = [
            path(
                "movimientos/",
                self.admin_site.admin_view(
                    self.vista_movimientos
                ),
                name="ganado_movimientos",
            ),
        ]

        return rutas_personalizadas + urls

    # ========================================================
    # GESTION DE INGRESOS, TRASLADOS Y SALIDAS
    # ========================================================

    def vista_movimientos(self, request):
        """
        Procesa las operaciones de ingreso, traslado
        y salida de ganado desde Django Admin.
        """

        if not self.has_change_permission(request):
            raise PermissionDenied

        # Preparar los tres formularios.
        form = IngresoGanadoLoteForm()
        formulario_traslado = TrasladoGanadoLoteForm()
        formulario_salida = SalidaGanadoLoteForm()

        if request.method == "POST":

            operacion = request.POST.get("operacion")

            # ------------------------------------------------
            # INGRESO DE GANADO
            # ------------------------------------------------

            if operacion == "ingreso":

                form = IngresoGanadoLoteForm(request.POST)

                if form.is_valid():

                    ganado = form.cleaned_data["ganado"]
                    lote = form.cleaned_data["lote_destino"]

                    try:
                        ingresar_ganado_lote(
                            ganado_id=ganado.pk,
                            lote_id=lote.pk,
                            usuario=request.user,
                        )

                        messages.success(
                            request,
                            "El ganado fue ingresado "
                            "correctamente al lote.",
                        )

                        return redirect(
                            "admin:ganado_movimientos"
                        )

                    except ValidationError as error:
                        form.add_error(None, error)

            # ------------------------------------------------
            # TRASLADO DE GANADO
            # ------------------------------------------------

            elif operacion == "traslado":

                formulario_traslado = TrasladoGanadoLoteForm(
                    request.POST
                )

                if formulario_traslado.is_valid():

                    ganado = formulario_traslado.cleaned_data[
                        "ganado"
                    ]

                    lote = formulario_traslado.cleaned_data[
                        "lote_destino"
                    ]

                    try:
                        trasladar_ganado_lote(
                            ganado_id=ganado.pk,
                            lote_destino_id=lote.pk,
                            usuario=request.user,
                        )

                        messages.success(
                            request,
                            "El ganado fue trasladado "
                            "correctamente al nuevo lote.",
                        )

                        return redirect(
                            "admin:ganado_movimientos"
                        )

                    except ValidationError as error:
                        formulario_traslado.add_error(
                            None,
                            error,
                        )

            # ------------------------------------------------
            # SALIDA DE GANADO
            # ------------------------------------------------

            elif operacion == "salida":

                formulario_salida = SalidaGanadoLoteForm(
                    request.POST
                )

                if formulario_salida.is_valid():

                    ganado = formulario_salida.cleaned_data[
                        "ganado"
                    ]

                    motivo = formulario_salida.cleaned_data[
                        "motivo"
                    ]

                    try:
                        retirar_ganado_lote(
                            ganado_id=ganado.pk,
                            usuario=request.user,
                            motivo=motivo,
                        )

                        messages.success(
                            request,
                            "El ganado fue retirado "
                            "correctamente de su lote.",
                        )

                        return redirect(
                            "admin:ganado_movimientos"
                        )

                    except ValidationError as error:
                        formulario_salida.add_error(
                            None,
                            error,
                        )

            # ------------------------------------------------
            # OPERACION DESCONOCIDA
            # ------------------------------------------------

            else:
                messages.error(
                    request,
                    "La operación solicitada no es válida.",
                )

        # Este bloque debe quedar fuera del POST.
        # Así funciona al abrir y al enviar la página.
        context = {
            **self.admin_site.each_context(request),
            "title": "Movimientos de ganado - BoviMec",
            "form": form,
            "formulario_traslado": formulario_traslado,
            "formulario_salida": formulario_salida,
            "opts": self.model._meta,
        }

        return render(
            request,
            "admin/ganado/movimientos.html",
            context,
        )


# ============================================================
# ADMINISTRACION DE PESAJES
# ============================================================

@admin.register(Pesaje)
class PesajeAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "ganado",
        "peso",
        "fecha_pesaje",
        "observacion",
    )

    search_fields = (
        "ganado__codigo",
        "ganado__nombre_identificador",
    )

    list_filter = ("fecha_pesaje",)

    ordering = (
        "-fecha_pesaje",
        "-id",
    )

    list_select_related = ("ganado",)
    list_per_page = 20


# ============================================================
# HISTORIAL DE MOVIMIENTOS
# ============================================================

@admin.register(MovimientoLote)
class MovimientoLoteAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "ganado",
        "lote_origen",
        "lote_destino",
        "tipo_movimiento",
        "fecha_movimiento",
        "usuario",
    )

    search_fields = (
        "ganado__codigo",
        "ganado__nombre_identificador",
        "lote_origen__codigo",
        "lote_destino__codigo",
    )

    list_filter = (
        "tipo_movimiento",
        "fecha_movimiento",
    )

    ordering = (
        "-fecha_movimiento",
        "-id",
    )

    list_select_related = (
        "ganado",
        "lote_origen",
        "lote_destino",
        "usuario",
    )

    readonly_fields = (
        "ganado",
        "lote_origen",
        "lote_destino",
        "tipo_movimiento",
        "fecha_movimiento",
        "motivo",
        "usuario",
    )

    list_per_page = 20

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

    def has_view_permission(self, request, obj=None):
        return (
            request.user.is_active
            and request.user.is_staff
        )
