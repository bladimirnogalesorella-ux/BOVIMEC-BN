# backend/finanzas/admin.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../backend/finanzas/admin.py)

141 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.contrib import admin ` | Importa ` admin ` desde ` django.contrib `. |
| 3 | ` from django.db.models import Sum ` | Importa ` Sum ` desde ` django.db.models `. |
| 5 | ` from .models import ( ` | Importa ` ProveedorGanado, CompraGanado, DetalleCompraGanado ` desde ` .models `. |
| 6 | ` ProveedorGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5. |
| 7 | ` CompraGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5. |
| 8 | ` DetalleCompraGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5. |
| 9 | ` ) ` | Delimita la estructura de la instrucción de la línea 5. |
| 12 | ` # ========================================== ` | Comentario o separador visual del código. |
| 13 | ` # ADMINISTRACIÓN DE PROVEEDORES ` | Comentario que describe ` ADMINISTRACIÓN DE PROVEEDORES `. |
| 14 | ` # ========================================== ` | Comentario o separador visual del código. |
| 16 | ` @admin.register(ProveedorGanado) ` | Aplica ` admin.register(ProveedorGanado) ` como decorador a ` ProveedorGanadoAdmin `. |
| 17 | ` class ProveedorGanadoAdmin(admin.ModelAdmin): ` | Define la clase ` ProveedorGanadoAdmin ` que hereda de ` admin.ModelAdmin `. |
| 19 | ` list_display = ( ` | Asigna ` ('id', 'nombre', 'numero_documento', 'telefono', 'activo') ` a ` list_display `. |
| 20 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 21 | ` "nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 22 | ` "numero_documento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 23 | ` "telefono", ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 24 | ` "activo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 19. |
| 27 | ` search_fields = ( ` | Asigna ` ('nombre', 'numero_documento', 'telefono') ` a ` search_fields `. |
| 28 | ` "nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 29 | ` "numero_documento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 30 | ` "telefono", ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 31 | ` ) ` | Delimita la estructura de la instrucción de la línea 27. |
| 33 | ` list_filter = ("activo",) ` | Asigna ` ('activo',) ` a ` list_filter `. |
| 36 | ` # ========================================== ` | Comentario o separador visual del código. |
| 37 | ` # DETALLES DE COMPRA ` | Comentario que describe ` DETALLES DE COMPRA `. |
| 38 | ` # ========================================== ` | Comentario o separador visual del código. |
| 40 | ` class DetalleCompraGanadoInline(admin.TabularInline): ` | Define la clase ` DetalleCompraGanadoInline ` que hereda de ` admin.TabularInline `. |
| 42 | ` model = DetalleCompraGanado ` | Asigna ` DetalleCompraGanado ` a ` model `. |
| 44 | ` extra = 1 ` | Asigna ` 1 ` a ` extra `. |
| 46 | ` raw_id_fields = ("ganado",) ` | Asigna ` ('ganado',) ` a ` raw_id_fields `. |
| 48 | ` fields = ( ` | Asigna ` ('ganado', 'precio_compra') ` a ` fields `. |
| 49 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 50 | ` "precio_compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 48. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 48. |
| 54 | ` # ========================================== ` | Comentario o separador visual del código. |
| 55 | ` # ADMINISTRACIÓN DE COMPRAS ` | Comentario que describe ` ADMINISTRACIÓN DE COMPRAS `. |
| 56 | ` # ========================================== ` | Comentario o separador visual del código. |
| 58 | ` @admin.register(CompraGanado) ` | Aplica ` admin.register(CompraGanado) ` como decorador a ` CompraGanadoAdmin `. |
| 59 | ` class CompraGanadoAdmin(admin.ModelAdmin): ` | Define la clase ` CompraGanadoAdmin ` que hereda de ` admin.ModelAdmin `. |
| 61 | ` list_display = ( ` | Asigna ` ('id', 'fecha_compra', 'proveedor', 'mostrar_total') ` a ` list_display `. |
| 62 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 63 | ` "fecha_compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 64 | ` "proveedor", ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 65 | ` "mostrar_total", ` | Aporta un valor o parte de la instrucción iniciada en la línea 61. |
| 66 | ` ) ` | Delimita la estructura de la instrucción de la línea 61. |
| 68 | ` list_filter = ( ` | Asigna ` ('fecha_compra',) ` a ` list_filter `. |
| 69 | ` "fecha_compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 68. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 68. |
| 72 | ` search_fields = ( ` | Asigna ` ('proveedor__nombre', 'proveedor__numero_documento') ` a ` search_fields `. |
| 73 | ` "proveedor__nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 74 | ` "proveedor__numero_documento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 72. |
| 75 | ` ) ` | Delimita la estructura de la instrucción de la línea 72. |
| 77 | ` inlines = [ ` | Asigna ` [DetalleCompraGanadoInline] ` a ` inlines `. |
| 78 | ` DetalleCompraGanadoInline ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 79 | ` ] ` | Delimita la estructura de la instrucción de la línea 77. |
| 81 | ` def get_queryset(self, request): ` | Define la función ` get_queryset ` con los parámetros ` self, request `. |
| 82 | ` return ( ` | Devuelve el resultado de ` super().get_queryset(request).select_related('proveedor').annotate ` al llamador. |
| 83 | ` super() ` | Invoca ` super ` con los argumentos indicados. |
| 84 | ` .get_queryset(request) ` | Invoca ` .get_queryset ` con los argumentos indicados. |
| 85 | ` .select_related("proveedor") ` | Incluye relaciones en la misma consulta. |
| 86 | ` .annotate( ` | Añade un cálculo a cada resultado. |
| 87 | ` total_calculado=Sum( ` | Asigna o pasa ` Sum( ` al nombre ` total_calculado `. |
| 88 | ` "detalles__precio_compra" ` | Aporta un valor o parte de la instrucción iniciada en la línea 82. |
| 89 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 91 | ` ) ` | Delimita la estructura de la instrucción de la línea 82. |
| 93 | ` @admin.display(description="Total (Bs)") ` | Aplica ` admin.display(description='Total (Bs)') ` como decorador a ` mostrar_total `. |
| 94 | ` def mostrar_total(self, obj): ` | Define la función ` mostrar_total ` con los parámetros ` self, obj `. |
| 96 | ` total = obj.total_calculado or 0 ` | Asigna ` obj.total_calculado or 0 ` a ` total `. |
| 98 | ` return f"{total:.2f}" ` | Devuelve ` f'{total:.2f}' ` al llamador. |
| 101 | ` # ========================================== ` | Comentario o separador visual del código. |
| 102 | ` # ADMINISTRACIÓN DE DETALLES ` | Comentario que describe ` ADMINISTRACIÓN DE DETALLES `. |
| 103 | ` # ========================================== ` | Comentario o separador visual del código. |
| 105 | ` @admin.register(DetalleCompraGanado) ` | Aplica ` admin.register(DetalleCompraGanado) ` como decorador a ` DetalleCompraGanadoAdmin `. |
| 106 | ` class DetalleCompraGanadoAdmin(admin.ModelAdmin): ` | Define la clase ` DetalleCompraGanadoAdmin ` que hereda de ` admin.ModelAdmin `. |
| 108 | ` list_display = ( ` | Asigna ` ('id', 'compra', 'ganado', 'precio_compra') ` a ` list_display `. |
| 109 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 110 | ` "compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 111 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 112 | ` "precio_compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 113 | ` ) ` | Delimita la estructura de la instrucción de la línea 108. |
| 115 | ` search_fields = ( ` | Asigna ` ('ganado__codigo', 'compra__proveedor__nombre') ` a ` search_fields `. |
| 116 | ` "ganado__codigo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 117 | ` "compra__proveedor__nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 115. |
| 120 | ` raw_id_fields = ( ` | Asigna ` ('compra', 'ganado') ` a ` raw_id_fields `. |
| 121 | ` "compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 122 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 120. |
| 123 | ` ) ` | Delimita la estructura de la instrucción de la línea 120. |
| 125 | ` # ========================================== ` | Comentario o separador visual del código. |
| 126 | ` # ADMINISTRACIÓN DE GASTOS OPERATIVOS ` | Comentario que describe ` ADMINISTRACIÓN DE GASTOS OPERATIVOS `. |
| 127 | ` # ========================================== ` | Comentario o separador visual del código. |
| 129 | ` from .modelos_gastos import ( ` | Importa ` CategoriaGasto, GastoOperativo ` desde ` .modelos_gastos `. |
| 130 | ` CategoriaGasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 131 | ` GastoOperativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 129. |
| 132 | ` ) ` | Delimita la estructura de la instrucción de la línea 129. |
| 135 | ` @admin.register(CategoriaGasto) ` | Aplica ` admin.register(CategoriaGasto) ` como decorador a ` CategoriaGastoAdmin `. |
| 136 | ` class CategoriaGastoAdmin(admin.ModelAdmin): ` | Define la clase ` CategoriaGastoAdmin ` que hereda de ` admin.ModelAdmin `. |
| 138 | ` list_display = ( ` | Asigna ` ('id', 'nombre', 'activo') ` a ` list_display `. |
| 139 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 140 | ` "nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 141 | ` "activo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 142 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 144 | ` search_fields = ( ` | Asigna ` ('nombre',) ` a ` search_fields `. |
| 145 | ` "nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 144. |
| 146 | ` ) ` | Delimita la estructura de la instrucción de la línea 144. |
| 148 | ` list_filter = ( ` | Asigna ` ('activo',) ` a ` list_filter `. |
| 149 | ` "activo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 148. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 148. |
| 153 | ` @admin.register(GastoOperativo) ` | Aplica ` admin.register(GastoOperativo) ` como decorador a ` GastoOperativoAdmin `. |
| 154 | ` class GastoOperativoAdmin(admin.ModelAdmin): ` | Define la clase ` GastoOperativoAdmin ` que hereda de ` admin.ModelAdmin `. |
| 156 | ` list_display = ( ` | Asigna ` ('id', 'fecha_gasto', 'categoria', 'concepto', 'monto') ` a ` list_display `. |
| 157 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 158 | ` "fecha_gasto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 159 | ` "categoria", ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 160 | ` "concepto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 161 | ` "monto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 156. |
| 162 | ` ) ` | Delimita la estructura de la instrucción de la línea 156. |
| 164 | ` list_filter = ( ` | Asigna ` ('categoria', 'fecha_gasto') ` a ` list_filter `. |
| 165 | ` "categoria", ` | Aporta un valor o parte de la instrucción iniciada en la línea 164. |
| 166 | ` "fecha_gasto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 164. |
| 167 | ` ) ` | Delimita la estructura de la instrucción de la línea 164. |
| 169 | ` search_fields = ( ` | Asigna ` ('concepto', 'descripcion') ` a ` search_fields `. |
| 170 | ` "concepto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 171 | ` "descripcion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 172 | ` ) ` | Delimita la estructura de la instrucción de la línea 169. |
| 174 | ` list_select_related = ( ` | Asigna ` ('categoria',) ` a ` list_select_related `. |
| 175 | ` "categoria", ` | Aporta un valor o parte de la instrucción iniciada en la línea 174. |
| 176 | ` ) ` | Delimita la estructura de la instrucción de la línea 174. |
| 177 | ` def get_readonly_fields(self, request, obj=None): ` | Define la función ` get_readonly_fields ` con los parámetros ` self, request, obj `. |
| 178 | ` if obj is not None: ` | Ejecuta esta rama si se cumple ` obj is not None `. |
| 179 | ` return ( ` | Devuelve ` ('categoria', 'fecha_gasto', 'concepto', 'descripcion', 'monto') ` al llamador. |
| 180 | ` "categoria", ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 181 | ` "fecha_gasto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 182 | ` "concepto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 183 | ` "descripcion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 184 | ` "monto", ` | Aporta un valor o parte de la instrucción iniciada en la línea 179. |
| 185 | ` ) ` | Delimita la estructura de la instrucción de la línea 179. |
| 187 | ` return () ` | Devuelve ` () ` al llamador. |
