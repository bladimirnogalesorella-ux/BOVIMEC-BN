# backend/comercial/admin.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../backend/comercial/admin.py)

55 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.contrib import admin ` | Importa ` admin ` desde ` django.contrib `. |
| 4 | ` from .models import ( ` | Importa ` SolicitudCompra, DetalleSolicitud ` desde ` .models `. |
| 5 | ` SolicitudCompra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4. |
| 6 | ` DetalleSolicitud, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4. |
| 7 | ` ) ` | Delimita la estructura de la instrucción de la línea 4. |
| 10 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 11 | ` # DETALLES DE SOLICITUDES DE COMPRA ` | Comentario que describe ` DETALLES DE SOLICITUDES DE COMPRA `. |
| 12 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 14 | ` class DetalleSolicitudInline(admin.TabularInline): ` | Define la clase ` DetalleSolicitudInline ` que hereda de ` admin.TabularInline `. |
| 15 | ` model = DetalleSolicitud ` | Asigna ` DetalleSolicitud ` a ` model `. |
| 17 | ` extra = 1 ` | Asigna ` 1 ` a ` extra `. |
| 19 | ` autocomplete_fields = ( ` | Asigna ` ('ganado',) ` a ` autocomplete_fields `. |
| 20 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 19. |
| 23 | ` verbose_name = "Animal solicitado" ` | Asigna ` 'Animal solicitado' ` a ` verbose_name `. |
| 24 | ` verbose_name_plural = "Animales solicitados" ` | Asigna ` 'Animales solicitados' ` a ` verbose_name_plural `. |
| 27 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 28 | ` # ADMINISTRACION DE SOLICITUDES DE COMPRA ` | Comentario que describe ` ADMINISTRACION DE SOLICITUDES DE COMPRA `. |
| 29 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 31 | ` @admin.register(SolicitudCompra) ` | Aplica ` admin.register(SolicitudCompra) ` como decorador a ` SolicitudCompraAdmin `. |
| 32 | ` class SolicitudCompraAdmin(admin.ModelAdmin): ` | Define la clase ` SolicitudCompraAdmin ` que hereda de ` admin.ModelAdmin `. |
| 34 | ` list_display = ( ` | Asigna ` ('id', 'comprador', 'fecha', 'estado', 'observacion') ` a ` list_display `. |
| 35 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` "comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 37 | ` "fecha", ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 38 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 39 | ` "observacion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 40 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 42 | ` list_display_links = ( ` | Asigna ` ('id', 'comprador') ` a ` list_display_links `. |
| 43 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 44 | ` "comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 45 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 47 | ` search_fields = ( ` | Asigna ` ('comprador__nombres', 'comprador__apellidos', 'comprador__ci_nit') ` a ` search_fields `. |
| 48 | ` "comprador__nombres", ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 49 | ` "comprador__apellidos", ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 50 | ` "comprador__ci_nit", ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 47. |
| 53 | ` list_filter = ( ` | Asigna ` ('estado', 'fecha') ` a ` list_filter `. |
| 54 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 55 | ` "fecha", ` | Aporta un valor o parte de la instrucción iniciada en la línea 53. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 53. |
| 58 | ` ordering = ( ` | Asigna ` ('-fecha', '-id') ` a ` ordering `. |
| 59 | ` "-fecha", ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 60 | ` "-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 61 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 63 | ` list_select_related = ( ` | Asigna ` ('comprador',) ` a ` list_select_related `. |
| 64 | ` "comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 63. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 63. |
| 67 | ` readonly_fields = ( ` | Asigna ` ('fecha',) ` a ` readonly_fields `. |
| 68 | ` "fecha", ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 71 | ` inlines = ( ` | Asigna ` (DetalleSolicitudInline,) ` a ` inlines `. |
| 72 | ` DetalleSolicitudInline, ` | Aporta un valor o parte de la instrucción iniciada en la línea 71. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 71. |
| 75 | ` list_per_page = 20 ` | Asigna ` 20 ` a ` list_per_page `. |
