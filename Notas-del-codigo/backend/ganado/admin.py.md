# backend/ganado/admin.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/admin.py)

316 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.contrib import admin, messages ` | Importa ` admin, messages ` desde ` django.contrib `. |
| 3 | ` from django.core.exceptions import PermissionDenied, ValidationError ` | Importa ` PermissionDenied, ValidationError ` desde ` django.core.exceptions `. |
| 4 | ` from django.shortcuts import redirect, render ` | Importa ` redirect, render ` desde ` django.shortcuts `. |
| 5 | ` from django.urls import path ` | Importa ` path ` desde ` django.urls `. |
| 7 | ` from .models import ( ` | Importa ` Raza, Lote, Ganado, Pesaje, MovimientoLote ` desde ` .models `. |
| 8 | ` Raza, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 11 | ` Pesaje, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 12 | ` MovimientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 13 | ` ) ` | Delimita la estructura de la instrucción de la línea 7. |
| 15 | ` from .forms import ( ` | Importa ` IngresoGanadoLoteForm, TrasladoGanadoLoteForm, SalidaGanadoLoteForm ` desde ` .forms `. |
| 16 | ` IngresoGanadoLoteForm, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` TrasladoGanadoLoteForm, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 18 | ` SalidaGanadoLoteForm, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 21 | ` from .services import ( ` | Importa ` ingresar_ganado_lote, trasladar_ganado_lote, retirar_ganado_lote ` desde ` .services `. |
| 22 | ` ingresar_ganado_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 23 | ` trasladar_ganado_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 24 | ` retirar_ganado_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 21. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 21. |
| 28 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 29 | ` # ADMINISTRACION DE RAZAS ` | Comentario que describe ` ADMINISTRACION DE RAZAS `. |
| 30 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 32 | ` @admin.register(Raza) ` | Aplica ` admin.register(Raza) ` como decorador a ` RazaAdmin `. |
| 33 | ` class RazaAdmin(admin.ModelAdmin): ` | Define la clase ` RazaAdmin ` que hereda de ` admin.ModelAdmin `. |
| 35 | ` list_display = ( ` | Asigna ` ('id', 'nombre', 'activo') ` a ` list_display `. |
| 36 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 37 | ` "nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 38 | ` "activo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 35. |
| 39 | ` ) ` | Delimita la estructura de la instrucción de la línea 35. |
| 41 | ` list_display_links = ( ` | Asigna ` ('id', 'nombre') ` a ` list_display_links `. |
| 42 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 43 | ` "nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 44 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 46 | ` search_fields = ("nombre",) ` | Asigna ` ('nombre',) ` a ` search_fields `. |
| 47 | ` list_filter = ("activo",) ` | Asigna ` ('activo',) ` a ` list_filter `. |
| 48 | ` ordering = ("nombre",) ` | Asigna ` ('nombre',) ` a ` ordering `. |
| 49 | ` list_per_page = 20 ` | Asigna ` 20 ` a ` list_per_page `. |
| 52 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 53 | ` # ADMINISTRACION DE LOTES ` | Comentario que describe ` ADMINISTRACION DE LOTES `. |
| 54 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 56 | ` @admin.register(Lote) ` | Aplica ` admin.register(Lote) ` como decorador a ` LoteAdmin `. |
| 57 | ` class LoteAdmin(admin.ModelAdmin): ` | Define la clase ` LoteAdmin ` que hereda de ` admin.ModelAdmin `. |
| 59 | ` list_display = ( ` | Asigna ` ('id', 'codigo', 'nombre', 'estado', 'fecha_creacion') ` a ` list_display `. |
| 60 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 61 | ` "codigo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 62 | ` "nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 63 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 64 | ` "fecha_creacion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 59. |
| 65 | ` ) ` | Delimita la estructura de la instrucción de la línea 59. |
| 67 | ` search_fields = ( ` | Asigna ` ('codigo', 'nombre') ` a ` search_fields `. |
| 68 | ` "codigo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 69 | ` "nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 72 | ` list_filter = ("estado",) ` | Asigna ` ('estado',) ` a ` list_filter `. |
| 73 | ` ordering = ("codigo",) ` | Asigna ` ('codigo',) ` a ` ordering `. |
| 74 | ` list_per_page = 20 ` | Asigna ` 20 ` a ` list_per_page `. |
| 77 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 78 | ` # ADMINISTRACION DE GANADO ` | Comentario que describe ` ADMINISTRACION DE GANADO `. |
| 79 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 81 | ` @admin.register(Ganado) ` | Aplica ` admin.register(Ganado) ` como decorador a ` GanadoAdmin `. |
| 82 | ` class GanadoAdmin(admin.ModelAdmin): ` | Define la clase ` GanadoAdmin ` que hereda de ` admin.ModelAdmin `. |
| 84 | ` list_display = ( ` | Asigna ` ('codigo', 'nombre_identificador', 'raza', 'sexo', 'precio', 'estado', 'lote_actual', 'publicado') ` a ` list_display `. |
| 85 | ` "codigo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` "nombre_identificador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 87 | ` "raza", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 88 | ` "sexo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 89 | ` "precio", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 90 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 91 | ` "lote_actual", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 92 | ` "publicado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 93 | ` ) ` | Delimita la estructura de la instrucción de la línea 84. |
| 95 | ` search_fields = ( ` | Asigna ` ('codigo', 'nombre_identificador', 'raza__nombre') ` a ` search_fields `. |
| 96 | ` "codigo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 97 | ` "nombre_identificador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 98 | ` "raza__nombre", ` | Aporta un valor o parte de la instrucción iniciada en la línea 95. |
| 99 | ` ) ` | Delimita la estructura de la instrucción de la línea 95. |
| 101 | ` list_filter = ( ` | Asigna ` ('estado', 'sexo', 'raza', 'lote_actual', 'publicado') ` a ` list_filter `. |
| 102 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 103 | ` "sexo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 104 | ` "raza", ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 105 | ` "lote_actual", ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 106 | ` "publicado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 101. |
| 109 | ` ordering = ("codigo",) ` | Asigna ` ('codigo',) ` a ` ordering `. |
| 110 | ` list_per_page = 20 ` | Asigna ` 20 ` a ` list_per_page `. |
| 112 | ` list_select_related = ( ` | Asigna ` ('raza', 'lote_actual') ` a ` list_select_related `. |
| 113 | ` "raza", ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 114 | ` "lote_actual", ` | Aporta un valor o parte de la instrucción iniciada en la línea 112. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 112. |
| 117 | ` readonly_fields = ( ` | Asigna ` ('lote_actual',) ` a ` readonly_fields `. |
| 118 | ` "lote_actual", ` | Aporta un valor o parte de la instrucción iniciada en la línea 117. |
| 119 | ` ) ` | Delimita la estructura de la instrucción de la línea 117. |
| 121 | ` # ======================================================== ` | Comentario o separador visual del código. |
| 122 | ` # RUTAS ADMINISTRATIVAS ` | Comentario que describe ` RUTAS ADMINISTRATIVAS `. |
| 123 | ` # ======================================================== ` | Comentario o separador visual del código. |
| 125 | ` def get_urls(self): ` | Define la función ` get_urls ` con los parámetros ` self `. |
| 126 | ` urls = super().get_urls() ` | Asigna ` super().get_urls() ` a ` urls `. |
| 128 | ` rutas_personalizadas = [ ` | Asigna ` [path('movimientos/', self.admin_site.admin_view(self.vista_movimientos), name='ganado_movimientos')] ` a ` rutas_personalizadas `. |
| 129 | ` path( ` | Invoca ` path ` con los argumentos indicados. |
| 130 | ` "movimientos/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 131 | ` self.admin_site.admin_view( ` | Invoca ` self.admin_site.admin_view ` con los argumentos indicados. |
| 132 | ` self.vista_movimientos ` | Aporta un valor o parte de la instrucción iniciada en la línea 128. |
| 133 | ` ), ` | Delimita la estructura de la instrucción de la línea 128. |
| 134 | ` name="ganado_movimientos", ` | Asigna o pasa ` "ganado_movimientos" ` al nombre ` name `. |
| 135 | ` ), ` | Delimita la estructura de la instrucción de la línea 128. |
| 136 | ` ] ` | Delimita la estructura de la instrucción de la línea 128. |
| 138 | ` return rutas_personalizadas + urls ` | Devuelve ` rutas_personalizadas + urls ` al llamador. |
| 140 | ` # ======================================================== ` | Comentario o separador visual del código. |
| 141 | ` # GESTION DE INGRESOS, TRASLADOS Y SALIDAS ` | Comentario que describe ` GESTION DE INGRESOS, TRASLADOS Y SALIDAS `. |
| 142 | ` # ======================================================== ` | Comentario o separador visual del código. |
| 144 | ` def vista_movimientos(self, request): ` | Define la función ` vista_movimientos ` con los parámetros ` self, request `. |
| 145 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 146 | ` Procesa las operaciones de ingreso, traslado ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 147 | ` y salida de ganado desde Django Admin. ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 148 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 145. |
| 150 | ` if not self.has_change_permission(request): ` | Ejecuta esta rama si se cumple ` not self.has_change_permission(request) `. |
| 151 | ` raise PermissionDenied ` | Lanza la excepción ` PermissionDenied `. |
| 153 | ` # Preparar los tres formularios. ` | Comentario que describe ` Preparar los tres formularios. `. |
| 154 | ` form = IngresoGanadoLoteForm() ` | Asigna ` IngresoGanadoLoteForm() ` a ` form `. |
| 155 | ` formulario_traslado = TrasladoGanadoLoteForm() ` | Asigna ` TrasladoGanadoLoteForm() ` a ` formulario_traslado `. |
| 156 | ` formulario_salida = SalidaGanadoLoteForm() ` | Asigna ` SalidaGanadoLoteForm() ` a ` formulario_salida `. |
| 158 | ` if request.method == "POST": ` | Ejecuta esta rama si se cumple ` request.method == 'POST' `. |
| 160 | ` operacion = request.POST.get("operacion") ` | Asigna ` request.POST.get('operacion') ` a ` operacion `. |
| 162 | ` # ------------------------------------------------ ` | Comentario o separador visual del código. |
| 163 | ` # INGRESO DE GANADO ` | Comentario que describe ` INGRESO DE GANADO `. |
| 164 | ` # ------------------------------------------------ ` | Comentario o separador visual del código. |
| 166 | ` if operacion == "ingreso": ` | Ejecuta esta rama si se cumple ` operacion == 'ingreso' `. |
| 168 | ` form = IngresoGanadoLoteForm(request.POST) ` | Asigna ` IngresoGanadoLoteForm(request.POST) ` a ` form `. |
| 170 | ` if form.is_valid(): ` | Ejecuta esta rama si se cumple ` form.is_valid() `. |
| 172 | ` ganado = form.cleaned_data["ganado"] ` | Asigna ` form.cleaned_data['ganado'] ` a ` ganado `. |
| 173 | ` lote = form.cleaned_data["lote_destino"] ` | Asigna ` form.cleaned_data['lote_destino'] ` a ` lote `. |
| 175 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 176 | ` ingresar_ganado_lote( ` | Invoca ` ingresar_ganado_lote ` con los argumentos indicados. |
| 177 | ` ganado_id=ganado.pk, ` | Asigna o pasa ` ganado.pk ` al nombre ` ganado_id `. |
| 178 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 179 | ` usuario=request.user, ` | Asigna o pasa ` request.user ` al nombre ` usuario `. |
| 180 | ` ) ` | Delimita la estructura de la instrucción de la línea 176. |
| 182 | ` messages.success( ` | Invoca ` messages.success ` con los argumentos indicados. |
| 183 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 184 | ` "El ganado fue ingresado " ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 185 | ` "correctamente al lote.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 182. |
| 186 | ` ) ` | Delimita la estructura de la instrucción de la línea 182. |
| 188 | ` return redirect( ` | Devuelve el resultado de ` redirect ` al llamador. |
| 189 | ` "admin:ganado_movimientos" ` | Especifica el valor o tipo de ` admin ` mediante ` ganado_movimientos" `. |
| 190 | ` ) ` | Delimita la estructura de la instrucción de la línea 188. |
| 192 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 193 | ` form.add_error(None, error) ` | Invoca ` form.add_error ` con los argumentos indicados. |
| 195 | ` # ------------------------------------------------ ` | Comentario o separador visual del código. |
| 196 | ` # TRASLADO DE GANADO ` | Comentario que describe ` TRASLADO DE GANADO `. |
| 197 | ` # ------------------------------------------------ ` | Comentario o separador visual del código. |
| 199 | ` elif operacion == "traslado": ` | Ejecuta esta rama si se cumple ` operacion == 'traslado' `. |
| 201 | ` formulario_traslado = TrasladoGanadoLoteForm( ` | Asigna el resultado de ` TrasladoGanadoLoteForm ` a ` formulario_traslado `. |
| 202 | ` request.POST ` | Aporta un valor o parte de la instrucción iniciada en la línea 201. |
| 203 | ` ) ` | Delimita la estructura de la instrucción de la línea 201. |
| 205 | ` if formulario_traslado.is_valid(): ` | Ejecuta esta rama si se cumple ` formulario_traslado.is_valid() `. |
| 207 | ` ganado = formulario_traslado.cleaned_data[ ` | Asigna ` formulario_traslado.cleaned_data['ganado'] ` a ` ganado `. |
| 208 | ` "ganado" ` | Aporta un valor o parte de la instrucción iniciada en la línea 207. |
| 209 | ` ] ` | Delimita la estructura de la instrucción de la línea 207. |
| 211 | ` lote = formulario_traslado.cleaned_data[ ` | Asigna ` formulario_traslado.cleaned_data['lote_destino'] ` a ` lote `. |
| 212 | ` "lote_destino" ` | Aporta un valor o parte de la instrucción iniciada en la línea 211. |
| 213 | ` ] ` | Delimita la estructura de la instrucción de la línea 211. |
| 215 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 216 | ` trasladar_ganado_lote( ` | Invoca ` trasladar_ganado_lote ` con los argumentos indicados. |
| 217 | ` ganado_id=ganado.pk, ` | Asigna o pasa ` ganado.pk ` al nombre ` ganado_id `. |
| 218 | ` lote_destino_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_destino_id `. |
| 219 | ` usuario=request.user, ` | Asigna o pasa ` request.user ` al nombre ` usuario `. |
| 220 | ` ) ` | Delimita la estructura de la instrucción de la línea 216. |
| 222 | ` messages.success( ` | Invoca ` messages.success ` con los argumentos indicados. |
| 223 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 222. |
| 224 | ` "El ganado fue trasladado " ` | Aporta un valor o parte de la instrucción iniciada en la línea 222. |
| 225 | ` "correctamente al nuevo lote.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 222. |
| 226 | ` ) ` | Delimita la estructura de la instrucción de la línea 222. |
| 228 | ` return redirect( ` | Devuelve el resultado de ` redirect ` al llamador. |
| 229 | ` "admin:ganado_movimientos" ` | Especifica el valor o tipo de ` admin ` mediante ` ganado_movimientos" `. |
| 230 | ` ) ` | Delimita la estructura de la instrucción de la línea 228. |
| 232 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 233 | ` formulario_traslado.add_error( ` | Invoca ` formulario_traslado.add_error ` con los argumentos indicados. |
| 234 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 233. |
| 235 | ` error, ` | Aporta un valor o parte de la instrucción iniciada en la línea 233. |
| 236 | ` ) ` | Delimita la estructura de la instrucción de la línea 233. |
| 238 | ` # ------------------------------------------------ ` | Comentario o separador visual del código. |
| 239 | ` # SALIDA DE GANADO ` | Comentario que describe ` SALIDA DE GANADO `. |
| 240 | ` # ------------------------------------------------ ` | Comentario o separador visual del código. |
| 242 | ` elif operacion == "salida": ` | Ejecuta esta rama si se cumple ` operacion == 'salida' `. |
| 244 | ` formulario_salida = SalidaGanadoLoteForm( ` | Asigna el resultado de ` SalidaGanadoLoteForm ` a ` formulario_salida `. |
| 245 | ` request.POST ` | Aporta un valor o parte de la instrucción iniciada en la línea 244. |
| 246 | ` ) ` | Delimita la estructura de la instrucción de la línea 244. |
| 248 | ` if formulario_salida.is_valid(): ` | Ejecuta esta rama si se cumple ` formulario_salida.is_valid() `. |
| 250 | ` ganado = formulario_salida.cleaned_data[ ` | Asigna ` formulario_salida.cleaned_data['ganado'] ` a ` ganado `. |
| 251 | ` "ganado" ` | Aporta un valor o parte de la instrucción iniciada en la línea 250. |
| 252 | ` ] ` | Delimita la estructura de la instrucción de la línea 250. |
| 254 | ` motivo = formulario_salida.cleaned_data[ ` | Asigna ` formulario_salida.cleaned_data['motivo'] ` a ` motivo `. |
| 255 | ` "motivo" ` | Aporta un valor o parte de la instrucción iniciada en la línea 254. |
| 256 | ` ] ` | Delimita la estructura de la instrucción de la línea 254. |
| 258 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 259 | ` retirar_ganado_lote( ` | Invoca ` retirar_ganado_lote ` con los argumentos indicados. |
| 260 | ` ganado_id=ganado.pk, ` | Asigna o pasa ` ganado.pk ` al nombre ` ganado_id `. |
| 261 | ` usuario=request.user, ` | Asigna o pasa ` request.user ` al nombre ` usuario `. |
| 262 | ` motivo=motivo, ` | Asigna o pasa ` motivo ` al nombre ` motivo `. |
| 263 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 265 | ` messages.success( ` | Invoca ` messages.success ` con los argumentos indicados. |
| 266 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 267 | ` "El ganado fue retirado " ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 268 | ` "correctamente de su lote.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 265. |
| 269 | ` ) ` | Delimita la estructura de la instrucción de la línea 265. |
| 271 | ` return redirect( ` | Devuelve el resultado de ` redirect ` al llamador. |
| 272 | ` "admin:ganado_movimientos" ` | Especifica el valor o tipo de ` admin ` mediante ` ganado_movimientos" `. |
| 273 | ` ) ` | Delimita la estructura de la instrucción de la línea 271. |
| 275 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 276 | ` formulario_salida.add_error( ` | Invoca ` formulario_salida.add_error ` con los argumentos indicados. |
| 277 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 278 | ` error, ` | Aporta un valor o parte de la instrucción iniciada en la línea 276. |
| 279 | ` ) ` | Delimita la estructura de la instrucción de la línea 276. |
| 281 | ` # ------------------------------------------------ ` | Comentario o separador visual del código. |
| 282 | ` # OPERACION DESCONOCIDA ` | Comentario que describe ` OPERACION DESCONOCIDA `. |
| 283 | ` # ------------------------------------------------ ` | Comentario o separador visual del código. |
| 285 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 286 | ` messages.error( ` | Invoca ` messages.error ` con los argumentos indicados. |
| 287 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 288 | ` "La operación solicitada no es válida.", ` | Aporta un valor o parte de la instrucción iniciada en la línea 286. |
| 289 | ` ) ` | Delimita la estructura de la instrucción de la línea 286. |
| 291 | ` # Este bloque debe quedar fuera del POST. ` | Comentario que describe ` Este bloque debe quedar fuera del POST. `. |
| 292 | ` # Así funciona al abrir y al enviar la página. ` | Comentario que describe ` Así funciona al abrir y al enviar la página. `. |
| 293 | ` context = { ` | Asigna ` {**self.admin_site.each_context(request), 'title': 'Movimientos de ganado - BoviMec', 'form': form, 'formulario_traslado': formulario_… ` a ` context `. |
| 294 | ` **self.admin_site.each_context(request), ` | Invoca ` self.admin_site.each_context ` con los argumentos indicados. |
| 295 | ` "title": "Movimientos de ganado - BoviMec", ` | Especifica el valor o tipo de ` title ` mediante ` "Movimientos de ganado - BoviMec" `. |
| 296 | ` "form": form, ` | Especifica el valor o tipo de ` form ` mediante ` form `. |
| 297 | ` "formulario_traslado": formulario_traslado, ` | Especifica el valor o tipo de ` formulario_traslado ` mediante ` formulario_traslado `. |
| 298 | ` "formulario_salida": formulario_salida, ` | Especifica el valor o tipo de ` formulario_salida ` mediante ` formulario_salida `. |
| 299 | ` "opts": self.model._meta, ` | Especifica el valor o tipo de ` opts ` mediante ` self.model._meta `. |
| 300 | ` } ` | Delimita la estructura de la instrucción de la línea 293. |
| 302 | ` return render( ` | Devuelve el resultado de ` render ` al llamador. |
| 303 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 302. |
| 304 | ` "admin/ganado/movimientos.html", ` | Aporta un valor o parte de la instrucción iniciada en la línea 302. |
| 305 | ` context, ` | Aporta un valor o parte de la instrucción iniciada en la línea 302. |
| 306 | ` ) ` | Delimita la estructura de la instrucción de la línea 302. |
| 309 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 310 | ` # ADMINISTRACION DE PESAJES ` | Comentario que describe ` ADMINISTRACION DE PESAJES `. |
| 311 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 313 | ` @admin.register(Pesaje) ` | Aplica ` admin.register(Pesaje) ` como decorador a ` PesajeAdmin `. |
| 314 | ` class PesajeAdmin(admin.ModelAdmin): ` | Define la clase ` PesajeAdmin ` que hereda de ` admin.ModelAdmin `. |
| 316 | ` list_display = ( ` | Asigna ` ('id', 'ganado', 'peso', 'fecha_pesaje', 'observacion') ` a ` list_display `. |
| 317 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 318 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 319 | ` "peso", ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 320 | ` "fecha_pesaje", ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 321 | ` "observacion", ` | Aporta un valor o parte de la instrucción iniciada en la línea 316. |
| 322 | ` ) ` | Delimita la estructura de la instrucción de la línea 316. |
| 324 | ` search_fields = ( ` | Asigna ` ('ganado__codigo', 'ganado__nombre_identificador') ` a ` search_fields `. |
| 325 | ` "ganado__codigo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 324. |
| 326 | ` "ganado__nombre_identificador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 324. |
| 327 | ` ) ` | Delimita la estructura de la instrucción de la línea 324. |
| 329 | ` list_filter = ("fecha_pesaje",) ` | Asigna ` ('fecha_pesaje',) ` a ` list_filter `. |
| 331 | ` ordering = ( ` | Asigna ` ('-fecha_pesaje', '-id') ` a ` ordering `. |
| 332 | ` "-fecha_pesaje", ` | Aporta un valor o parte de la instrucción iniciada en la línea 331. |
| 333 | ` "-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 331. |
| 334 | ` ) ` | Delimita la estructura de la instrucción de la línea 331. |
| 336 | ` list_select_related = ("ganado",) ` | Asigna ` ('ganado',) ` a ` list_select_related `. |
| 337 | ` list_per_page = 20 ` | Asigna ` 20 ` a ` list_per_page `. |
| 340 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 341 | ` # HISTORIAL DE MOVIMIENTOS ` | Comentario que describe ` HISTORIAL DE MOVIMIENTOS `. |
| 342 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 344 | ` @admin.register(MovimientoLote) ` | Aplica ` admin.register(MovimientoLote) ` como decorador a ` MovimientoLoteAdmin `. |
| 345 | ` class MovimientoLoteAdmin(admin.ModelAdmin): ` | Define la clase ` MovimientoLoteAdmin ` que hereda de ` admin.ModelAdmin `. |
| 347 | ` list_display = ( ` | Asigna ` ('id', 'ganado', 'lote_origen', 'lote_destino', 'tipo_movimiento', 'fecha_movimiento', 'usuario') ` a ` list_display `. |
| 348 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 347. |
| 349 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 347. |
| 350 | ` "lote_origen", ` | Aporta un valor o parte de la instrucción iniciada en la línea 347. |
| 351 | ` "lote_destino", ` | Aporta un valor o parte de la instrucción iniciada en la línea 347. |
| 352 | ` "tipo_movimiento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 347. |
| 353 | ` "fecha_movimiento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 347. |
| 354 | ` "usuario", ` | Aporta un valor o parte de la instrucción iniciada en la línea 347. |
| 355 | ` ) ` | Delimita la estructura de la instrucción de la línea 347. |
| 357 | ` search_fields = ( ` | Asigna ` ('ganado__codigo', 'ganado__nombre_identificador', 'lote_origen__codigo', 'lote_destino__codigo') ` a ` search_fields `. |
| 358 | ` "ganado__codigo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 357. |
| 359 | ` "ganado__nombre_identificador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 357. |
| 360 | ` "lote_origen__codigo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 357. |
| 361 | ` "lote_destino__codigo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 357. |
| 362 | ` ) ` | Delimita la estructura de la instrucción de la línea 357. |
| 364 | ` list_filter = ( ` | Asigna ` ('tipo_movimiento', 'fecha_movimiento') ` a ` list_filter `. |
| 365 | ` "tipo_movimiento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 364. |
| 366 | ` "fecha_movimiento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 364. |
| 367 | ` ) ` | Delimita la estructura de la instrucción de la línea 364. |
| 369 | ` ordering = ( ` | Asigna ` ('-fecha_movimiento', '-id') ` a ` ordering `. |
| 370 | ` "-fecha_movimiento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 369. |
| 371 | ` "-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 369. |
| 372 | ` ) ` | Delimita la estructura de la instrucción de la línea 369. |
| 374 | ` list_select_related = ( ` | Asigna ` ('ganado', 'lote_origen', 'lote_destino', 'usuario') ` a ` list_select_related `. |
| 375 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 376 | ` "lote_origen", ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 377 | ` "lote_destino", ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 378 | ` "usuario", ` | Aporta un valor o parte de la instrucción iniciada en la línea 374. |
| 379 | ` ) ` | Delimita la estructura de la instrucción de la línea 374. |
| 381 | ` readonly_fields = ( ` | Asigna ` ('ganado', 'lote_origen', 'lote_destino', 'tipo_movimiento', 'fecha_movimiento', 'motivo', 'usuario') ` a ` readonly_fields `. |
| 382 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 383 | ` "lote_origen", ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 384 | ` "lote_destino", ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 385 | ` "tipo_movimiento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 386 | ` "fecha_movimiento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 387 | ` "motivo", ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 388 | ` "usuario", ` | Aporta un valor o parte de la instrucción iniciada en la línea 381. |
| 389 | ` ) ` | Delimita la estructura de la instrucción de la línea 381. |
| 391 | ` list_per_page = 20 ` | Asigna ` 20 ` a ` list_per_page `. |
| 393 | ` def has_add_permission(self, request): ` | Define la función ` has_add_permission ` con los parámetros ` self, request `. |
| 394 | ` return False ` | Devuelve ` False ` al llamador. |
| 396 | ` def has_change_permission(self, request, obj=None): ` | Define la función ` has_change_permission ` con los parámetros ` self, request, obj `. |
| 397 | ` return False ` | Devuelve ` False ` al llamador. |
| 399 | ` def has_delete_permission(self, request, obj=None): ` | Define la función ` has_delete_permission ` con los parámetros ` self, request, obj `. |
| 400 | ` return False ` | Devuelve ` False ` al llamador. |
| 402 | ` def has_view_permission(self, request, obj=None): ` | Define la función ` has_view_permission ` con los parámetros ` self, request, obj `. |
| 403 | ` return ( ` | Devuelve ` request.user.is_active and request.user.is_staff ` al llamador. |
| 404 | ` request.user.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 403. |
| 405 | ` and request.user.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 403. |
| 406 | ` ) ` | Delimita la estructura de la instrucción de la línea 403. |
