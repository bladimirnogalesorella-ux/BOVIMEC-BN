# Notas del código de BoviMec

Consulta las explicaciones generadas para los archivos incluidos en el repositorio. Los números de línea corresponden a la versión local documentada antes de preparar la publicación.

[Nota sobre informes e impresión](../Nota-informes-e-impresion.md)

## backend

- [backend/actualizar_schema_aprobacion.py](backend/actualizar_schema_aprobacion.py.md) · 119 líneas
- [backend/actualizar_schema_compradores.py](backend/actualizar_schema_compradores.py.md) · 271 líneas
- [backend/actualizar_schema_reservas.py](backend/actualizar_schema_reservas.py.md) · 266 líneas
- [backend/actualizar_schema_solicitudes.py](backend/actualizar_schema_solicitudes.py.md) · 281 líneas
- [backend/actualizar_schema_ventas.py](backend/actualizar_schema_ventas.py.md) · 331 líneas
- [backend/actualizar_schema_ventas_lotes.py](backend/actualizar_schema_ventas_lotes.py.md) · 161 líneas
- [backend/actualizar_schema_ventas_reservadas.py](backend/actualizar_schema_ventas_reservadas.py.md) · 127 líneas
- [backend/corregir_ingresos_v2.py](backend/corregir_ingresos_v2.py.md) · 37 líneas
- [backend/corregir_mortalidad_tratamientos.py](backend/corregir_mortalidad_tratamientos.py.md) · 112 líneas
- [backend/ejecutar_vencimiento_reservas.bat](backend/ejecutar_vencimiento_reservas.bat.md) · 4 líneas
- [backend/integrar_balance.py](backend/integrar_balance.py.md) · 106 líneas
- [backend/integrar_cobros.py](backend/integrar_cobros.py.md) · 124 líneas
- [backend/integrar_gastos_lote.py](backend/integrar_gastos_lote.py.md) · 155 líneas
- [backend/integrar_reportes.py](backend/integrar_reportes.py.md) · 98 líneas
- [backend/integrar_ventas_lote.py](backend/integrar_ventas_lote.py.md) · 149 líneas
- [backend/manage.py](backend/manage.py.md) · 18 líneas
- [backend/reparar_alimentacion.py](backend/reparar_alimentacion.py.md) · 226 líneas
- [backend/reparar_estados_v2.py](backend/reparar_estados_v2.py.md) · 102 líneas
- [backend/requirements.txt](backend/requirements.txt.md) · 16 líneas
- [backend/verificar_costos_v2.py](backend/verificar_costos_v2.py.md) · 317 líneas

## backend/alimentacion

- [backend/alimentacion/__init__.py](backend/alimentacion/__init__.py.md) · 0 líneas
- [backend/alimentacion/admin.py](backend/alimentacion/admin.py.md) · 2 líneas
- [backend/alimentacion/apps.py](backend/alimentacion/apps.py.md) · 4 líneas
- [backend/alimentacion/graphql_v2.py](backend/alimentacion/graphql_v2.py.md) · 437 líneas
- [backend/alimentacion/migrations/0001_initial.py](backend/alimentacion/migrations/0001_initial.py.md) · 59 líneas
- [backend/alimentacion/migrations/__init__.py](backend/alimentacion/migrations/__init__.py.md) · 0 líneas
- [backend/alimentacion/models.py](backend/alimentacion/models.py.md) · 72 líneas
- [backend/alimentacion/tests.py](backend/alimentacion/tests.py.md) · 128 líneas
- [backend/alimentacion/views.py](backend/alimentacion/views.py.md) · 2 líneas

## backend/autenticacion

- [backend/autenticacion/__init__.py](backend/autenticacion/__init__.py.md) · 0 líneas
- [backend/autenticacion/admin.py](backend/autenticacion/admin.py.md) · 2 líneas
- [backend/autenticacion/apps.py](backend/autenticacion/apps.py.md) · 4 líneas
- [backend/autenticacion/migrations/0001_sugerencias_bovimec.py](backend/autenticacion/migrations/0001_sugerencias_bovimec.py.md) · 23 líneas
- [backend/autenticacion/migrations/__init__.py](backend/autenticacion/migrations/__init__.py.md) · 0 líneas
- [backend/autenticacion/models.py](backend/autenticacion/models.py.md) · 101 líneas
- [backend/autenticacion/permissions.py](backend/autenticacion/permissions.py.md) · 23 líneas
- [backend/autenticacion/services.py](backend/autenticacion/services.py.md) · 35 líneas
- [backend/autenticacion/tests.py](backend/autenticacion/tests.py.md) · 192 líneas
- [backend/autenticacion/views.py](backend/autenticacion/views.py.md) · 106 líneas

## backend/backend

- [backend/backend/logistica/services.py](backend/backend/logistica/services.py.md) · 88 líneas

## backend/comercial

- [backend/comercial/__init__.py](backend/comercial/__init__.py.md) · 0 líneas
- [backend/comercial/admin.py](backend/comercial/admin.py.md) · 55 líneas
- [backend/comercial/apps.py](backend/comercial/apps.py.md) · 4 líneas
- [backend/comercial/aprobacion_services.py](backend/comercial/aprobacion_services.py.md) · 103 líneas
- [backend/comercial/cobros_entregas_cabezas_graphql_v2.py](backend/comercial/cobros_entregas_cabezas_graphql_v2.py.md) · 405 líneas
- [backend/comercial/cobros_lote_graphql_v2.py](backend/comercial/cobros_lote_graphql_v2.py.md) · 417 líneas
- [backend/comercial/historial_venta_cabezas_graphql_v2.py](backend/comercial/historial_venta_cabezas_graphql_v2.py.md) · 152 líneas
- [backend/comercial/management/__init__.py](backend/comercial/management/__init__.py.md) · 0 líneas
- [backend/comercial/management/commands/vencer_reservas.py](backend/comercial/management/commands/vencer_reservas.py.md) · 15 líneas
- [backend/comercial/management/commands/verificar_integridad_comercial.py](backend/comercial/management/commands/verificar_integridad_comercial.py.md) · 202 líneas
- [backend/comercial/migrations/0001_initial.py](backend/comercial/migrations/0001_initial.py.md) · 116 líneas
- [backend/comercial/migrations/0002_reserva_solicitud.py](backend/comercial/migrations/0002_reserva_solicitud.py.md) · 14 líneas
- [backend/comercial/migrations/0003_venta_reserva.py](backend/comercial/migrations/0003_venta_reserva.py.md) · 14 líneas
- [backend/comercial/migrations/0004_alter_reserva_comprador_alter_venta_comprador.py](backend/comercial/migrations/0004_alter_reserva_comprador_alter_venta_comprador.py.md) · 20 líneas
- [backend/comercial/migrations/0005_normalizar_compradores_vinculados.py](backend/comercial/migrations/0005_normalizar_compradores_vinculados.py.md) · 101 líneas
- [backend/comercial/migrations/0006_reserva_reserva_comprador_o_solicitud_and_more.py](backend/comercial/migrations/0006_reserva_reserva_comprador_o_solicitud_and_more.py.md) · 17 líneas
- [backend/comercial/migrations/0007_cobros_detalle_venta.py](backend/comercial/migrations/0007_cobros_detalle_venta.py.md) · 30 líneas
- [backend/comercial/migrations/0008_cobroventacabezas_entregaventacabezas.py](backend/comercial/migrations/0008_cobroventacabezas_entregaventacabezas.py.md) · 47 líneas
- [backend/comercial/migrations/0009_entrega_programada_cabezas.py](backend/comercial/migrations/0009_entrega_programada_cabezas.py.md) · 26 líneas
- [backend/comercial/migrations/__init__.py](backend/comercial/migrations/__init__.py.md) · 0 líneas
- [backend/comercial/models.py](backend/comercial/models.py.md) · 411 líneas
- [backend/comercial/reservas_services.py](backend/comercial/reservas_services.py.md) · 272 líneas
- [backend/comercial/services.py](backend/comercial/services.py.md) · 209 líneas
- [backend/comercial/test_aprobacion.py](backend/comercial/test_aprobacion.py.md) · 151 líneas
- [backend/comercial/test_aprobacion_graphql.py](backend/comercial/test_aprobacion_graphql.py.md) · 179 líneas
- [backend/comercial/test_cobros_entregas_cabezas_graphql_v2.py](backend/comercial/test_cobros_entregas_cabezas_graphql_v2.py.md) · 159 líneas
- [backend/comercial/test_ingresos_lote_graphql_v2.py](backend/comercial/test_ingresos_lote_graphql_v2.py.md) · 143 líneas
- [backend/comercial/test_reservas.py](backend/comercial/test_reservas.py.md) · 147 líneas
- [backend/comercial/test_reservas_graphql.py](backend/comercial/test_reservas_graphql.py.md) · 229 líneas
- [backend/comercial/test_ventas.py](backend/comercial/test_ventas.py.md) · 246 líneas
- [backend/comercial/test_ventas_graphql.py](backend/comercial/test_ventas_graphql.py.md) · 268 líneas
- [backend/comercial/test_ventas_lotes.py](backend/comercial/test_ventas_lotes.py.md) · 364 líneas
- [backend/comercial/test_ventas_lotes_graphql.py](backend/comercial/test_ventas_lotes_graphql.py.md) · 333 líneas
- [backend/comercial/test_ventas_reservadas.py](backend/comercial/test_ventas_reservadas.py.md) · 327 líneas
- [backend/comercial/test_ventas_reservadas_graphql.py](backend/comercial/test_ventas_reservadas_graphql.py.md) · 268 líneas
- [backend/comercial/tests.py](backend/comercial/tests.py.md) · 1.090 líneas
- [backend/comercial/ventas_lote_graphql_v2.py](backend/comercial/ventas_lote_graphql_v2.py.md) · 203 líneas
- [backend/comercial/ventas_lotes_services.py](backend/comercial/ventas_lotes_services.py.md) · 262 líneas
- [backend/comercial/ventas_services.py](backend/comercial/ventas_services.py.md) · 436 líneas
- [backend/comercial/views.py](backend/comercial/views.py.md) · 2 líneas

## backend/compradores

- [backend/compradores/__init__.py](backend/compradores/__init__.py.md) · 0 líneas
- [backend/compradores/admin.py](backend/compradores/admin.py.md) · 37 líneas
- [backend/compradores/apps.py](backend/compradores/apps.py.md) · 4 líneas
- [backend/compradores/migrations/0001_initial.py](backend/compradores/migrations/0001_initial.py.md) · 28 líneas
- [backend/compradores/migrations/__init__.py](backend/compradores/migrations/__init__.py.md) · 0 líneas
- [backend/compradores/models.py](backend/compradores/models.py.md) · 43 líneas
- [backend/compradores/services.py](backend/compradores/services.py.md) · 208 líneas
- [backend/compradores/tests.py](backend/compradores/tests.py.md) · 472 líneas
- [backend/compradores/views.py](backend/compradores/views.py.md) · 2 líneas

## backend/config

- [backend/config/__init__.py](backend/config/__init__.py.md) · 0 líneas
- [backend/config/asgi.py](backend/config/asgi.py.md) · 10 líneas
- [backend/config/schema.py](backend/config/schema.py.md) · 2.913 líneas
- [backend/config/settings.py](backend/config/settings.py.md) · 142 líneas
- [backend/config/urls.py](backend/config/urls.py.md) · 47 líneas
- [backend/config/wsgi.py](backend/config/wsgi.py.md) · 10 líneas

## backend/finanzas

- [backend/finanzas/__init__.py](backend/finanzas/__init__.py.md) · 0 líneas
- [backend/finanzas/admin.py](backend/finanzas/admin.py.md) · 141 líneas
- [backend/finanzas/apps.py](backend/finanzas/apps.py.md) · 4 líneas
- [backend/finanzas/balance_lote_graphql_v2.py](backend/finanzas/balance_lote_graphql_v2.py.md) · 699 líneas
- [backend/finanzas/compras_cabezas_mensuales_graphql_v2.py](backend/finanzas/compras_cabezas_mensuales_graphql_v2.py.md) · 234 líneas
- [backend/finanzas/costos_lote_v2.py](backend/finanzas/costos_lote_v2.py.md) · 121 líneas
- [backend/finanzas/gastos_lote_graphql_v2.py](backend/finanzas/gastos_lote_graphql_v2.py.md) · 202 líneas
- [backend/finanzas/graphql.py](backend/finanzas/graphql.py.md) · 296 líneas
- [backend/finanzas/graphql_gastos.py](backend/finanzas/graphql_gastos.py.md) · 407 líneas
- [backend/finanzas/graphql_reportes.py](backend/finanzas/graphql_reportes.py.md) · 55 líneas
- [backend/finanzas/management/__init__.py](backend/finanzas/management/__init__.py.md) · 0 líneas
- [backend/finanzas/management/commands/__init__.py](backend/finanzas/management/commands/__init__.py.md) · 0 líneas
- [backend/finanzas/management/commands/auditar_gastos_v2.py](backend/finanzas/management/commands/auditar_gastos_v2.py.md) · 132 líneas
- [backend/finanzas/management/commands/auditar_integracion_ganadera_v2.py](backend/finanzas/management/commands/auditar_integracion_ganadera_v2.py.md) · 264 líneas
- [backend/finanzas/management/commands/auditar_lote_cabezas_v2.py](backend/finanzas/management/commands/auditar_lote_cabezas_v2.py.md) · 414 líneas
- [backend/finanzas/management/commands/auditar_reclasificacion_v2.py](backend/finanzas/management/commands/auditar_reclasificacion_v2.py.md) · 178 líneas
- [backend/finanzas/management/commands/registrar_compra_cabezas_v2.py](backend/finanzas/management/commands/registrar_compra_cabezas_v2.py.md) · 302 líneas
- [backend/finanzas/management/commands/registrar_compra_colectiva_v2.py](backend/finanzas/management/commands/registrar_compra_colectiva_v2.py.md) · 232 líneas
- [backend/finanzas/management/commands/resumen_costos_mensuales_v2.py](backend/finanzas/management/commands/resumen_costos_mensuales_v2.py.md) · 153 líneas
- [backend/finanzas/migrations/0001_initial.py](backend/finanzas/migrations/0001_initial.py.md) · 60 líneas
- [backend/finanzas/migrations/0002_categoriagasto_gastooperativo_distribuciongasto_and_more.py](backend/finanzas/migrations/0002_categoriagasto_gastooperativo_distribuciongasto_and_more.py.md) · 76 líneas
- [backend/finanzas/migrations/0003_ingresoadicionallote.py](backend/finanzas/migrations/0003_ingresoadicionallote.py.md) · 31 líneas
- [backend/finanzas/migrations/0004_compracabezaslote.py](backend/finanzas/migrations/0004_compracabezaslote.py.md) · 28 líneas
- [backend/finanzas/migrations/0005_compracabezaslote_tipo.py](backend/finanzas/migrations/0005_compracabezaslote_tipo.py.md) · 13 líneas
- [backend/finanzas/migrations/__init__.py](backend/finanzas/migrations/__init__.py.md) · 0 líneas
- [backend/finanzas/modelos_gastos.py](backend/finanzas/modelos_gastos.py.md) · 141 líneas
- [backend/finanzas/models.py](backend/finanzas/models.py.md) · 212 líneas
- [backend/finanzas/models_compra_cabezas_v2.py](backend/finanzas/models_compra_cabezas_v2.py.md) · 101 líneas
- [backend/finanzas/services/__init__.py](backend/finanzas/services/__init__.py.md) · 0 líneas
- [backend/finanzas/services/adquisiciones_cabezas_services.py](backend/finanzas/services/adquisiciones_cabezas_services.py.md) · 302 líneas
- [backend/finanzas/services/calculos.py](backend/finanzas/services/calculos.py.md) · 57 líneas
- [backend/finanzas/services/compras_services.py](backend/finanzas/services/compras_services.py.md) · 190 líneas
- [backend/finanzas/services/gastos_services.py](backend/finanzas/services/gastos_services.py.md) · 309 líneas
- [backend/finanzas/services/reportes_gastos.py](backend/finanzas/services/reportes_gastos.py.md) · 161 líneas
- [backend/finanzas/test_balance_general_graphql_v2.py](backend/finanzas/test_balance_general_graphql_v2.py.md) · 81 líneas
- [backend/finanzas/test_gastos_services.py](backend/finanzas/test_gastos_services.py.md) · 146 líneas
- [backend/finanzas/test_integracion_adquisiciones_v2.py](backend/finanzas/test_integracion_adquisiciones_v2.py.md) · 162 líneas
- [backend/finanzas/test_proteccion_compras_v2.py](backend/finanzas/test_proteccion_compras_v2.py.md) · 46 líneas
- [backend/finanzas/test_validacion_compras.py](backend/finanzas/test_validacion_compras.py.md) · 43 líneas
- [backend/finanzas/test_valoracion_cabezas_v2.py](backend/finanzas/test_valoracion_cabezas_v2.py.md) · 216 líneas
- [backend/finanzas/tests.py](backend/finanzas/tests.py.md) · 47 líneas
- [backend/finanzas/valoracion_cabezas_graphql_v2.py](backend/finanzas/valoracion_cabezas_graphql_v2.py.md) · 253 líneas
- [backend/finanzas/views.py](backend/finanzas/views.py.md) · 2 líneas

## backend/ganado

- [backend/ganado/__init__.py](backend/ganado/__init__.py.md) · 0 líneas
- [backend/ganado/admin.py](backend/ganado/admin.py.md) · 316 líneas
- [backend/ganado/apps.py](backend/ganado/apps.py.md) · 4 líneas
- [backend/ganado/cabezas_lote_graphql_v2.py](backend/ganado/cabezas_lote_graphql_v2.py.md) · 520 líneas
- [backend/ganado/conversion_graphql_v2.py](backend/ganado/conversion_graphql_v2.py.md) · 217 líneas
- [backend/ganado/forms.py](backend/ganado/forms.py.md) · 169 líneas
- [backend/ganado/graphql_masivo.py](backend/ganado/graphql_masivo.py.md) · 89 líneas
- [backend/ganado/graphql_pesos_v2.py](backend/ganado/graphql_pesos_v2.py.md) · 166 líneas
- [backend/ganado/informe_control_graphql_v2.py](backend/ganado/informe_control_graphql_v2.py.md) · 173 líneas
- [backend/ganado/migrations/0001_initial.py](backend/ganado/migrations/0001_initial.py.md) · 106 líneas
- [backend/ganado/migrations/0002_registrar_bajas_mortalidad.py](backend/ganado/migrations/0002_registrar_bajas_mortalidad.py.md) · 31 líneas
- [backend/ganado/migrations/0003_tratamientoganado.py](backend/ganado/migrations/0003_tratamientoganado.py.md) · 38 líneas
- [backend/ganado/migrations/0004_lote_cantidad_inicial_lote_fecha_inicio.py](backend/ganado/migrations/0004_lote_cantidad_inicial_lote_fecha_inicio.py.md) · 18 líneas
- [backend/ganado/migrations/0005_pesajegrupallote.py](backend/ganado/migrations/0005_pesajegrupallote.py.md) · 28 líneas
- [backend/ganado/migrations/0006_tratamientolote.py](backend/ganado/migrations/0006_tratamientolote.py.md) · 31 líneas
- [backend/ganado/migrations/0007_conversionalimenticialote.py](backend/ganado/migrations/0007_conversionalimenticialote.py.md) · 29 líneas
- [backend/ganado/migrations/0008_movimientocabezaslote.py](backend/ganado/migrations/0008_movimientocabezaslote.py.md) · 32 líneas
- [backend/ganado/migrations/0009_lote_sexo_inicial.py](backend/ganado/migrations/0009_lote_sexo_inicial.py.md) · 23 líneas
- [backend/ganado/migrations/0010_lote_archivado.py](backend/ganado/migrations/0010_lote_archivado.py.md) · 13 líneas
- [backend/ganado/migrations/__init__.py](backend/ganado/migrations/__init__.py.md) · 0 líneas
- [backend/ganado/models.py](backend/ganado/models.py.md) · 721 líneas
- [backend/ganado/mortalidad_graphql_v2.py](backend/ganado/mortalidad_graphql_v2.py.md) · 228 líneas
- [backend/ganado/reportes_graphql_v2.py](backend/ganado/reportes_graphql_v2.py.md) · 185 líneas
- [backend/ganado/services.py](backend/ganado/services.py.md) · 579 líneas
- [backend/ganado/services_masivo.py](backend/ganado/services_masivo.py.md) · 108 líneas
- [backend/ganado/templates/admin/ganado/movimientos.html](backend/ganado/templates/admin/ganado/movimientos.html.md) · 140 líneas
- [backend/ganado/test_archivar_lote_graphql.py](backend/ganado/test_archivar_lote_graphql.py.md) · 62 líneas
- [backend/ganado/test_graphql_cabezas_v2.py](backend/ganado/test_graphql_cabezas_v2.py.md) · 889 líneas
- [backend/ganado/test_informe_control_graphql_v2.py](backend/ganado/test_informe_control_graphql_v2.py.md) · 120 líneas
- [backend/ganado/test_integracion_cabezas_v2.py](backend/ganado/test_integracion_cabezas_v2.py.md) · 187 líneas
- [backend/ganado/test_registro_masivo.py](backend/ganado/test_registro_masivo.py.md) · 107 líneas
- [backend/ganado/test_saldo_cabezas_v2.py](backend/ganado/test_saldo_cabezas_v2.py.md) · 113 líneas
- [backend/ganado/test_sexo_inicial_lote_graphql.py](backend/ganado/test_sexo_inicial_lote_graphql.py.md) · 64 líneas
- [backend/ganado/tests.py](backend/ganado/tests.py.md) · 1.935 líneas
- [backend/ganado/tratamientos_graphql_v2.py](backend/ganado/tratamientos_graphql_v2.py.md) · 248 líneas
- [backend/ganado/views.py](backend/ganado/views.py.md) · 2 líneas

## backend/logistica

- [backend/logistica/__init__.py](backend/logistica/__init__.py.md) · 0 líneas
- [backend/logistica/admin.py](backend/logistica/admin.py.md) · 2 líneas
- [backend/logistica/apps.py](backend/logistica/apps.py.md) · 4 líneas
- [backend/logistica/asignacion_services.py](backend/logistica/asignacion_services.py.md) · 91 líneas
- [backend/logistica/costos_services.py](backend/logistica/costos_services.py.md) · 137 líneas
- [backend/logistica/estado_transporte_services.py](backend/logistica/estado_transporte_services.py.md) · 50 líneas
- [backend/logistica/migrations/0001_initial.py](backend/logistica/migrations/0001_initial.py.md) · 75 líneas
- [backend/logistica/migrations/__init__.py](backend/logistica/migrations/__init__.py.md) · 0 líneas
- [backend/logistica/models.py](backend/logistica/models.py.md) · 140 líneas
- [backend/logistica/services.py](backend/logistica/services.py.md) · 78 líneas
- [backend/logistica/test_costos_services.py](backend/logistica/test_costos_services.py.md) · 179 líneas
- [backend/logistica/test_services.py](backend/logistica/test_services.py.md) · 107 líneas
- [backend/logistica/test_transporte_services.py](backend/logistica/test_transporte_services.py.md) · 77 líneas
- [backend/logistica/tests.py](backend/logistica/tests.py.md) · 131 líneas
- [backend/logistica/transporte_services.py](backend/logistica/transporte_services.py.md) · 51 líneas
- [backend/logistica/views.py](backend/logistica/views.py.md) · 2 líneas

## backend/src

- [backend/src/components/lotes/ControlPesosV2.tsx](backend/src/components/lotes/ControlPesosV2.tsx.md) · 0 líneas
- [backend/src/services/authService.ts](backend/src/services/authService.ts.md) · 68 líneas
- [backend/src/services/transportesService.ts](backend/src/services/transportesService.ts.md) · 39 líneas

## frontend

- [frontend/.gitignore](frontend/.gitignore.md) · 23 líneas
- [frontend/.oxlintrc.json](frontend/.oxlintrc.json.md) · 8 líneas
- [frontend/cambiar_colores.py](frontend/cambiar_colores.py.md) · 123 líneas
- [frontend/frontend/src/services/authService.ts](frontend/frontend/src/services/authService.ts.md) · 0 líneas
- [frontend/index.html](frontend/index.html.md) · 13 líneas
- [frontend/integrar_control.py](frontend/integrar_control.py.md) · 98 líneas
- [frontend/package.json](frontend/package.json.md) · 32 líneas
- [frontend/public/favicon.svg](frontend/public/favicon.svg.md) · 1 líneas
- [frontend/public/icons.svg](frontend/public/icons.svg.md) · 24 líneas
- [frontend/reparar_ventas.py](frontend/reparar_ventas.py.md) · 54 líneas
- [frontend/src/App.css](frontend/src/App.css.md) · 158 líneas
- [frontend/src/App.tsx](frontend/src/App.tsx.md) · 2.277 líneas
- [frontend/src/assets/react.svg](frontend/src/assets/react.svg.md) · 1 líneas
- [frontend/src/assets/vite.svg](frontend/src/assets/vite.svg.md) · 1 líneas
- [frontend/src/components/alimentacion/ReporteAlimentacionLote.tsx](frontend/src/components/alimentacion/ReporteAlimentacionLote.tsx.md) · 501 líneas
- [frontend/src/components/alimentacion/SelectorLoteConsumos.tsx](frontend/src/components/alimentacion/SelectorLoteConsumos.tsx.md) · 286 líneas
- [frontend/src/components/control/ControlLote.css](frontend/src/components/control/ControlLote.css.md) · 608 líneas
- [frontend/src/components/control/ControlLote.tsx](frontend/src/components/control/ControlLote.tsx.md) · 1.548 líneas
- [frontend/src/components/dashboard/ResumenFinancieroDashboard.tsx](frontend/src/components/dashboard/ResumenFinancieroDashboard.tsx.md) · 309 líneas
- [frontend/src/components/finanzas/EditarDistribucionesGasto.tsx](frontend/src/components/finanzas/EditarDistribucionesGasto.tsx.md) · 469 líneas
- [frontend/src/components/ganado/DetalleGanado.tsx](frontend/src/components/ganado/DetalleGanado.tsx.md) · 393 líneas
- [frontend/src/components/ganado/FormularioGanado.tsx](frontend/src/components/ganado/FormularioGanado.tsx.md) · 410 líneas
- [frontend/src/components/ganado/FormularioMovimientoGanado.tsx](frontend/src/components/ganado/FormularioMovimientoGanado.tsx.md) · 300 líneas
- [frontend/src/components/inicio/BalanceGeneralInicioV2.tsx](frontend/src/components/inicio/BalanceGeneralInicioV2.tsx.md) · 143 líneas
- [frontend/src/components/layout/EnlaceVolver.tsx](frontend/src/components/layout/EnlaceVolver.tsx.md) · 17 líneas
- [frontend/src/components/layout/Header.tsx](frontend/src/components/layout/Header.tsx.md) · 261 líneas
- [frontend/src/components/layout/RutaProtegida.tsx](frontend/src/components/layout/RutaProtegida.tsx.md) · 70 líneas
- [frontend/src/components/layout/Sidebar.tsx](frontend/src/components/layout/Sidebar.tsx.md) · 226 líneas
- [frontend/src/components/lotes/BalanceEconomicoLoteV2.tsx](frontend/src/components/lotes/BalanceEconomicoLoteV2.tsx.md) · 677 líneas
- [frontend/src/components/lotes/BalanceMensualReporteV2.ts](frontend/src/components/lotes/BalanceMensualReporteV2.ts.md) · 377 líneas
- [frontend/src/components/lotes/ControlAlimentacionV2.tsx](frontend/src/components/lotes/ControlAlimentacionV2.tsx.md) · 1.185 líneas
- [frontend/src/components/lotes/ControlConversionV2.tsx](frontend/src/components/lotes/ControlConversionV2.tsx.md) · 895 líneas
- [frontend/src/components/lotes/ControlMortalidadV2.tsx](frontend/src/components/lotes/ControlMortalidadV2.tsx.md) · 1.620 líneas
- [frontend/src/components/lotes/ControlPesosV2.tsx](frontend/src/components/lotes/ControlPesosV2.tsx.md) · 1.096 líneas
- [frontend/src/components/lotes/ControlTratamientosV2.tsx](frontend/src/components/lotes/ControlTratamientosV2.tsx.md) · 1.218 líneas
- [frontend/src/components/lotes/DetalleLote.tsx](frontend/src/components/lotes/DetalleLote.tsx.md) · 214 líneas
- [frontend/src/components/lotes/DetalleVentaCabezasV2.tsx](frontend/src/components/lotes/DetalleVentaCabezasV2.tsx.md) · 491 líneas
- [frontend/src/components/lotes/FormularioEditarLote.tsx](frontend/src/components/lotes/FormularioEditarLote.tsx.md) · 256 líneas
- [frontend/src/components/lotes/FormularioLote.tsx](frontend/src/components/lotes/FormularioLote.tsx.md) · 378 líneas
- [frontend/src/components/lotes/GastosLoteV2.tsx](frontend/src/components/lotes/GastosLoteV2.tsx.md) · 1.051 líneas
- [frontend/src/components/lotes/GestionBodegaV2.tsx](frontend/src/components/lotes/GestionBodegaV2.tsx.md) · 524 líneas
- [frontend/src/components/lotes/GestionReportesV2.tsx](frontend/src/components/lotes/GestionReportesV2.tsx.md) · 2.189 líneas
- [frontend/src/components/lotes/InformeControlConversionV2.tsx](frontend/src/components/lotes/InformeControlConversionV2.tsx.md) · 368 líneas
- [frontend/src/components/lotes/IngresosLoteV2.tsx](frontend/src/components/lotes/IngresosLoteV2.tsx.md) · 1.316 líneas
- [frontend/src/components/lotes/navegacionImpresion.ts](frontend/src/components/lotes/navegacionImpresion.ts.md) · 39 líneas
- [frontend/src/components/lotes/ResumenConversionRealV2.tsx](frontend/src/components/lotes/ResumenConversionRealV2.tsx.md) · 336 líneas
- [frontend/src/components/lotes/SexoInicialLote.tsx](frontend/src/components/lotes/SexoInicialLote.tsx.md) · 75 líneas
- [frontend/src/components/lotes/VentasLoteV2.tsx](frontend/src/components/lotes/VentasLoteV2.tsx.md) · 2.344 líneas
- [frontend/src/index.css](frontend/src/index.css.md) · 15 líneas
- [frontend/src/main.tsx](frontend/src/main.tsx.md) · 12 líneas
- [frontend/src/pages/alimentacion/AlimentacionPage.tsx](frontend/src/pages/alimentacion/AlimentacionPage.tsx.md) · 669 líneas
- [frontend/src/pages/auth/Login.tsx](frontend/src/pages/auth/Login.tsx.md) · 168 líneas
- [frontend/src/pages/compradores/CompradoresPage.tsx](frontend/src/pages/compradores/CompradoresPage.tsx.md) · 551 líneas
- [frontend/src/pages/compras/ComprasGanadoPage.tsx](frontend/src/pages/compras/ComprasGanadoPage.tsx.md) · 1.026 líneas
- [frontend/src/pages/dashboard/Dashboard.tsx](frontend/src/pages/dashboard/Dashboard.tsx.md) · 578 líneas
- [frontend/src/pages/dashboard/DashboardGanadero.tsx](frontend/src/pages/dashboard/DashboardGanadero.tsx.md) · 314 líneas
- [frontend/src/pages/finanzas/ComprasGanadoPage.tsx](frontend/src/pages/finanzas/ComprasGanadoPage.tsx.md) · 1.267 líneas
- [frontend/src/pages/finanzas/GastosPage.tsx](frontend/src/pages/finanzas/GastosPage.tsx.md) · 1.479 líneas
- [frontend/src/pages/finanzas/ReporteGastosMensualPage.tsx](frontend/src/pages/finanzas/ReporteGastosMensualPage.tsx.md) · 730 líneas
- [frontend/src/pages/ganado/GanadoPage.tsx](frontend/src/pages/ganado/GanadoPage.tsx.md) · 448 líneas
- [frontend/src/pages/ganado/RegistroMasivoPage.tsx](frontend/src/pages/ganado/RegistroMasivoPage.tsx.md) · 410 líneas
- [frontend/src/pages/logistica/LogisticaPage.tsx](frontend/src/pages/logistica/LogisticaPage.tsx.md) · 428 líneas
- [frontend/src/pages/lotes/LotesPage.tsx](frontend/src/pages/lotes/LotesPage.tsx.md) · 522 líneas
- [frontend/src/pages/recursos/PanelesBoviMec.tsx](frontend/src/pages/recursos/PanelesBoviMec.tsx.md) · 126 líneas
- [frontend/src/pages/recursos/RecursosBoviMec.tsx](frontend/src/pages/recursos/RecursosBoviMec.tsx.md) · 147 líneas
- [frontend/src/pages/reservas/ReservasPage.tsx](frontend/src/pages/reservas/ReservasPage.tsx.md) · 990 líneas
- [frontend/src/pages/solicitudes/SolicitudesPage.tsx](frontend/src/pages/solicitudes/SolicitudesPage.tsx.md) · 1.043 líneas
- [frontend/src/pages/transportes/AsignacionGanado.tsx](frontend/src/pages/transportes/AsignacionGanado.tsx.md) · 268 líneas
- [frontend/src/pages/transportes/CostosTransporte.tsx](frontend/src/pages/transportes/CostosTransporte.tsx.md) · 230 líneas
- [frontend/src/pages/transportes/DetalleTransporte.tsx](frontend/src/pages/transportes/DetalleTransporte.tsx.md) · 458 líneas
- [frontend/src/pages/transportes/EstadoTransporte.tsx](frontend/src/pages/transportes/EstadoTransporte.tsx.md) · 202 líneas
- [frontend/src/pages/transportes/ExportarDetalleTransporteCSV.tsx](frontend/src/pages/transportes/ExportarDetalleTransporteCSV.tsx.md) · 201 líneas
- [frontend/src/pages/transportes/ExportarTransportesCSV.tsx](frontend/src/pages/transportes/ExportarTransportesCSV.tsx.md) · 88 líneas
- [frontend/src/pages/transportes/OperacionesTransporte.tsx](frontend/src/pages/transportes/OperacionesTransporte.tsx.md) · 120 líneas
- [frontend/src/pages/transportes/PanelTransportes.tsx](frontend/src/pages/transportes/PanelTransportes.tsx.md) · 401 líneas
- [frontend/src/pages/transportes/ReporteFinancieroTransportes.tsx](frontend/src/pages/transportes/ReporteFinancieroTransportes.tsx.md) · 495 líneas
- [frontend/src/pages/transportes/ReporteLogistica.tsx](frontend/src/pages/transportes/ReporteLogistica.tsx.md) · 190 líneas
- [frontend/src/pages/transportes/ResumenTransporteFila.tsx](frontend/src/pages/transportes/ResumenTransporteFila.tsx.md) · 285 líneas
- [frontend/src/pages/transportes/TransportesPage.tsx](frontend/src/pages/transportes/TransportesPage.tsx.md) · 726 líneas
- [frontend/src/pages/ventas/VentaLoteModal.tsx](frontend/src/pages/ventas/VentaLoteModal.tsx.md) · 461 líneas
- [frontend/src/pages/ventas/VentaReservadaModal.tsx](frontend/src/pages/ventas/VentaReservadaModal.tsx.md) · 465 líneas
- [frontend/src/pages/ventas/VentasPage.tsx](frontend/src/pages/ventas/VentasPage.tsx.md) · 985 líneas
- [frontend/src/services/authService.ts](frontend/src/services/authService.ts.md) · 68 líneas
- [frontend/src/services/compradoresService.ts](frontend/src/services/compradoresService.ts.md) · 242 líneas
- [frontend/src/services/comprasGanadoService.ts](frontend/src/services/comprasGanadoService.ts.md) · 250 líneas
- [frontend/src/services/conversionLoteService.ts](frontend/src/services/conversionLoteService.ts.md) · 48 líneas
- [frontend/src/services/dashboardService.ts](frontend/src/services/dashboardService.ts.md) · 87 líneas
- [frontend/src/services/ganadoService.ts](frontend/src/services/ganadoService.ts.md) · 498 líneas
- [frontend/src/services/gastosService.ts](frontend/src/services/gastosService.ts.md) · 322 líneas
- [frontend/src/services/logisticaService.ts](frontend/src/services/logisticaService.ts.md) · 167 líneas
- [frontend/src/services/lotesService.ts](frontend/src/services/lotesService.ts.md) · 429 líneas
- [frontend/src/services/registroMasivoService.ts](frontend/src/services/registroMasivoService.ts.md) · 112 líneas
- [frontend/src/services/reportesGastosService.ts](frontend/src/services/reportesGastosService.ts.md) · 134 líneas
- [frontend/src/services/reservasService.ts](frontend/src/services/reservasService.ts.md) · 275 líneas
- [frontend/src/services/solicitudesService.ts](frontend/src/services/solicitudesService.ts.md) · 310 líneas
- [frontend/src/services/transportesService.ts](frontend/src/services/transportesService.ts.md) · 788 líneas
- [frontend/src/services/tratamientosLoteService.ts](frontend/src/services/tratamientosLoteService.ts.md) · 197 líneas
- [frontend/src/services/ventasService.ts](frontend/src/services/ventasService.ts.md) · 461 líneas
- [frontend/src/styles/BoviMecControlV2.css](frontend/src/styles/BoviMecControlV2.css.md) · 269 líneas
- [frontend/src/styles/InicioGanadero.css](frontend/src/styles/InicioGanadero.css.md) · 350 líneas
- [frontend/tsconfig.app.json](frontend/tsconfig.app.json.md) · 24 líneas
- [frontend/tsconfig.json](frontend/tsconfig.json.md) · 7 líneas
- [frontend/tsconfig.node.json](frontend/tsconfig.node.json.md) · 21 líneas
- [frontend/vite.config.ts](frontend/vite.config.ts.md) · 22 líneas

## logistica

- [logistica/transporte_services.py](logistica/transporte_services.py.md) · 51 líneas

## Raíz

- [.gitignore](.gitignore.md) · 25 líneas

## src

- [src/pages/transportes/OperacionesTransporte.tsx](src/pages/transportes/OperacionesTransporte.tsx.md) · 0 líneas
- [src/pages/transportes/ResumenTransporteFila.tsx](src/pages/transportes/ResumenTransporteFila.tsx.md) · 0 líneas
