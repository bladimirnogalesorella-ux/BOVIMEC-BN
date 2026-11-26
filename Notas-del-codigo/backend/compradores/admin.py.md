# backend/compradores/admin.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../backend/compradores/admin.py)

37 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.contrib import admin ` | Importa ` admin ` desde ` django.contrib `. |
| 4 | ` from .models import Comprador ` | Importa ` Comprador ` desde ` .models `. |
| 7 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 8 | ` # ADMINISTRACION DE COMPRADORES - BOVIMEC ` | Comentario que describe ` ADMINISTRACION DE COMPRADORES - BOVIMEC `. |
| 9 | ` # ============================================================ ` | Comentario o separador visual del código. |
| 11 | ` @admin.register(Comprador) ` | Aplica ` admin.register(Comprador) ` como decorador a ` CompradorAdmin `. |
| 12 | ` class CompradorAdmin(admin.ModelAdmin): ` | Define la clase ` CompradorAdmin ` que hereda de ` admin.ModelAdmin `. |
| 14 | ` list_display = ( ` | Asigna ` ('id', 'nombres', 'apellidos', 'ci_nit', 'telefono', 'email', 'estado', 'fecha_registro') ` a ` list_display `. |
| 15 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` "nombres", ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 17 | ` "apellidos", ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 18 | ` "ci_nit", ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 19 | ` "telefono", ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 20 | ` "email", ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 21 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 22 | ` "fecha_registro", ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 23 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 25 | ` list_display_links = ( ` | Asigna ` ('id', 'nombres') ` a ` list_display_links `. |
| 26 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 27 | ` "nombres", ` | Aporta un valor o parte de la instrucción iniciada en la línea 25. |
| 28 | ` ) ` | Delimita la estructura de la instrucción de la línea 25. |
| 30 | ` search_fields = ( ` | Asigna ` ('nombres', 'apellidos', 'ci_nit', 'telefono', 'email') ` a ` search_fields `. |
| 31 | ` "nombres", ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 32 | ` "apellidos", ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 33 | ` "ci_nit", ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 34 | ` "telefono", ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 35 | ` "email", ` | Aporta un valor o parte de la instrucción iniciada en la línea 30. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 38 | ` list_filter = ( ` | Asigna ` ('estado', 'fecha_registro') ` a ` list_filter `. |
| 39 | ` "estado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 40 | ` "fecha_registro", ` | Aporta un valor o parte de la instrucción iniciada en la línea 38. |
| 41 | ` ) ` | Delimita la estructura de la instrucción de la línea 38. |
| 43 | ` ordering = ( ` | Asigna ` ('apellidos', 'nombres') ` a ` ordering `. |
| 44 | ` "apellidos", ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` "nombres", ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 48 | ` list_per_page = 20 ` | Asigna ` 20 ` a ` list_per_page `. |
