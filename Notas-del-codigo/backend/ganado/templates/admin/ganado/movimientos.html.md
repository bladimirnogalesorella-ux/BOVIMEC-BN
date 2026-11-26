# backend/ganado/templates/admin/ganado/movimientos.html

Plantilla HTML o recurso vectorial del proyecto.

[Abrir el archivo del proyecto](../../../../../../backend/ganado/templates/admin/ganado/movimientos.html)

140 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` {% extends "admin/base_site.html" %} ` | Aporta texto o contenido al elemento abierto. |
| 4 | ` {% block title %} ` | Aporta texto o contenido al elemento abierto. |
| 5 | ` Movimientos de ganado \| BoviMec ` | Aporta texto o contenido al elemento abierto. |
| 6 | ` {% endblock %} ` | Aporta texto o contenido al elemento abierto. |
| 8 | ` {% block breadcrumbs %} ` | Aporta texto o contenido al elemento abierto. |
| 9 | ` <div class="breadcrumbs"> ` | Agrupa elementos en un contenedor. |
| 10 | ` <a href="{% url 'admin:index' %}">Inicio</a> ` | Inserta un enlace. |
| 11 | ` &rsaquo; ` | Aporta texto o contenido al elemento abierto. |
| 12 | ` <a href="{% url 'admin:app_list' app_label='ganado' %}"> ` | Inserta un enlace. |
| 13 | ` Ganado ` | Aporta texto o contenido al elemento abierto. |
| 14 | ` </a> ` | Cierra el elemento ` a `. |
| 15 | ` &rsaquo; Movimientos de ganado ` | Aporta texto o contenido al elemento abierto. |
| 16 | ` </div> ` | Cierra el elemento ` div `. |
| 17 | ` {% endblock %} ` | Aporta texto o contenido al elemento abierto. |
| 19 | ` {% block content %} ` | Aporta texto o contenido al elemento abierto. |
| 21 | ` <div id="content-main"> ` | Agrupa elementos en un contenedor. |
| 23 | ` <h1>Gestión de movimientos de ganado</h1> ` | Muestra el encabezado principal. |
| 25 | ` <p> ` | Añade un párrafo. |
| 26 | ` Sistema BoviMec - Administración de la finca ganadera. ` | Aporta texto o contenido al elemento abierto. |
| 27 | ` </p> ` | Cierra el elemento ` p `. |
| 29 | ` <!-- FORMULARIO DE INGRESO --> ` | Comentario que describe ` FORMULARIO DE INGRESO `. |
| 31 | ` <div class="module"> ` | Agrupa elementos en un contenedor. |
| 33 | ` <h2>Ingreso de ganado a un lote</h2> ` | Muestra el encabezado de una sección. |
| 35 | ` <p> ` | Añade un párrafo. |
| 36 | ` Seleccione un animal sin lote y un lote activo ` | Aporta texto o contenido al elemento abierto. |
| 37 | ` para registrar su ingreso. ` | Aporta texto o contenido al elemento abierto. |
| 38 | ` </p> ` | Cierra el elemento ` p `. |
| 40 | ` <form method="post"> ` | Agrupa los controles y el envío del formulario. |
| 42 | ` {% csrf_token %} ` | Aporta texto o contenido al elemento abierto. |
| 44 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 45 | ` type="hidden" ` | Configura el atributo ` type ` mediante ` "hidden" `. |
| 46 | ` name="operacion" ` | Configura el atributo ` name ` mediante ` "operacion" `. |
| 47 | ` value="ingreso" ` | Establece el valor mostrado o seleccionado mediante ` "ingreso" `. |
| 48 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` {{ form.non_field_errors }} ` | Aporta texto o contenido al elemento abierto. |
| 52 | ` <fieldset class="module aligned"> ` | Abre el elemento ` fieldset `. |
| 54 | ` {% for field in form %} ` | Aporta texto o contenido al elemento abierto. |
| 56 | ` <div class="form-row"> ` | Agrupa elementos en un contenedor. |
| 58 | ` {{ field.errors }} ` | Aporta texto o contenido al elemento abierto. |
| 60 | ` <div> ` | Agrupa elementos en un contenedor. |
| 61 | ` {{ field.label_tag }} ` | Aporta texto o contenido al elemento abierto. |
| 62 | ` {{ field }} ` | Aporta texto o contenido al elemento abierto. |
| 63 | ` </div> ` | Cierra el elemento ` div `. |
| 65 | ` </div> ` | Cierra el elemento ` div `. |
| 67 | ` {% endfor %} ` | Aporta texto o contenido al elemento abierto. |
| 69 | ` </fieldset> ` | Cierra el elemento ` fieldset `. |
| 71 | ` <div class="submit-row"> ` | Agrupa elementos en un contenedor. |
| 72 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 73 | ` type="submit" ` | Configura el atributo ` type ` mediante ` "submit" `. |
| 74 | ` value="Registrar ingreso" ` | Establece el valor mostrado o seleccionado mediante ` "Registrar ingreso" `. |
| 75 | ` class="default" ` | Configura el atributo ` class ` mediante ` "default" `. |
| 76 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` </div> ` | Cierra el elemento ` div `. |
| 79 | ` </form> ` | Cierra el elemento ` form `. |
| 81 | ` </div> ` | Cierra el elemento ` div `. |
| 83 | ` <!-- FORMULARIO DE TRASLADO --> ` | Comentario que describe ` FORMULARIO DE TRASLADO `. |
| 85 | ` <div class="module" style="margin-top: 30px;"> ` | Agrupa elementos en un contenedor. |
| 87 | ` <h2>Traslado de ganado entre lotes</h2> ` | Muestra el encabezado de una sección. |
| 89 | ` <p> ` | Añade un párrafo. |
| 90 | ` Seleccione un animal que ya pertenece a un lote ` | Aporta texto o contenido al elemento abierto. |
| 91 | ` y elija un lote activo diferente como destino. ` | Aporta texto o contenido al elemento abierto. |
| 92 | ` </p> ` | Cierra el elemento ` p `. |
| 94 | ` <form method="post"> ` | Agrupa los controles y el envío del formulario. |
| 96 | ` {% csrf_token %} ` | Aporta texto o contenido al elemento abierto. |
| 98 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 99 | ` type="hidden" ` | Configura el atributo ` type ` mediante ` "hidden" `. |
| 100 | ` name="operacion" ` | Configura el atributo ` name ` mediante ` "operacion" `. |
| 101 | ` value="traslado" ` | Establece el valor mostrado o seleccionado mediante ` "traslado" `. |
| 102 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` {{ formulario_traslado.non_field_errors }} ` | Aporta texto o contenido al elemento abierto. |
| 106 | ` <fieldset class="module aligned"> ` | Abre el elemento ` fieldset `. |
| 108 | ` {% for field in formulario_traslado %} ` | Aporta texto o contenido al elemento abierto. |
| 110 | ` <div class="form-row"> ` | Agrupa elementos en un contenedor. |
| 112 | ` {{ field.errors }} ` | Aporta texto o contenido al elemento abierto. |
| 114 | ` <div> ` | Agrupa elementos en un contenedor. |
| 115 | ` {{ field.label_tag }} ` | Aporta texto o contenido al elemento abierto. |
| 116 | ` {{ field }} ` | Aporta texto o contenido al elemento abierto. |
| 117 | ` </div> ` | Cierra el elemento ` div `. |
| 119 | ` </div> ` | Cierra el elemento ` div `. |
| 121 | ` {% endfor %} ` | Aporta texto o contenido al elemento abierto. |
| 123 | ` </fieldset> ` | Cierra el elemento ` fieldset `. |
| 125 | ` <div class="submit-row"> ` | Agrupa elementos en un contenedor. |
| 126 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 127 | ` type="submit" ` | Configura el atributo ` type ` mediante ` "submit" `. |
| 128 | ` value="Registrar traslado" ` | Establece el valor mostrado o seleccionado mediante ` "Registrar traslado" `. |
| 129 | ` class="default" ` | Configura el atributo ` class ` mediante ` "default" `. |
| 130 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` </div> ` | Cierra el elemento ` div `. |
| 133 | ` </form> ` | Cierra el elemento ` form `. |
| 135 | ` </div> ` | Cierra el elemento ` div `. |
| 137 | ` <!-- FORMULARIO DE SALIDA --> ` | Comentario que describe ` FORMULARIO DE SALIDA `. |
| 139 | ` <div class="module" style="margin-top: 30px;"> ` | Agrupa elementos en un contenedor. |
| 141 | ` <h2>Salida de ganado de un lote</h2> ` | Muestra el encabezado de una sección. |
| 143 | ` <p> ` | Añade un párrafo. |
| 144 | ` Seleccione el animal que desea retirar de su lote ` | Aporta texto o contenido al elemento abierto. |
| 145 | ` e indique el motivo de la salida. ` | Aporta texto o contenido al elemento abierto. |
| 146 | ` </p> ` | Cierra el elemento ` p `. |
| 148 | ` <form method="post"> ` | Agrupa los controles y el envío del formulario. |
| 150 | ` {% csrf_token %} ` | Aporta texto o contenido al elemento abierto. |
| 152 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 153 | ` type="hidden" ` | Configura el atributo ` type ` mediante ` "hidden" `. |
| 154 | ` name="operacion" ` | Configura el atributo ` name ` mediante ` "operacion" `. |
| 155 | ` value="salida" ` | Establece el valor mostrado o seleccionado mediante ` "salida" `. |
| 156 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` {{ formulario_salida.non_field_errors }} ` | Aporta texto o contenido al elemento abierto. |
| 160 | ` <fieldset class="module aligned"> ` | Abre el elemento ` fieldset `. |
| 162 | ` {% for field in formulario_salida %} ` | Aporta texto o contenido al elemento abierto. |
| 164 | ` <div class="form-row"> ` | Agrupa elementos en un contenedor. |
| 166 | ` {{ field.errors }} ` | Aporta texto o contenido al elemento abierto. |
| 168 | ` <div> ` | Agrupa elementos en un contenedor. |
| 169 | ` {{ field.label_tag }} ` | Aporta texto o contenido al elemento abierto. |
| 170 | ` {{ field }} ` | Aporta texto o contenido al elemento abierto. |
| 171 | ` </div> ` | Cierra el elemento ` div `. |
| 173 | ` </div> ` | Cierra el elemento ` div `. |
| 175 | ` {% endfor %} ` | Aporta texto o contenido al elemento abierto. |
| 177 | ` </fieldset> ` | Cierra el elemento ` fieldset `. |
| 179 | ` <div class="submit-row"> ` | Agrupa elementos en un contenedor. |
| 181 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 182 | ` type="submit" ` | Configura el atributo ` type ` mediante ` "submit" `. |
| 183 | ` value="Registrar salida" ` | Establece el valor mostrado o seleccionado mediante ` "Registrar salida" `. |
| 184 | ` class="default" ` | Configura el atributo ` class ` mediante ` "default" `. |
| 186 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` </div> ` | Cierra el elemento ` div `. |
| 190 | ` </form> ` | Cierra el elemento ` form `. |
| 192 | ` </div> ` | Cierra el elemento ` div `. |
| 194 | ` <!-- INFORMACION ADICIONAL --> ` | Comentario que describe ` INFORMACION ADICIONAL `. |
| 196 | ` <div class="module" style="margin-top: 30px;"> ` | Agrupa elementos en un contenedor. |
| 198 | ` <h2>Historial de movimientos</h2> ` | Muestra el encabezado de una sección. |
| 200 | ` <p> ` | Añade un párrafo. |
| 201 | ` Los ingresos y traslados se registran ` | Aporta texto o contenido al elemento abierto. |
| 202 | ` automáticamente en el historial de BoviMec. ` | Aporta texto o contenido al elemento abierto. |
| 203 | ` </p> ` | Cierra el elemento ` p `. |
| 205 | ` <p> ` | Añade un párrafo. |
| 206 | ` <a href="{% url 'admin:ganado_movimientolote_changelist' %}"> ` | Inserta un enlace. |
| 207 | ` Consultar historial de movimientos ` | Aporta texto o contenido al elemento abierto. |
| 208 | ` </a> ` | Cierra el elemento ` a `. |
| 209 | ` </p> ` | Cierra el elemento ` p `. |
| 211 | ` </div> ` | Cierra el elemento ` div `. |
| 213 | ` </div> ` | Cierra el elemento ` div `. |
| 215 | ` {% endblock %} ` | Aporta texto o contenido al elemento abierto. |
