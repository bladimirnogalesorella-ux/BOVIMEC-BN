# backend/config/schema.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/config/schema.py)

2.913 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from finanzas.gastos_lote_graphql_v2 import ( ` | Importa ` ConsultasGastosLoteV2, MutacionesGastosLoteV2 ` desde ` finanzas.gastos_lote_graphql_v2 `. |
| 4 | ` ConsultasGastosLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1. |
| 7 | ` MutacionesGastosLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 1. |
| 10 | ` ) ` | Delimita la estructura de la instrucción de la línea 1. |
| 37 | ` from ganado.conversion_graphql_v2 import ConsultasConversionV2 ` | Importa ` ConsultasConversionV2 ` desde ` ganado.conversion_graphql_v2 `. |
| 46 | ` from ganado.tratamientos_graphql_v2 import ( ` | Importa ` ConsultasTratamientosV2, MutacionesTratamientosV2 ` desde ` ganado.tratamientos_graphql_v2 `. |
| 49 | ` ConsultasTratamientosV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 52 | ` MutacionesTratamientosV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 46. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 46. |
| 67 | ` from finanzas.graphql import ( ` | Importa ` ConsultasFinanzas, MutacionesFinanzas ` desde ` finanzas.graphql `. |
| 70 | ` ConsultasFinanzas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 73 | ` MutacionesFinanzas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 76 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 79 | ` from alimentacion.graphql_v2 import ( ` | Importa ` ConsultasAlimentacionV2, MutacionesAlimentacionV2 ` desde ` alimentacion.graphql_v2 `. |
| 82 | ` ConsultasAlimentacionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 85 | ` MutacionesAlimentacionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 79. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 79. |
| 94 | ` from ganado.mortalidad_graphql_v2 import ( ` | Importa ` ConsultasMortalidadV2, MutacionesMortalidadV2 ` desde ` ganado.mortalidad_graphql_v2 `. |
| 97 | ` ConsultasMortalidadV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 100 | ` MutacionesMortalidadV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 103 | ` ) ` | Delimita la estructura de la instrucción de la línea 94. |
| 106 | ` from ganado.graphql_pesos_v2 import ( ` | Importa ` ConsultasPesosV2, MutacionesPesosV2 ` desde ` ganado.graphql_pesos_v2 `. |
| 109 | ` ConsultasPesosV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 112 | ` MutacionesPesosV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 106. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 106. |
| 118 | ` from ganado.graphql_masivo import MutacionesGanadoMasivo ` | Importa ` MutacionesGanadoMasivo ` desde ` ganado.graphql_masivo `. |
| 121 | ` from datetime import date, datetime ` | Importa ` date, datetime ` desde ` datetime `. |
| 124 | ` from typing import List ` | Importa ` List ` desde ` typing `. |
| 127 | ` from django.core.exceptions import ValidationError as DjangoValidationError ` | Importa ` ValidationError como DjangoValidationError ` desde ` django.core.exceptions `. |
| 133 | ` from logistica.estado_transporte_services import ( ` | Importa ` cambiar_estado_transporte como servicio_cambiar_estado_transporte ` desde ` logistica.estado_transporte_services `. |
| 136 | ` cambiar_estado_transporte as servicio_cambiar_estado_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 133. |
| 139 | ` ) ` | Delimita la estructura de la instrucción de la línea 133. |
| 142 | ` from finanzas.graphql_gastos import ( ` | Importa ` ConsultasGastos, MutacionesGastos ` desde ` finanzas.graphql_gastos `. |
| 145 | ` ConsultasGastos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 148 | ` MutacionesGastos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 151 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 154 | ` import strawberry ` | Importa ` strawberry `. |
| 157 | ` from logistica.asignacion_services import ( ` | Importa ` listar_ganado_asignado como servicio_listar_ganado_asignado, asignar_ganado_transporte como servicio_asignar_ganado_transporte ` desde ` logistica.asignacion_services `. |
| 160 | ` listar_ganado_asignado as servicio_listar_ganado_asignado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 163 | ` asignar_ganado_transporte as servicio_asignar_ganado_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 157. |
| 166 | ` ) ` | Delimita la estructura de la instrucción de la línea 157. |
| 169 | ` from logistica.services import ( ` | Importa ` listar_rutas como servicio_listar_rutas, registrar_ruta como servicio_registrar_ruta, actualizar_ruta como servicio_actualizar_ruta ` desde ` logistica.services `. |
| 172 | ` listar_rutas as servicio_listar_rutas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 175 | ` registrar_ruta as servicio_registrar_ruta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 178 | ` actualizar_ruta as servicio_actualizar_ruta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 169. |
| 181 | ` ) ` | Delimita la estructura de la instrucción de la línea 169. |
| 184 | ` from logistica.models import Ruta, Transporte ` | Importa ` Ruta, Transporte ` desde ` logistica.models `. |
| 187 | ` from logistica.transporte_services import ( ` | Importa ` listar_transportes como servicio_listar_transportes, registrar_transporte como servicio_registrar_transporte ` desde ` logistica.transporte_services `. |
| 190 | ` listar_transportes as servicio_listar_transportes, ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 193 | ` registrar_transporte as servicio_registrar_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 187. |
| 196 | ` ) ` | Delimita la estructura de la instrucción de la línea 187. |
| 199 | ` from logistica.costos_services import ( ` | Importa ` listar_costos_transporte como servicio_listar_costos_transporte, registrar_costo_transporte como servicio_registrar_costo_transporte, … ` desde ` logistica.costos_services `. |
| 202 | ` listar_costos_transporte as servicio_listar_costos_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 205 | ` registrar_costo_transporte as servicio_registrar_costo_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 208 | ` calcular_total_costos as servicio_calcular_total_costos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 199. |
| 211 | ` ) ` | Delimita la estructura de la instrucción de la línea 199. |
| 217 | ` from logistica.costos_services import ( ` | Importa ` editar_costo_transporte como servicio_editar_costo_transporte, eliminar_costo_transporte como servicio_eliminar_costo_transporte ` desde ` logistica.costos_services `. |
| 220 | ` editar_costo_transporte as servicio_editar_costo_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 217. |
| 223 | ` eliminar_costo_transporte as servicio_eliminar_costo_transporte, ` | Aporta un valor o parte de la instrucción iniciada en la línea 217. |
| 226 | ` ) ` | Delimita la estructura de la instrucción de la línea 217. |
| 244 | ` from datetime import date as FechaIngreso ` | Importa ` date como FechaIngreso ` desde ` datetime `. |
| 247 | ` from decimal import Decimal as DecimalIngreso ` | Importa ` Decimal como DecimalIngreso ` desde ` decimal `. |
| 250 | ` from django.core.exceptions import ValidationError as ErrorIngreso ` | Importa ` ValidationError como ErrorIngreso ` desde ` django.core.exceptions `. |
| 253 | ` from django.utils import timezone as zonaIngreso ` | Importa ` timezone como zonaIngreso ` desde ` django.utils `. |
| 259 | ` from finanzas.models import ( ` | Importa ` IngresoAdicionalLote como ModeloIngresoAdicional ` desde ` finanzas.models `. |
| 262 | ` IngresoAdicionalLote as ModeloIngresoAdicional, ` | Aporta un valor o parte de la instrucción iniciada en la línea 259. |
| 265 | ` ) ` | Delimita la estructura de la instrucción de la línea 259. |
| 268 | ` from ganado.models import Lote as ModeloLoteIngreso ` | Importa ` Lote como ModeloLoteIngreso ` desde ` ganado.models `. |
| 274 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 277 | ` from django.db.models import Count ` | Importa ` Count ` desde ` django.db.models `. |
| 280 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 286 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 289 | ` from comercial.models import SolicitudCompra, Venta ` | Importa ` SolicitudCompra, Venta ` desde ` comercial.models `. |
| 292 | ` from comercial.services import registrar_solicitud_publica ` | Importa ` registrar_solicitud_publica ` desde ` comercial.services `. |
| 295 | ` from finanzas.graphql_reportes import ConsultasReportesGastos ` | Importa ` ConsultasReportesGastos ` desde ` finanzas.graphql_reportes `. |
| 298 | ` from comercial.models import DetalleSolicitud ` | Importa ` DetalleSolicitud ` desde ` comercial.models `. |
| 301 | ` from comercial.services import ( ` | Importa ` registrar_solicitud_administrativa, actualizar_estado_solicitud ` desde ` comercial.services `. |
| 304 | ` registrar_solicitud_administrativa, ` | Aporta un valor o parte de la instrucción iniciada en la línea 301. |
| 307 | ` actualizar_estado_solicitud, ` | Aporta un valor o parte de la instrucción iniciada en la línea 301. |
| 310 | ` ) ` | Delimita la estructura de la instrucción de la línea 301. |
| 316 | ` from comercial.models import Reserva, DetalleReserva ` | Importa ` Reserva, DetalleReserva ` desde ` comercial.models `. |
| 319 | ` from comercial.reservas_services import ( ` | Importa ` registrar_reserva, cancelar_reserva ` desde ` comercial.reservas_services `. |
| 322 | ` registrar_reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 319. |
| 325 | ` cancelar_reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 319. |
| 328 | ` ) ` | Delimita la estructura de la instrucción de la línea 319. |
| 334 | ` from comercial.aprobacion_services import ( ` | Importa ` aprobar_solicitud_compra como servicio_aprobar_solicitud ` desde ` comercial.aprobacion_services `. |
| 337 | ` aprobar_solicitud_compra as servicio_aprobar_solicitud, ` | Aporta un valor o parte de la instrucción iniciada en la línea 334. |
| 340 | ` ) ` | Delimita la estructura de la instrucción de la línea 334. |
| 355 | ` from ganado.cabezas_lote_graphql_v2 import ( ` | Importa ` ConsultasCabezasLoteV2, MutacionesCabezasLoteV2, confirmar_venta_cabezas, cancelar_venta_cabezas ` desde ` ganado.cabezas_lote_graphql_v2 `. |
| 358 | ` ConsultasCabezasLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 355. |
| 361 | ` MutacionesCabezasLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 355. |
| 364 | ` confirmar_venta_cabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 355. |
| 367 | ` cancelar_venta_cabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 355. |
| 370 | ` ) ` | Delimita la estructura de la instrucción de la línea 355. |
| 376 | ` from ganado.models import MovimientoCabezasLote ` | Importa ` MovimientoCabezasLote ` desde ` ganado.models `. |
| 382 | ` from ganado.cabezas_lote_graphql_v2 import ( ` | Importa ` MutacionesCabezasLoteV2, confirmar_venta_cabezas, cancelar_venta_cabezas ` desde ` ganado.cabezas_lote_graphql_v2 `. |
| 388 | ` MutacionesCabezasLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 382. |
| 391 | ` confirmar_venta_cabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 382. |
| 394 | ` cancelar_venta_cabezas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 382. |
| 397 | ` ) ` | Delimita la estructura de la instrucción de la línea 382. |
| 400 | ` from comercial.models import DetalleVenta ` | Importa ` DetalleVenta ` desde ` comercial.models `. |
| 406 | ` from comercial.ventas_lotes_services import ( ` | Importa ` registrar_venta_lote_pendiente como servicio_registrar_venta_lote ` desde ` comercial.ventas_lotes_services `. |
| 409 | ` registrar_venta_lote_pendiente as servicio_registrar_venta_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 406. |
| 412 | ` ) ` | Delimita la estructura de la instrucción de la línea 406. |
| 418 | ` from comercial.ventas_services import ( ` | Importa ` registrar_venta_reservada como servicio_registrar_venta_reservada, registrar_venta_pendiente como servicio_registrar_venta, confirmar_… ` desde ` comercial.ventas_services `. |
| 421 | ` registrar_venta_reservada as servicio_registrar_venta_reservada, ` | Aporta un valor o parte de la instrucción iniciada en la línea 418. |
| 424 | ` registrar_venta_pendiente as servicio_registrar_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 418. |
| 427 | ` confirmar_venta as servicio_confirmar_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 418. |
| 430 | ` cancelar_venta_pendiente as servicio_cancelar_venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 418. |
| 433 | ` ) ` | Delimita la estructura de la instrucción de la línea 418. |
| 436 | ` from comercial.historial_venta_cabezas_graphql_v2 import ( ` | Importa ` ConsultasHistorialVentaCabezasV2 ` desde ` comercial.historial_venta_cabezas_graphql_v2 `. |
| 439 | ` ConsultasHistorialVentaCabezasV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 436. |
| 442 | ` ) ` | Delimita la estructura de la instrucción de la línea 436. |
| 445 | ` from compradores.models import Comprador ` | Importa ` Comprador ` desde ` compradores.models `. |
| 448 | ` from compradores.services import ( ` | Importa ` registrar_comprador_administrativo, editar_comprador ` desde ` compradores.services `. |
| 451 | ` registrar_comprador_administrativo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 448. |
| 454 | ` editar_comprador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 448. |
| 457 | ` ) ` | Delimita la estructura de la instrucción de la línea 448. |
| 466 | ` from ganado.models import ( ` | Importa ` Ganado, Lote, Raza, MovimientoLote ` desde ` ganado.models `. |
| 469 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 466. |
| 472 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 466. |
| 475 | ` Raza, ` | Aporta un valor o parte de la instrucción iniciada en la línea 466. |
| 478 | ` MovimientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 466. |
| 481 | ` ) ` | Delimita la estructura de la instrucción de la línea 466. |
| 487 | ` from ganado.services import ( ` | Importa ` registrar_ganado, ingresar_ganado_lote, trasladar_ganado_lote, retirar_ganado_lote, registrar_lote, editar_lote, archivar_lote ` desde ` ganado.services `. |
| 490 | ` registrar_ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 487. |
| 493 | ` ingresar_ganado_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 487. |
| 496 | ` trasladar_ganado_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 487. |
| 499 | ` retirar_ganado_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 487. |
| 502 | ` registrar_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 487. |
| 505 | ` editar_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 487. |
| 506 | ` archivar_lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 487. |
| 509 | ` ) ` | Delimita la estructura de la instrucción de la línea 487. |
| 518 | ` # ========================================== ` | Comentario o separador visual del código. |
| 521 | ` # TIPOS GRAPHQL ` | Comentario que describe ` TIPOS GRAPHQL `. |
| 524 | ` # ========================================== ` | Comentario o separador visual del código. |
| 530 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` GanadoType `. |
| 533 | ` class GanadoType: ` | Define la clase ` GanadoType `. |
| 536 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 539 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 542 | ` nombre_identificador: str ` | Declara el tipo ` str ` para ` nombre_identificador `. |
| 545 | ` raza: str ` | Declara el tipo ` str ` para ` raza `. |
| 548 | ` sexo: str ` | Declara el tipo ` str ` para ` sexo `. |
| 551 | ` precio: str ` | Declara el tipo ` str ` para ` precio `. |
| 560 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` GanadoAdministrativoType `. |
| 563 | ` class GanadoAdministrativoType: ` | Define la clase ` GanadoAdministrativoType `. |
| 566 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 569 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 572 | ` nombre_identificador: str ` | Declara el tipo ` str ` para ` nombre_identificador `. |
| 575 | ` raza: str ` | Declara el tipo ` str ` para ` raza `. |
| 578 | ` sexo: str ` | Declara el tipo ` str ` para ` sexo `. |
| 581 | ` fecha_nacimiento: date \| None ` | Declara el tipo ` date \| None ` para ` fecha_nacimiento `. |
| 584 | ` precio: str ` | Declara el tipo ` str ` para ` precio `. |
| 587 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 590 | ` publicado: bool ` | Declara el tipo ` bool ` para ` publicado `. |
| 593 | ` lote_actual: str \| None ` | Declara el tipo ` str \| None ` para ` lote_actual `. |
| 596 | ` fecha_registro: datetime ` | Declara el tipo ` datetime ` para ` fecha_registro `. |
| 605 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` EstadisticasDashboard `. |
| 608 | ` class EstadisticasDashboard: ` | Define la clase ` EstadisticasDashboard `. |
| 611 | ` ganado_registrado: int ` | Declara el tipo ` int ` para ` ganado_registrado `. |
| 614 | ` solicitudes_pendientes: int ` | Declara el tipo ` int ` para ` solicitudes_pendientes `. |
| 617 | ` ventas_realizadas: int ` | Declara el tipo ` int ` para ` ventas_realizadas `. |
| 620 | ` lotes_registrados: int ` | Declara el tipo ` int ` para ` lotes_registrados `. |
| 629 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` RazaAdministrativaType `. |
| 632 | ` class RazaAdministrativaType: ` | Define la clase ` RazaAdministrativaType `. |
| 635 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 638 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 641 | ` descripcion: str ` | Declara el tipo ` str ` para ` descripcion `. |
| 650 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` LoteActivoType `. |
| 653 | ` class LoteActivoType: ` | Define la clase ` LoteActivoType `. |
| 656 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 659 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 662 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 665 | ` descripcion: str ` | Declara el tipo ` str ` para ` descripcion `. |
| 674 | ` # ========================================== ` | Comentario o separador visual del código. |
| 677 | ` # COMPRADORES ADMINISTRATIVOS ` | Comentario que describe ` COMPRADORES ADMINISTRATIVOS `. |
| 683 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CompradorAdministrativoType `. |
| 686 | ` class CompradorAdministrativoType: ` | Define la clase ` CompradorAdministrativoType `. |
| 689 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 692 | ` nombres: str ` | Declara el tipo ` str ` para ` nombres `. |
| 695 | ` apellidos: str ` | Declara el tipo ` str ` para ` apellidos `. |
| 698 | ` ci_nit: str \| None ` | Declara el tipo ` str \| None ` para ` ci_nit `. |
| 701 | ` telefono: str ` | Declara el tipo ` str ` para ` telefono `. |
| 704 | ` email: str ` | Declara el tipo ` str ` para ` email `. |
| 707 | ` direccion: str ` | Declara el tipo ` str ` para ` direccion `. |
| 710 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 713 | ` fecha_registro: datetime ` | Declara el tipo ` datetime ` para ` fecha_registro `. |
| 722 | ` # ========================================== ` | Comentario o separador visual del código. |
| 725 | ` # GESTION ADMINISTRATIVA DE LOTES ` | Comentario que describe ` GESTION ADMINISTRATIVA DE LOTES `. |
| 728 | ` # ========================================== ` | Comentario o separador visual del código. |
| 737 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` LoteAdministrativoType `. |
| 740 | ` class LoteAdministrativoType: ` | Define la clase ` LoteAdministrativoType `. |
| 741 | ` archivado_en: datetime \| None = None ` | Asigna ` None ` a ` archivado_en `. |
| 744 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 747 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 750 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 753 | ` descripcion: str ` | Declara el tipo ` str ` para ` descripcion `. |
| 756 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 759 | ` total_animales: int ` | Declara el tipo ` int ` para ` total_animales `. |
| 762 | ` fecha_creacion: datetime ` | Declara el tipo ` datetime ` para ` fecha_creacion `. |
| 768 | ` cantidad_inicial: int = 0 ` | Asigna ` 0 ` a ` cantidad_inicial `. |
| 769 | ` machos_iniciales: int = 0 ` | Asigna ` 0 ` a ` machos_iniciales `. |
| 770 | ` hembras_iniciales: int = 0 ` | Asigna ` 0 ` a ` hembras_iniciales `. |
| 773 | ` fecha_inicio: date \| None = None ` | Asigna ` None ` a ` fecha_inicio `. |
| 785 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` DetalleLoteAdministrativoType `. |
| 788 | ` class DetalleLoteAdministrativoType: ` | Define la clase ` DetalleLoteAdministrativoType `. |
| 791 | ` lote: LoteAdministrativoType ` | Declara el tipo ` LoteAdministrativoType ` para ` lote `. |
| 794 | ` animales: List[GanadoAdministrativoType] ` | Declara el tipo ` List[GanadoAdministrativoType] ` para ` animales `. |
| 803 | ` # ========================================== ` | Comentario o separador visual del código. |
| 806 | ` # MOVIMIENTOS DEL GANADO ` | Comentario que describe ` MOVIMIENTOS DEL GANADO `. |
| 809 | ` # ========================================== ` | Comentario o separador visual del código. |
| 815 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` AnimalSolicitadoType `. |
| 818 | ` class AnimalSolicitadoType: ` | Define la clase ` AnimalSolicitadoType `. |
| 821 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 824 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 827 | ` nombre_identificador: str ` | Declara el tipo ` str ` para ` nombre_identificador `. |
| 830 | ` raza: str ` | Declara el tipo ` str ` para ` raza `. |
| 833 | ` sexo: str ` | Declara el tipo ` str ` para ` sexo `. |
| 836 | ` precio: str ` | Declara el tipo ` str ` para ` precio `. |
| 839 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 848 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` SolicitudAdministrativaType `. |
| 851 | ` class SolicitudAdministrativaType: ` | Define la clase ` SolicitudAdministrativaType `. |
| 854 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 857 | ` comprador: CompradorAdministrativoType ` | Declara el tipo ` CompradorAdministrativoType ` para ` comprador `. |
| 860 | ` fecha: datetime ` | Declara el tipo ` datetime ` para ` fecha `. |
| 863 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 866 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 869 | ` total_animales: int ` | Declara el tipo ` int ` para ` total_animales `. |
| 878 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` DetalleSolicitudAdministrativaType `. |
| 881 | ` class DetalleSolicitudAdministrativaType: ` | Define la clase ` DetalleSolicitudAdministrativaType `. |
| 884 | ` solicitud: SolicitudAdministrativaType ` | Declara el tipo ` SolicitudAdministrativaType ` para ` solicitud `. |
| 887 | ` animales: List[AnimalSolicitadoType] ` | Declara el tipo ` List[AnimalSolicitadoType] ` para ` animales `. |
| 896 | ` # ========================================== ` | Comentario o separador visual del código. |
| 899 | ` # RESERVAS ADMINISTRATIVAS ` | Comentario que describe ` RESERVAS ADMINISTRATIVAS `. |
| 902 | ` # ========================================== ` | Comentario o separador visual del código. |
| 908 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ReservaAdministrativaType `. |
| 911 | ` class ReservaAdministrativaType: ` | Define la clase ` ReservaAdministrativaType `. |
| 914 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 917 | ` comprador: CompradorAdministrativoType ` | Declara el tipo ` CompradorAdministrativoType ` para ` comprador `. |
| 920 | ` fecha_reserva: datetime ` | Declara el tipo ` datetime ` para ` fecha_reserva `. |
| 923 | ` fecha_vencimiento: datetime ` | Declara el tipo ` datetime ` para ` fecha_vencimiento `. |
| 926 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 929 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 932 | ` total_animales: int ` | Declara el tipo ` int ` para ` total_animales `. |
| 941 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` DetalleReservaAdministrativaType `. |
| 944 | ` class DetalleReservaAdministrativaType: ` | Define la clase ` DetalleReservaAdministrativaType `. |
| 947 | ` reserva: ReservaAdministrativaType ` | Declara el tipo ` ReservaAdministrativaType ` para ` reserva `. |
| 950 | ` animales: List[GanadoAdministrativoType] ` | Declara el tipo ` List[GanadoAdministrativoType] ` para ` animales `. |
| 959 | ` # ========================================== ` | Comentario o separador visual del código. |
| 962 | ` # BOVIMEC - VENTAS ADMINISTRATIVAS ` | Comentario que describe ` BOVIMEC - VENTAS ADMINISTRATIVAS `. |
| 965 | ` # ========================================== ` | Comentario o separador visual del código. |
| 971 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` VentaAdministrativaType `. |
| 974 | ` class VentaAdministrativaType: ` | Define la clase ` VentaAdministrativaType `. |
| 977 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 980 | ` numero_venta: str ` | Declara el tipo ` str ` para ` numero_venta `. |
| 983 | ` comprador: CompradorAdministrativoType ` | Declara el tipo ` CompradorAdministrativoType ` para ` comprador `. |
| 986 | ` fecha: datetime ` | Declara el tipo ` datetime ` para ` fecha `. |
| 989 | ` total: str ` | Declara el tipo ` str ` para ` total `. |
| 992 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 995 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 998 | ` total_animales: int ` | Declara el tipo ` int ` para ` total_animales `. |
| 1007 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` AnimalVendidoType `. |
| 1010 | ` class AnimalVendidoType: ` | Define la clase ` AnimalVendidoType `. |
| 1013 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 1016 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 1019 | ` nombre_identificador: str ` | Declara el tipo ` str ` para ` nombre_identificador `. |
| 1022 | ` raza: str ` | Declara el tipo ` str ` para ` raza `. |
| 1025 | ` precio_venta: str ` | Declara el tipo ` str ` para ` precio_venta `. |
| 1028 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 1037 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` DetalleVentaAdministrativaType `. |
| 1040 | ` class DetalleVentaAdministrativaType: ` | Define la clase ` DetalleVentaAdministrativaType `. |
| 1043 | ` venta: VentaAdministrativaType ` | Declara el tipo ` VentaAdministrativaType ` para ` venta `. |
| 1046 | ` animales: List[AnimalVendidoType] ` | Declara el tipo ` List[AnimalVendidoType] ` para ` animales `. |
| 1055 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MovimientoLoteType `. |
| 1058 | ` class MovimientoLoteType: ` | Define la clase ` MovimientoLoteType `. |
| 1061 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 1064 | ` tipo_movimiento: str ` | Declara el tipo ` str ` para ` tipo_movimiento `. |
| 1067 | ` lote_origen: str \| None ` | Declara el tipo ` str \| None ` para ` lote_origen `. |
| 1070 | ` lote_destino: str \| None ` | Declara el tipo ` str \| None ` para ` lote_destino `. |
| 1073 | ` fecha_movimiento: datetime ` | Declara el tipo ` datetime ` para ` fecha_movimiento `. |
| 1076 | ` motivo: str ` | Declara el tipo ` str ` para ` motivo `. |
| 1079 | ` usuario: str ` | Declara el tipo ` str ` para ` usuario `. |
| 1088 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` DetalleGanadoAdministrativoType `. |
| 1091 | ` class DetalleGanadoAdministrativoType: ` | Define la clase ` DetalleGanadoAdministrativoType `. |
| 1094 | ` animal: GanadoAdministrativoType ` | Declara el tipo ` GanadoAdministrativoType ` para ` animal `. |
| 1097 | ` movimientos: List[MovimientoLoteType] ` | Declara el tipo ` List[MovimientoLoteType] ` para ` movimientos `. |
| 1106 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1109 | ` # FUNCIONES AUXILIARES ` | Comentario que describe ` FUNCIONES AUXILIARES `. |
| 1112 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1118 | ` def convertir_ganado_publico( ` | Define la función ` convertir_ganado_publico ` con los parámetros ` animal `. |
| 1121 | ` animal: Ganado, ` | Especifica el valor o tipo de ` animal ` mediante ` Ganado `. |
| 1124 | ` ) -> GanadoType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 1118. |
| 1130 | ` return GanadoType( ` | Devuelve el resultado de ` GanadoType ` al llamador. |
| 1133 | ` id=str(animal.pk), ` | Asigna o pasa ` str(animal.pk) ` al nombre ` id `. |
| 1136 | ` codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` codigo `. |
| 1139 | ` nombre_identificador=animal.nombre_identificador, ` | Asigna o pasa ` animal.nombre_identificador ` al nombre ` nombre_identificador `. |
| 1142 | ` raza=animal.raza.nombre, ` | Asigna o pasa ` animal.raza.nombre ` al nombre ` raza `. |
| 1145 | ` sexo=animal.sexo, ` | Asigna o pasa ` animal.sexo ` al nombre ` sexo `. |
| 1148 | ` precio=str(animal.precio), ` | Asigna o pasa ` str(animal.precio) ` al nombre ` precio `. |
| 1151 | ` ) ` | Delimita la estructura de la instrucción de la línea 1130. |
| 1160 | ` def convertir_ganado_administrativo( ` | Define la función ` convertir_ganado_administrativo ` con los parámetros ` animal `. |
| 1163 | ` animal: Ganado, ` | Especifica el valor o tipo de ` animal ` mediante ` Ganado `. |
| 1166 | ` ) -> GanadoAdministrativoType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 1160. |
| 1172 | ` return GanadoAdministrativoType( ` | Devuelve el resultado de ` GanadoAdministrativoType ` al llamador. |
| 1175 | ` id=str(animal.pk), ` | Asigna o pasa ` str(animal.pk) ` al nombre ` id `. |
| 1178 | ` codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` codigo `. |
| 1181 | ` nombre_identificador=animal.nombre_identificador, ` | Asigna o pasa ` animal.nombre_identificador ` al nombre ` nombre_identificador `. |
| 1184 | ` raza=animal.raza.nombre, ` | Asigna o pasa ` animal.raza.nombre ` al nombre ` raza `. |
| 1187 | ` sexo=animal.sexo, ` | Asigna o pasa ` animal.sexo ` al nombre ` sexo `. |
| 1190 | ` fecha_nacimiento=animal.fecha_nacimiento, ` | Asigna o pasa ` animal.fecha_nacimiento ` al nombre ` fecha_nacimiento `. |
| 1193 | ` precio=str(animal.precio), ` | Asigna o pasa ` str(animal.precio) ` al nombre ` precio `. |
| 1196 | ` estado=animal.estado, ` | Asigna o pasa ` animal.estado ` al nombre ` estado `. |
| 1199 | ` publicado=animal.publicado, ` | Asigna o pasa ` animal.publicado ` al nombre ` publicado `. |
| 1202 | ` lote_actual=( ` | Asigna o pasa ` ( ` al nombre ` lote_actual `. |
| 1205 | ` str(animal.lote_actual) ` | Invoca ` str ` con los argumentos indicados. |
| 1208 | ` if animal.lote_actual_id is not None ` | Decide si ejecuta la rama según ` animal.lote_actual_id is not None `. |
| 1211 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 1214 | ` ), ` | Delimita la estructura de la instrucción de la línea 1172. |
| 1217 | ` fecha_registro=animal.fecha_registro, ` | Asigna o pasa ` animal.fecha_registro ` al nombre ` fecha_registro `. |
| 1220 | ` ) ` | Delimita la estructura de la instrucción de la línea 1172. |
| 1229 | ` def convertir_comprador_administrativo( ` | Define la función ` convertir_comprador_administrativo ` con los parámetros ` comprador `. |
| 1232 | ` comprador: Comprador, ` | Especifica el valor o tipo de ` comprador ` mediante ` Comprador `. |
| 1235 | ` ) -> CompradorAdministrativoType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 1229. |
| 1241 | ` return CompradorAdministrativoType( ` | Devuelve el resultado de ` CompradorAdministrativoType ` al llamador. |
| 1244 | ` id=str(comprador.pk), ` | Asigna o pasa ` str(comprador.pk) ` al nombre ` id `. |
| 1247 | ` nombres=comprador.nombres, ` | Asigna o pasa ` comprador.nombres ` al nombre ` nombres `. |
| 1250 | ` apellidos=comprador.apellidos, ` | Asigna o pasa ` comprador.apellidos ` al nombre ` apellidos `. |
| 1253 | ` ci_nit=comprador.ci_nit, ` | Asigna o pasa ` comprador.ci_nit ` al nombre ` ci_nit `. |
| 1256 | ` telefono=comprador.telefono, ` | Asigna o pasa ` comprador.telefono ` al nombre ` telefono `. |
| 1259 | ` email=comprador.email or "", ` | Asigna o pasa ` comprador.email or "" ` al nombre ` email `. |
| 1262 | ` direccion=comprador.direccion or "", ` | Asigna o pasa ` comprador.direccion or "" ` al nombre ` direccion `. |
| 1265 | ` estado=comprador.estado, ` | Asigna o pasa ` comprador.estado ` al nombre ` estado `. |
| 1268 | ` fecha_registro=comprador.fecha_registro, ` | Asigna o pasa ` comprador.fecha_registro ` al nombre ` fecha_registro `. |
| 1271 | ` ) ` | Delimita la estructura de la instrucción de la línea 1241. |
| 1280 | ` def convertir_solicitud_administrativa( ` | Define la función ` convertir_solicitud_administrativa ` con los parámetros ` solicitud `. |
| 1283 | ` solicitud: SolicitudCompra, ` | Especifica el valor o tipo de ` solicitud ` mediante ` SolicitudCompra `. |
| 1286 | ` ) -> SolicitudAdministrativaType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 1280. |
| 1292 | ` return SolicitudAdministrativaType( ` | Devuelve el resultado de ` SolicitudAdministrativaType ` al llamador. |
| 1295 | ` id=str(solicitud.pk), ` | Asigna o pasa ` str(solicitud.pk) ` al nombre ` id `. |
| 1298 | ` comprador=convertir_comprador_administrativo( ` | Asigna o pasa ` convertir_comprador_administrativo( ` al nombre ` comprador `. |
| 1301 | ` solicitud.comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 1292. |
| 1304 | ` ), ` | Delimita la estructura de la instrucción de la línea 1292. |
| 1307 | ` fecha=solicitud.fecha, ` | Asigna o pasa ` solicitud.fecha ` al nombre ` fecha `. |
| 1310 | ` estado=solicitud.estado, ` | Asigna o pasa ` solicitud.estado ` al nombre ` estado `. |
| 1313 | ` observacion=solicitud.observacion or "", ` | Asigna o pasa ` solicitud.observacion or "" ` al nombre ` observacion `. |
| 1316 | ` total_animales=solicitud.detalles.count(), ` | Asigna o pasa ` solicitud.detalles.count() ` al nombre ` total_animales `. |
| 1319 | ` ) ` | Delimita la estructura de la instrucción de la línea 1292. |
| 1328 | ` def convertir_animal_solicitado( ` | Define la función ` convertir_animal_solicitado ` con los parámetros ` detalle `. |
| 1331 | ` detalle: DetalleSolicitud, ` | Especifica el valor o tipo de ` detalle ` mediante ` DetalleSolicitud `. |
| 1334 | ` ) -> AnimalSolicitadoType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 1328. |
| 1340 | ` animal = detalle.ganado ` | Asigna ` detalle.ganado ` a ` animal `. |
| 1346 | ` return AnimalSolicitadoType( ` | Devuelve el resultado de ` AnimalSolicitadoType ` al llamador. |
| 1349 | ` id=str(animal.pk), ` | Asigna o pasa ` str(animal.pk) ` al nombre ` id `. |
| 1352 | ` codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` codigo `. |
| 1355 | ` nombre_identificador=animal.nombre_identificador, ` | Asigna o pasa ` animal.nombre_identificador ` al nombre ` nombre_identificador `. |
| 1358 | ` raza=animal.raza.nombre, ` | Asigna o pasa ` animal.raza.nombre ` al nombre ` raza `. |
| 1361 | ` sexo=animal.sexo, ` | Asigna o pasa ` animal.sexo ` al nombre ` sexo `. |
| 1364 | ` precio=str(animal.precio), ` | Asigna o pasa ` str(animal.precio) ` al nombre ` precio `. |
| 1367 | ` estado=animal.estado, ` | Asigna o pasa ` animal.estado ` al nombre ` estado `. |
| 1370 | ` ) ` | Delimita la estructura de la instrucción de la línea 1346. |
| 1379 | ` def convertir_reserva_administrativa( ` | Define la función ` convertir_reserva_administrativa ` con los parámetros ` reserva `. |
| 1382 | ` reserva: Reserva, ` | Especifica el valor o tipo de ` reserva ` mediante ` Reserva `. |
| 1385 | ` ) -> ReservaAdministrativaType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 1379. |
| 1391 | ` return ReservaAdministrativaType( ` | Devuelve el resultado de ` ReservaAdministrativaType ` al llamador. |
| 1394 | ` id=str(reserva.pk), ` | Asigna o pasa ` str(reserva.pk) ` al nombre ` id `. |
| 1397 | ` comprador=convertir_comprador_administrativo( ` | Asigna o pasa ` convertir_comprador_administrativo( ` al nombre ` comprador `. |
| 1400 | ` reserva.comprador_efectivo ` | Aporta un valor o parte de la instrucción iniciada en la línea 1391. |
| 1403 | ` ), ` | Delimita la estructura de la instrucción de la línea 1391. |
| 1406 | ` fecha_reserva=reserva.fecha_reserva, ` | Asigna o pasa ` reserva.fecha_reserva ` al nombre ` fecha_reserva `. |
| 1409 | ` fecha_vencimiento=reserva.fecha_vencimiento, ` | Asigna o pasa ` reserva.fecha_vencimiento ` al nombre ` fecha_vencimiento `. |
| 1412 | ` estado=reserva.estado, ` | Asigna o pasa ` reserva.estado ` al nombre ` estado `. |
| 1415 | ` observacion=reserva.observacion or "", ` | Asigna o pasa ` reserva.observacion or "" ` al nombre ` observacion `. |
| 1418 | ` total_animales=reserva.detalles.count(), ` | Asigna o pasa ` reserva.detalles.count() ` al nombre ` total_animales `. |
| 1421 | ` ) ` | Delimita la estructura de la instrucción de la línea 1391. |
| 1430 | ` def convertir_venta_administrativa( ` | Define la función ` convertir_venta_administrativa ` con los parámetros ` venta `. |
| 1433 | ` venta: Venta, ` | Especifica el valor o tipo de ` venta ` mediante ` Venta `. |
| 1436 | ` ) -> VentaAdministrativaType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 1430. |
| 1442 | ` movimiento_cabezas = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter(venta_id=venta.pk, tipo='VENTA').first ` a ` movimiento_cabezas `. |
| 1445 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 1442. |
| 1448 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 1451 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 1454 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 1457 | ` ) ` | Delimita la estructura de la instrucción de la línea 1442. |
| 1460 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 1463 | ` ) ` | Delimita la estructura de la instrucción de la línea 1442. |
| 1469 | ` return VentaAdministrativaType( ` | Devuelve el resultado de ` VentaAdministrativaType ` al llamador. |
| 1472 | ` id=str(venta.pk), ` | Asigna o pasa ` str(venta.pk) ` al nombre ` id `. |
| 1475 | ` numero_venta=venta.numero_venta, ` | Asigna o pasa ` venta.numero_venta ` al nombre ` numero_venta `. |
| 1478 | ` comprador=convertir_comprador_administrativo( ` | Asigna o pasa ` convertir_comprador_administrativo( ` al nombre ` comprador `. |
| 1481 | ` venta.comprador_efectivo ` | Aporta un valor o parte de la instrucción iniciada en la línea 1469. |
| 1484 | ` ), ` | Delimita la estructura de la instrucción de la línea 1469. |
| 1487 | ` fecha=venta.fecha, ` | Asigna o pasa ` venta.fecha ` al nombre ` fecha `. |
| 1490 | ` total=str(venta.total), ` | Asigna o pasa ` str(venta.total) ` al nombre ` total `. |
| 1493 | ` estado=venta.estado, ` | Asigna o pasa ` venta.estado ` al nombre ` estado `. |
| 1496 | ` observacion=venta.observacion or "", ` | Asigna o pasa ` venta.observacion or "" ` al nombre ` observacion `. |
| 1499 | ` total_animales=( ` | Asigna o pasa ` ( ` al nombre ` total_animales `. |
| 1502 | ` movimiento_cabezas.cantidad ` | Aporta un valor o parte de la instrucción iniciada en la línea 1469. |
| 1505 | ` if movimiento_cabezas is not None ` | Decide si ejecuta la rama según ` movimiento_cabezas is not None `. |
| 1508 | ` else venta.detalles.count() ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 1511 | ` ), ` | Delimita la estructura de la instrucción de la línea 1469. |
| 1514 | ` ) ` | Delimita la estructura de la instrucción de la línea 1469. |
| 1523 | ` def convertir_animal_vendido( ` | Define la función ` convertir_animal_vendido ` con los parámetros ` detalle `. |
| 1526 | ` detalle: DetalleVenta, ` | Especifica el valor o tipo de ` detalle ` mediante ` DetalleVenta `. |
| 1529 | ` ) -> AnimalVendidoType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 1523. |
| 1535 | ` animal = detalle.ganado ` | Asigna ` detalle.ganado ` a ` animal `. |
| 1541 | ` return AnimalVendidoType( ` | Devuelve el resultado de ` AnimalVendidoType ` al llamador. |
| 1544 | ` id=str(animal.pk), ` | Asigna o pasa ` str(animal.pk) ` al nombre ` id `. |
| 1547 | ` codigo=animal.codigo, ` | Asigna o pasa ` animal.codigo ` al nombre ` codigo `. |
| 1550 | ` nombre_identificador=animal.nombre_identificador, ` | Asigna o pasa ` animal.nombre_identificador ` al nombre ` nombre_identificador `. |
| 1553 | ` raza=animal.raza.nombre, ` | Asigna o pasa ` animal.raza.nombre ` al nombre ` raza `. |
| 1556 | ` precio_venta=str(detalle.precio_venta), ` | Asigna o pasa ` str(detalle.precio_venta) ` al nombre ` precio_venta `. |
| 1559 | ` estado=animal.estado, ` | Asigna o pasa ` animal.estado ` al nombre ` estado `. |
| 1562 | ` ) ` | Delimita la estructura de la instrucción de la línea 1541. |
| 1571 | ` def convertir_movimiento( ` | Define la función ` convertir_movimiento ` con los parámetros ` movimiento `. |
| 1574 | ` movimiento: MovimientoLote, ` | Especifica el valor o tipo de ` movimiento ` mediante ` MovimientoLote `. |
| 1577 | ` ) -> MovimientoLoteType: ` | Aporta un valor o parte de la instrucción iniciada en la línea 1571. |
| 1583 | ` return MovimientoLoteType( ` | Devuelve el resultado de ` MovimientoLoteType ` al llamador. |
| 1586 | ` id=str(movimiento.pk), ` | Asigna o pasa ` str(movimiento.pk) ` al nombre ` id `. |
| 1589 | ` tipo_movimiento=movimiento.tipo_movimiento, ` | Asigna o pasa ` movimiento.tipo_movimiento ` al nombre ` tipo_movimiento `. |
| 1592 | ` lote_origen=( ` | Asigna o pasa ` ( ` al nombre ` lote_origen `. |
| 1595 | ` str(movimiento.lote_origen) ` | Invoca ` str ` con los argumentos indicados. |
| 1598 | ` if movimiento.lote_origen_id is not None ` | Decide si ejecuta la rama según ` movimiento.lote_origen_id is not None `. |
| 1601 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 1604 | ` ), ` | Delimita la estructura de la instrucción de la línea 1583. |
| 1607 | ` lote_destino=( ` | Asigna o pasa ` ( ` al nombre ` lote_destino `. |
| 1610 | ` str(movimiento.lote_destino) ` | Invoca ` str ` con los argumentos indicados. |
| 1613 | ` if movimiento.lote_destino_id is not None ` | Decide si ejecuta la rama según ` movimiento.lote_destino_id is not None `. |
| 1616 | ` else None ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 1619 | ` ), ` | Delimita la estructura de la instrucción de la línea 1583. |
| 1622 | ` fecha_movimiento=movimiento.fecha_movimiento, ` | Asigna o pasa ` movimiento.fecha_movimiento ` al nombre ` fecha_movimiento `. |
| 1625 | ` motivo=movimiento.motivo, ` | Asigna o pasa ` movimiento.motivo ` al nombre ` motivo `. |
| 1628 | ` usuario=( ` | Asigna o pasa ` ( ` al nombre ` usuario `. |
| 1631 | ` movimiento.usuario.get_username() ` | Invoca ` movimiento.usuario.get_username ` con los argumentos indicados. |
| 1634 | ` if movimiento.usuario_id is not None ` | Decide si ejecuta la rama según ` movimiento.usuario_id is not None `. |
| 1637 | ` else "Sin usuario" ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 1640 | ` ), ` | Delimita la estructura de la instrucción de la línea 1583. |
| 1643 | ` ) ` | Delimita la estructura de la instrucción de la línea 1583. |
| 1649 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1652 | ` # TIPOS GRAPHQL DE LOGISTICA ` | Comentario que describe ` TIPOS GRAPHQL DE LOGISTICA `. |
| 1655 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1661 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` RutaLogisticaType `. |
| 1664 | ` class RutaLogisticaType: ` | Define la clase ` RutaLogisticaType `. |
| 1667 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 1670 | ` origen: str ` | Declara el tipo ` str ` para ` origen `. |
| 1673 | ` destino: str ` | Declara el tipo ` str ` para ` destino `. |
| 1676 | ` distancia_km: str ` | Declara el tipo ` str ` para ` distancia_km `. |
| 1679 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 1688 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` RutaLogisticaResultado `. |
| 1691 | ` class RutaLogisticaResultado: ` | Define la clase ` RutaLogisticaResultado `. |
| 1694 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 1697 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 1700 | ` ruta: RutaLogisticaType \| None ` | Declara el tipo ` RutaLogisticaType \| None ` para ` ruta `. |
| 1709 | ` def convertir_ruta_logistica(ruta): ` | Define la función ` convertir_ruta_logistica ` con los parámetros ` ruta `. |
| 1712 | ` return RutaLogisticaType( ` | Devuelve el resultado de ` RutaLogisticaType ` al llamador. |
| 1715 | ` id=strawberry.ID(str(ruta.pk)), ` | Asigna o pasa ` strawberry.ID(str(ruta.pk)) ` al nombre ` id `. |
| 1718 | ` origen=ruta.origen, ` | Asigna o pasa ` ruta.origen ` al nombre ` origen `. |
| 1721 | ` destino=ruta.destino, ` | Asigna o pasa ` ruta.destino ` al nombre ` destino `. |
| 1724 | ` distancia_km=str(ruta.distancia_km), ` | Asigna o pasa ` str(ruta.distancia_km) ` al nombre ` distancia_km `. |
| 1727 | ` estado=ruta.estado, ` | Asigna o pasa ` ruta.estado ` al nombre ` estado `. |
| 1730 | ` ) ` | Delimita la estructura de la instrucción de la línea 1712. |
| 1733 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1736 | ` # TIPOS GRAPHQL DE TRANSPORTES ` | Comentario que describe ` TIPOS GRAPHQL DE TRANSPORTES `. |
| 1739 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1745 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` TransporteLogisticaType `. |
| 1748 | ` class TransporteLogisticaType: ` | Define la clase ` TransporteLogisticaType `. |
| 1751 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 1754 | ` ruta: RutaLogisticaType ` | Declara el tipo ` RutaLogisticaType ` para ` ruta `. |
| 1757 | ` fecha: str ` | Declara el tipo ` str ` para ` fecha `. |
| 1760 | ` conductor: str ` | Declara el tipo ` str ` para ` conductor `. |
| 1763 | ` transportista: str ` | Declara el tipo ` str ` para ` transportista `. |
| 1766 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 1775 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` TransporteLogisticaResultado `. |
| 1778 | ` class TransporteLogisticaResultado: ` | Define la clase ` TransporteLogisticaResultado `. |
| 1781 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 1784 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 1787 | ` transporte: TransporteLogisticaType \| None ` | Declara el tipo ` TransporteLogisticaType \| None ` para ` transporte `. |
| 1796 | ` def convertir_transporte_logistica(transporte): ` | Define la función ` convertir_transporte_logistica ` con los parámetros ` transporte `. |
| 1799 | ` return TransporteLogisticaType( ` | Devuelve el resultado de ` TransporteLogisticaType ` al llamador. |
| 1802 | ` id=strawberry.ID(str(transporte.pk)), ` | Asigna o pasa ` strawberry.ID(str(transporte.pk)) ` al nombre ` id `. |
| 1805 | ` ruta=convertir_ruta_logistica(transporte.ruta), ` | Asigna o pasa ` convertir_ruta_logistica(transporte.ruta) ` al nombre ` ruta `. |
| 1808 | ` fecha=transporte.fecha.isoformat(), ` | Asigna o pasa ` transporte.fecha.isoformat() ` al nombre ` fecha `. |
| 1811 | ` conductor=transporte.conductor, ` | Asigna o pasa ` transporte.conductor ` al nombre ` conductor `. |
| 1814 | ` transportista=transporte.transportista, ` | Asigna o pasa ` transporte.transportista ` al nombre ` transportista `. |
| 1817 | ` estado=transporte.estado, ` | Asigna o pasa ` transporte.estado ` al nombre ` estado `. |
| 1820 | ` ) ` | Delimita la estructura de la instrucción de la línea 1799. |
| 1823 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1826 | ` # TIPOS GRAPHQL DE ASIGNACION DE GANADO ` | Comentario que describe ` TIPOS GRAPHQL DE ASIGNACION DE GANADO `. |
| 1829 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1835 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` GanadoAsignadoTransporteType `. |
| 1838 | ` class GanadoAsignadoTransporteType: ` | Define la clase ` GanadoAsignadoTransporteType `. |
| 1841 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 1844 | ` transporte_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` transporte_id `. |
| 1847 | ` ganado_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` ganado_id `. |
| 1856 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` AsignacionGanadoResultado `. |
| 1859 | ` class AsignacionGanadoResultado: ` | Define la clase ` AsignacionGanadoResultado `. |
| 1862 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 1865 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 1868 | ` asignacion: GanadoAsignadoTransporteType \| None ` | Declara el tipo ` GanadoAsignadoTransporteType \| None ` para ` asignacion `. |
| 1877 | ` def convertir_asignacion_ganado(asignacion): ` | Define la función ` convertir_asignacion_ganado ` con los parámetros ` asignacion `. |
| 1880 | ` return GanadoAsignadoTransporteType( ` | Devuelve el resultado de ` GanadoAsignadoTransporteType ` al llamador. |
| 1883 | ` id=strawberry.ID(str(asignacion.pk)), ` | Asigna o pasa ` strawberry.ID(str(asignacion.pk)) ` al nombre ` id `. |
| 1886 | ` transporte_id=strawberry.ID(str(asignacion.transporte_id)), ` | Asigna o pasa ` strawberry.ID(str(asignacion.transporte_id)) ` al nombre ` transporte_id `. |
| 1889 | ` ganado_id=strawberry.ID(str(asignacion.ganado_id)), ` | Asigna o pasa ` strawberry.ID(str(asignacion.ganado_id)) ` al nombre ` ganado_id `. |
| 1892 | ` ) ` | Delimita la estructura de la instrucción de la línea 1880. |
| 1901 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1904 | ` # CONSULTAS GRAPHQL ` | Comentario que describe ` CONSULTAS GRAPHQL `. |
| 1907 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1913 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1916 | ` # LOGISTICA - COSTOS DE TRANSPORTE ` | Comentario que describe ` LOGISTICA - COSTOS DE TRANSPORTE `. |
| 1919 | ` # ========================================== ` | Comentario o separador visual del código. |
| 1925 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CostoTransporteType `. |
| 1928 | ` class CostoTransporteType: ` | Define la clase ` CostoTransporteType `. |
| 1931 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 1934 | ` transporte_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` transporte_id `. |
| 1937 | ` tipo_costo: str ` | Declara el tipo ` str ` para ` tipo_costo `. |
| 1940 | ` descripcion: str ` | Declara el tipo ` str ` para ` descripcion `. |
| 1943 | ` monto: str ` | Declara el tipo ` str ` para ` monto `. |
| 1952 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CostoTransporteResultado `. |
| 1955 | ` class CostoTransporteResultado: ` | Define la clase ` CostoTransporteResultado `. |
| 1958 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 1961 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 1964 | ` costo: CostoTransporteType \| None ` | Declara el tipo ` CostoTransporteType \| None ` para ` costo `. |
| 1973 | ` def convertir_costo_transporte(costo): ` | Define la función ` convertir_costo_transporte ` con los parámetros ` costo `. |
| 1976 | ` return CostoTransporteType( ` | Devuelve el resultado de ` CostoTransporteType ` al llamador. |
| 1979 | ` id=strawberry.ID(str(costo.pk)), ` | Asigna o pasa ` strawberry.ID(str(costo.pk)) ` al nombre ` id `. |
| 1982 | ` transporte_id=strawberry.ID(str(costo.transporte_id)), ` | Asigna o pasa ` strawberry.ID(str(costo.transporte_id)) ` al nombre ` transporte_id `. |
| 1985 | ` tipo_costo=costo.tipo_costo, ` | Asigna o pasa ` costo.tipo_costo ` al nombre ` tipo_costo `. |
| 1988 | ` descripcion=costo.descripcion or "", ` | Asigna o pasa ` costo.descripcion or "" ` al nombre ` descripcion `. |
| 1991 | ` monto=str(costo.monto), ` | Asigna o pasa ` str(costo.monto) ` al nombre ` monto `. |
| 1994 | ` ) ` | Delimita la estructura de la instrucción de la línea 1976. |
| 1997 | ` from ganado.reportes_graphql_v2 import ConsultasReportesV2 ` | Importa ` ConsultasReportesV2 ` desde ` ganado.reportes_graphql_v2 `. |
| 1998 | ` from ganado.informe_control_graphql_v2 import ConsultasInformeControlLoteV2 ` | Importa ` ConsultasInformeControlLoteV2 ` desde ` ganado.informe_control_graphql_v2 `. |
| 2001 | ` from comercial.cobros_lote_graphql_v2 import ( ` | Importa ` ConsultasCobrosLoteV2, MutacionesCobrosLoteV2 ` desde ` comercial.cobros_lote_graphql_v2 `. |
| 2004 | ` ConsultasCobrosLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2001. |
| 2007 | ` MutacionesCobrosLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2001. |
| 2010 | ` ) ` | Delimita la estructura de la instrucción de la línea 2001. |
| 2013 | ` from comercial.cobros_entregas_cabezas_graphql_v2 import ( ` | Importa ` ConsultasCobrosEntregasCabezasV2, MutacionesCobrosEntregasCabezasV2 ` desde ` comercial.cobros_entregas_cabezas_graphql_v2 `. |
| 2016 | ` ConsultasCobrosEntregasCabezasV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2013. |
| 2019 | ` MutacionesCobrosEntregasCabezasV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2013. |
| 2022 | ` ) ` | Delimita la estructura de la instrucción de la línea 2013. |
| 2025 | ` from finanzas.balance_lote_graphql_v2 import ConsultasBalanceLoteV2 ` | Importa ` ConsultasBalanceLoteV2 ` desde ` finanzas.balance_lote_graphql_v2 `. |
| 2026 | ` from finanzas.compras_cabezas_mensuales_graphql_v2 import ConsultasComprasCabezasMensualesV2 ` | Importa ` ConsultasComprasCabezasMensualesV2 ` desde ` finanzas.compras_cabezas_mensuales_graphql_v2 `. |
| 2028 | ` from finanzas.valoracion_cabezas_graphql_v2 import ConsultasValoracionCabezasV2 ` | Importa ` ConsultasValoracionCabezasV2 ` desde ` finanzas.valoracion_cabezas_graphql_v2 `. |
| 2034 | ` from comercial.ventas_lote_graphql_v2 import ConsultasVentasLoteV2 ` | Importa ` ConsultasVentasLoteV2 ` desde ` comercial.ventas_lote_graphql_v2 `. |
| 2040 | ` # ================================================== ` | Comentario o separador visual del código. |
| 2043 | ` # BOVIMEC-V2 \| GRAPHQL DE INGRESOS ADICIONALES ` | Comentario que describe ` BOVIMEC-V2 \| GRAPHQL DE INGRESOS ADICIONALES `. |
| 2046 | ` # ================================================== ` | Comentario o separador visual del código. |
| 2052 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` IngresoAdicionalLoteTipoV2 `. |
| 2055 | ` class IngresoAdicionalLoteTipoV2: ` | Define la clase ` IngresoAdicionalLoteTipoV2 `. |
| 2058 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 2061 | ` categoria: str ` | Declara el tipo ` str ` para ` categoria `. |
| 2064 | ` concepto: str ` | Declara el tipo ` str ` para ` concepto `. |
| 2067 | ` cantidad: str ` | Declara el tipo ` str ` para ` cantidad `. |
| 2070 | ` unidad: str ` | Declara el tipo ` str ` para ` unidad `. |
| 2073 | ` precio_unitario: str ` | Declara el tipo ` str ` para ` precio_unitario `. |
| 2076 | ` total: str ` | Declara el tipo ` str ` para ` total `. |
| 2079 | ` fecha: FechaIngreso ` | Declara el tipo ` FechaIngreso ` para ` fecha `. |
| 2082 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 2091 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` NuevoIngresoAdicionalLoteV2Input `. |
| 2094 | ` class NuevoIngresoAdicionalLoteV2Input: ` | Define la clase ` NuevoIngresoAdicionalLoteV2Input `. |
| 2097 | ` lote_id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` lote_id `. |
| 2100 | ` categoria: str ` | Declara el tipo ` str ` para ` categoria `. |
| 2103 | ` concepto: str ` | Declara el tipo ` str ` para ` concepto `. |
| 2106 | ` cantidad: str ` | Declara el tipo ` str ` para ` cantidad `. |
| 2109 | ` unidad: str ` | Declara el tipo ` str ` para ` unidad `. |
| 2112 | ` precio_unitario: str ` | Declara el tipo ` str ` para ` precio_unitario `. |
| 2115 | ` fecha: FechaIngreso ` | Declara el tipo ` FechaIngreso ` para ` fecha `. |
| 2118 | ` observacion: str = "" ` | Asigna ` '' ` a ` observacion `. |
| 2127 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoIngresoAdicionalLoteV2 `. |
| 2130 | ` class ResultadoIngresoAdicionalLoteV2: ` | Define la clase ` ResultadoIngresoAdicionalLoteV2 `. |
| 2133 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 2136 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 2139 | ` ingreso_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` ingreso_id `. |
| 2148 | ` def _verificar_admin_ingresos(info: strawberry.Info): ` | Define la función ` _verificar_admin_ingresos ` con los parámetros ` info `. |
| 2151 | ` contexto = info.context ` | Asigna ` info.context ` a ` contexto `. |
| 2157 | ` if isinstance(contexto, dict): ` | Ejecuta esta rama si se cumple ` isinstance(contexto, dict) `. |
| 2160 | ` peticion = contexto.get("request") ` | Asigna ` contexto.get('request') ` a ` peticion `. |
| 2163 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 2166 | ` peticion = getattr( ` | Asigna el resultado de ` getattr ` a ` peticion `. |
| 2169 | ` contexto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2166. |
| 2172 | ` "request", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2166. |
| 2175 | ` contexto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2166. |
| 2178 | ` ) ` | Delimita la estructura de la instrucción de la línea 2166. |
| 2184 | ` usuario = getattr(peticion, "user", None) ` | Asigna ` getattr(peticion, 'user', None) ` a ` usuario `. |
| 2190 | ` if ( ` | Ejecuta esta rama si se cumple ` usuario is None or not getattr(usuario, 'is_authenticated', False) or (not getattr(usuario, 'is_active', False)) or (not (getattr(usua… `. |
| 2193 | ` usuario is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 2190. |
| 2196 | ` or not getattr( ` | Invoca ` getattr ` con los argumentos indicados. |
| 2199 | ` usuario, "is_authenticated", False ` | Aporta un valor o parte de la instrucción iniciada en la línea 2190. |
| 2202 | ` ) ` | Delimita la estructura de la instrucción de la línea 2190. |
| 2205 | ` or not getattr(usuario, "is_active", False) ` | Invoca ` getattr ` con los argumentos indicados. |
| 2208 | ` or not ( ` | Aporta un valor o parte de la instrucción iniciada en la línea 2190. |
| 2211 | ` getattr(usuario, "is_staff", False) ` | Invoca ` getattr ` con los argumentos indicados. |
| 2214 | ` or getattr( ` | Invoca ` getattr ` con los argumentos indicados. |
| 2217 | ` usuario, "is_superuser", False ` | Aporta un valor o parte de la instrucción iniciada en la línea 2190. |
| 2220 | ` ) ` | Delimita la estructura de la instrucción de la línea 2190. |
| 2223 | ` ) ` | Delimita la estructura de la instrucción de la línea 2190. |
| 2226 | ` ): ` | Delimita la estructura de la instrucción de la línea 2190. |
| 2229 | ` raise PermissionError( ` | Lanza la excepción el resultado de ` PermissionError `. |
| 2232 | ` "Se requiere sesión administrativa." ` | Aporta un valor o parte de la instrucción iniciada en la línea 2229. |
| 2235 | ` ) ` | Delimita la estructura de la instrucción de la línea 2229. |
| 2244 | ` def _convertir_ingreso_tipo( ` | Define la función ` _convertir_ingreso_tipo ` con los parámetros ` ingreso `. |
| 2247 | ` ingreso: ModeloIngresoAdicional, ` | Especifica el valor o tipo de ` ingreso ` mediante ` ModeloIngresoAdicional `. |
| 2250 | ` ) -> IngresoAdicionalLoteTipoV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 2244. |
| 2253 | ` return IngresoAdicionalLoteTipoV2( ` | Devuelve el resultado de ` IngresoAdicionalLoteTipoV2 ` al llamador. |
| 2256 | ` id=str(ingreso.pk), ` | Asigna o pasa ` str(ingreso.pk) ` al nombre ` id `. |
| 2259 | ` categoria=ingreso.categoria, ` | Asigna o pasa ` ingreso.categoria ` al nombre ` categoria `. |
| 2262 | ` concepto=ingreso.concepto, ` | Asigna o pasa ` ingreso.concepto ` al nombre ` concepto `. |
| 2265 | ` cantidad=str(ingreso.cantidad), ` | Asigna o pasa ` str(ingreso.cantidad) ` al nombre ` cantidad `. |
| 2268 | ` unidad=ingreso.unidad, ` | Asigna o pasa ` ingreso.unidad ` al nombre ` unidad `. |
| 2271 | ` precio_unitario=str( ` | Asigna o pasa ` str( ` al nombre ` precio_unitario `. |
| 2274 | ` ingreso.precio_unitario ` | Aporta un valor o parte de la instrucción iniciada en la línea 2253. |
| 2277 | ` ), ` | Delimita la estructura de la instrucción de la línea 2253. |
| 2280 | ` total=str(ingreso.total), ` | Asigna o pasa ` str(ingreso.total) ` al nombre ` total `. |
| 2283 | ` fecha=ingreso.fecha, ` | Asigna o pasa ` ingreso.fecha ` al nombre ` fecha `. |
| 2286 | ` observacion=ingreso.observacion or "", ` | Asigna o pasa ` ingreso.observacion or "" ` al nombre ` observacion `. |
| 2289 | ` ) ` | Delimita la estructura de la instrucción de la línea 2253. |
| 2295 | ` # ================================================== ` | Comentario o separador visual del código. |
| 2298 | ` # BOVIMEC-V2 \| PESAJE GRUPAL GRAPHQL ` | Comentario que describe ` BOVIMEC-V2 \| PESAJE GRUPAL GRAPHQL `. |
| 2301 | ` # ================================================== ` | Comentario o separador visual del código. |
| 2307 | ` from datetime import date as FechaPesajeGrupal ` | Importa ` date como FechaPesajeGrupal ` desde ` datetime `. |
| 2313 | ` from decimal import ( ` | Importa ` Decimal como DecimalPesajeGrupal, InvalidOperation como ErrorDecimalPesaje ` desde ` decimal `. |
| 2316 | ` Decimal as DecimalPesajeGrupal, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2313. |
| 2319 | ` InvalidOperation as ErrorDecimalPesaje, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2313. |
| 2322 | ` ) ` | Delimita la estructura de la instrucción de la línea 2313. |
| 2328 | ` from django.core.exceptions import ( ` | Importa ` ValidationError como ErrorValidacionPesaje ` desde ` django.core.exceptions `. |
| 2331 | ` ValidationError as ErrorValidacionPesaje, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2328. |
| 2334 | ` ) ` | Delimita la estructura de la instrucción de la línea 2328. |
| 2340 | ` from django.db import transaction as TransaccionPesaje ` | Importa ` transaction como TransaccionPesaje ` desde ` django.db `. |
| 2343 | ` from django.utils import timezone as ZonaPesaje ` | Importa ` timezone como ZonaPesaje ` desde ` django.utils `. |
| 2349 | ` from ganado.models import ( ` | Importa ` Lote como LotePesajeGrupal, PesajeGrupalLote ` desde ` ganado.models `. |
| 2352 | ` Lote as LotePesajeGrupal, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2349. |
| 2355 | ` PesajeGrupalLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2349. |
| 2358 | ` ) ` | Delimita la estructura de la instrucción de la línea 2349. |
| 2367 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` PesajeGrupalLoteV2Tipo `. |
| 2370 | ` class PesajeGrupalLoteV2Tipo: ` | Define la clase ` PesajeGrupalLoteV2Tipo `. |
| 2373 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 2376 | ` cantidad_bovinos: int ` | Declara el tipo ` int ` para ` cantidad_bovinos `. |
| 2379 | ` peso_promedio_kg: str ` | Declara el tipo ` str ` para ` peso_promedio_kg `. |
| 2382 | ` fecha_pesaje: FechaPesajeGrupal ` | Declara el tipo ` FechaPesajeGrupal ` para ` fecha_pesaje `. |
| 2385 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 2394 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` RegistrarPesajeGrupalLoteV2Resultado `. |
| 2397 | ` class RegistrarPesajeGrupalLoteV2Resultado: ` | Define la clase ` RegistrarPesajeGrupalLoteV2Resultado `. |
| 2400 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 2403 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 2406 | ` pesaje_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` pesaje_id `. |
| 2415 | ` def convertir_pesaje_grupal_lote_v2( ` | Define la función ` convertir_pesaje_grupal_lote_v2 ` con los parámetros ` registro `. |
| 2418 | ` registro: PesajeGrupalLote, ` | Especifica el valor o tipo de ` registro ` mediante ` PesajeGrupalLote `. |
| 2421 | ` ) -> PesajeGrupalLoteV2Tipo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 2415. |
| 2424 | ` return PesajeGrupalLoteV2Tipo( ` | Devuelve el resultado de ` PesajeGrupalLoteV2Tipo ` al llamador. |
| 2427 | ` id=str(registro.pk), ` | Asigna o pasa ` str(registro.pk) ` al nombre ` id `. |
| 2430 | ` cantidad_bovinos=registro.cantidad_bovinos, ` | Asigna o pasa ` registro.cantidad_bovinos ` al nombre ` cantidad_bovinos `. |
| 2433 | ` peso_promedio_kg=str(registro.peso_promedio_kg), ` | Asigna o pasa ` str(registro.peso_promedio_kg) ` al nombre ` peso_promedio_kg `. |
| 2436 | ` fecha_pesaje=registro.fecha_pesaje, ` | Asigna o pasa ` registro.fecha_pesaje ` al nombre ` fecha_pesaje `. |
| 2439 | ` observacion=registro.observacion, ` | Asigna o pasa ` registro.observacion ` al nombre ` observacion `. |
| 2442 | ` ) ` | Delimita la estructura de la instrucción de la línea 2424. |
| 2448 | ` # ============================================== ` | Comentario o separador visual del código. |
| 2451 | ` # TRATAMIENTOS V2 - TIPOS GRAPHQL ` | Comentario que describe ` TRATAMIENTOS V2 - TIPOS GRAPHQL `. |
| 2454 | ` # ============================================== ` | Comentario o separador visual del código. |
| 2460 | ` from datetime import ( ` | Importa ` date como FechaTratamientoV2, time como HoraTratamientoV2 ` desde ` datetime `. |
| 2463 | ` date as FechaTratamientoV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2460. |
| 2466 | ` time as HoraTratamientoV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2460. |
| 2469 | ` ) ` | Delimita la estructura de la instrucción de la línea 2460. |
| 2475 | ` from decimal import ( ` | Importa ` Decimal como DecimalTratamientoV2 ` desde ` decimal `. |
| 2478 | ` Decimal as DecimalTratamientoV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2475. |
| 2481 | ` ) ` | Delimita la estructura de la instrucción de la línea 2475. |
| 2487 | ` from django.core.exceptions import ( ` | Importa ` ValidationError como ErrorTratamientoV2 ` desde ` django.core.exceptions `. |
| 2490 | ` ValidationError as ErrorTratamientoV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2487. |
| 2493 | ` ) ` | Delimita la estructura de la instrucción de la línea 2487. |
| 2499 | ` from ganado.models import ( ` | Importa ` Lote, TratamientoLote ` desde ` ganado.models `. |
| 2502 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2499. |
| 2505 | ` TratamientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2499. |
| 2508 | ` ) ` | Delimita la estructura de la instrucción de la línea 2499. |
| 2514 | ` import re ` | Importa ` re `. |
| 2523 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` TratamientoLoteV2Tipo `. |
| 2526 | ` class TratamientoLoteV2Tipo: ` | Define la clase ` TratamientoLoteV2Tipo `. |
| 2529 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 2532 | ` fecha: FechaTratamientoV2 ` | Declara el tipo ` FechaTratamientoV2 ` para ` fecha `. |
| 2535 | ` tipo: str ` | Declara el tipo ` str ` para ` tipo `. |
| 2538 | ` medicamento: str ` | Declara el tipo ` str ` para ` medicamento `. |
| 2541 | ` dosis: str ` | Declara el tipo ` str ` para ` dosis `. |
| 2544 | ` unidad: str ` | Declara el tipo ` str ` para ` unidad `. |
| 2547 | ` via: str ` | Declara el tipo ` str ` para ` via `. |
| 2550 | ` duracion_dias: int ` | Declara el tipo ` int ` para ` duracion_dias `. |
| 2553 | ` hora: str ` | Declara el tipo ` str ` para ` hora `. |
| 2556 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 2565 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoTratamientoLoteV2 `. |
| 2568 | ` class ResultadoTratamientoLoteV2: ` | Define la clase ` ResultadoTratamientoLoteV2 `. |
| 2571 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 2574 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 2577 | ` tratamiento_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` tratamiento_id `. |
| 2583 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2586 | ` # CONVERSION ALIMENTICIA V2 - GRAPHQL ` | Comentario que describe ` CONVERSION ALIMENTICIA V2 - GRAPHQL `. |
| 2589 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2595 | ` from datetime import date as FechaConversionV2 ` | Importa ` date como FechaConversionV2 ` desde ` datetime `. |
| 2598 | ` from decimal import ( ` | Importa ` Decimal como DecimalConversionV2, InvalidOperation como DecimalInvalidoConversionV2 ` desde ` decimal `. |
| 2601 | ` Decimal as DecimalConversionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2598. |
| 2604 | ` InvalidOperation as DecimalInvalidoConversionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2598. |
| 2607 | ` ) ` | Delimita la estructura de la instrucción de la línea 2598. |
| 2613 | ` from django.core.exceptions import ( ` | Importa ` ValidationError como ErrorConversionV2 ` desde ` django.core.exceptions `. |
| 2616 | ` ValidationError as ErrorConversionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2613. |
| 2619 | ` ) ` | Delimita la estructura de la instrucción de la línea 2613. |
| 2625 | ` from django.db import ( ` | Importa ` transaction como TransaccionConversionV2, IntegrityError como ErrorIntegridadConversionV2 ` desde ` django.db `. |
| 2628 | ` transaction as TransaccionConversionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2625. |
| 2631 | ` IntegrityError as ErrorIntegridadConversionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2625. |
| 2634 | ` ) ` | Delimita la estructura de la instrucción de la línea 2625. |
| 2640 | ` from django.utils import timezone as ZonaConversionV2 ` | Importa ` timezone como ZonaConversionV2 ` desde ` django.utils `. |
| 2646 | ` from ganado.models import ConversionAlimenticiaLote ` | Importa ` ConversionAlimenticiaLote ` desde ` ganado.models `. |
| 2652 | ` import re ` | Importa ` re `. |
| 2661 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConversionLoteV2Tipo `. |
| 2664 | ` class ConversionLoteV2Tipo: ` | Define la clase ` ConversionLoteV2Tipo `. |
| 2667 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 2670 | ` fecha_inicio: FechaConversionV2 ` | Declara el tipo ` FechaConversionV2 ` para ` fecha_inicio `. |
| 2673 | ` fecha_fin: FechaConversionV2 ` | Declara el tipo ` FechaConversionV2 ` para ` fecha_fin `. |
| 2676 | ` cantidad_bovinos: int ` | Declara el tipo ` int ` para ` cantidad_bovinos `. |
| 2679 | ` peso_inicial_kg: str ` | Declara el tipo ` str ` para ` peso_inicial_kg `. |
| 2682 | ` peso_final_kg: str ` | Declara el tipo ` str ` para ` peso_final_kg `. |
| 2685 | ` alimento_consumido_kg: str ` | Declara el tipo ` str ` para ` alimento_consumido_kg `. |
| 2688 | ` conversion_alimenticia: str ` | Declara el tipo ` str ` para ` conversion_alimenticia `. |
| 2691 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 2700 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoConversionLoteV2 `. |
| 2703 | ` class ResultadoConversionLoteV2: ` | Define la clase ` ResultadoConversionLoteV2 `. |
| 2706 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 2709 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 2712 | ` registro_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` registro_id `. |
| 2721 | ` def convertir_conversion_lote_v2( ` | Define la función ` convertir_conversion_lote_v2 ` con los parámetros ` registro `. |
| 2724 | ` registro: ConversionAlimenticiaLote, ` | Especifica el valor o tipo de ` registro ` mediante ` ConversionAlimenticiaLote `. |
| 2727 | ` ) -> ConversionLoteV2Tipo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 2721. |
| 2733 | ` return ConversionLoteV2Tipo( ` | Devuelve el resultado de ` ConversionLoteV2Tipo ` al llamador. |
| 2736 | ` id=strawberry.ID(str(registro.pk)), ` | Asigna o pasa ` strawberry.ID(str(registro.pk)) ` al nombre ` id `. |
| 2739 | ` fecha_inicio=registro.fecha_inicio, ` | Asigna o pasa ` registro.fecha_inicio ` al nombre ` fecha_inicio `. |
| 2742 | ` fecha_fin=registro.fecha_fin, ` | Asigna o pasa ` registro.fecha_fin ` al nombre ` fecha_fin `. |
| 2745 | ` cantidad_bovinos=registro.cantidad_bovinos, ` | Asigna o pasa ` registro.cantidad_bovinos ` al nombre ` cantidad_bovinos `. |
| 2748 | ` peso_inicial_kg=str(registro.peso_inicial_kg), ` | Asigna o pasa ` str(registro.peso_inicial_kg) ` al nombre ` peso_inicial_kg `. |
| 2751 | ` peso_final_kg=str(registro.peso_final_kg), ` | Asigna o pasa ` str(registro.peso_final_kg) ` al nombre ` peso_final_kg `. |
| 2754 | ` alimento_consumido_kg=str( ` | Asigna o pasa ` str( ` al nombre ` alimento_consumido_kg `. |
| 2757 | ` registro.alimento_consumido_kg ` | Aporta un valor o parte de la instrucción iniciada en la línea 2733. |
| 2760 | ` ), ` | Delimita la estructura de la instrucción de la línea 2733. |
| 2763 | ` conversion_alimenticia=str(registro.indice_conversion), ` | Asigna o pasa ` str(registro.indice_conversion) ` al nombre ` conversion_alimenticia `. |
| 2766 | ` observacion=registro.observacion, ` | Asigna o pasa ` registro.observacion ` al nombre ` observacion `. |
| 2769 | ` ) ` | Delimita la estructura de la instrucción de la línea 2733. |
| 2775 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2778 | ` # BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 2781 | ` # ESTADO DEL GANADO POR LOTE ` | Comentario que describe ` ESTADO DEL GANADO POR LOTE `. |
| 2784 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2790 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` EstadoGanadoLoteV2Tipo `. |
| 2793 | ` class EstadoGanadoLoteV2Tipo: ` | Define la clase ` EstadoGanadoLoteV2Tipo `. |
| 2796 | ` cantidad_inicial: int \| None ` | Declara el tipo ` int \| None ` para ` cantidad_inicial `. |
| 2799 | ` fichas_actuales: int ` | Declara el tipo ` int ` para ` fichas_actuales `. |
| 2802 | ` fichas_disponibles: int ` | Declara el tipo ` int ` para ` fichas_disponibles `. |
| 2805 | ` fichas_reservadas: int ` | Declara el tipo ` int ` para ` fichas_reservadas `. |
| 2808 | ` ingresos_registrados: int ` | Declara el tipo ` int ` para ` ingresos_registrados `. |
| 2811 | ` traslados_entrada: int ` | Declara el tipo ` int ` para ` traslados_entrada `. |
| 2814 | ` traslados_salida: int ` | Declara el tipo ` int ` para ` traslados_salida `. |
| 2817 | ` salidas_registradas: int ` | Declara el tipo ` int ` para ` salidas_registradas `. |
| 2820 | ` bajas_registradas: int ` | Declara el tipo ` int ` para ` bajas_registradas `. |
| 2823 | ` inventario_conciliado: bool ` | Declara el tipo ` bool ` para ` inventario_conciliado `. |
| 2829 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` Query `. |
| 2832 | ` class Query( ` | Define la clase ` Query ` que hereda de ` ConsultasComprasCabezasMensualesV2, ConsultasHistorialVentaCabezasV2, ConsultasCobrosEntregasCabezasV2, ConsultasVentasLoteV2, Consult… `. |
| 2835 | ` ConsultasComprasCabezasMensualesV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2836 | ` ConsultasHistorialVentaCabezasV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2839 | ` ConsultasCobrosEntregasCabezasV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2842 | ` ConsultasVentasLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2845 | ` ConsultasBalanceLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2847 | ` ConsultasValoracionCabezasV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2850 | ` ConsultasCobrosLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2853 | ` ConsultasGastosLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2856 | ` ConsultasReportesV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2857 | ` ConsultasInformeControlLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2860 | ` ConsultasCabezasLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2863 | ` ConsultasFinanzas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2866 | ` ConsultasGastos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2869 | ` ConsultasReportesGastos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2872 | ` ConsultasPesosV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2875 | ` ConsultasAlimentacionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2878 | ` ConsultasMortalidadV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2881 | ` ConsultasTratamientosV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2884 | ` ConsultasConversionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2832. |
| 2887 | ` ): ` | Delimita la estructura de la instrucción de la línea 2832. |
| 2893 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2896 | ` # ESTADO REAL DE FICHAS Y MOVIMIENTOS ` | Comentario que describe ` ESTADO REAL DE FICHAS Y MOVIMIENTOS `. |
| 2899 | ` # ============================================ ` | Comentario o separador visual del código. |
| 2905 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` estado_ganado_lote_v2 `. |
| 2908 | ` def estado_ganado_lote_v2( ` | Define la función ` estado_ganado_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 2911 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2908. |
| 2914 | ` info: strawberry.Info, ` | Especifica el valor o tipo de ` info ` mediante ` strawberry.Info `. |
| 2917 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 2920 | ` ) -> EstadoGanadoLoteV2Tipo: ` | Aporta un valor o parte de la instrucción iniciada en la línea 2908. |
| 2926 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 2932 | ` from ganado.models import ( ` | Importa ` Lote, Ganado, MovimientoLote, BajaGanado ` desde ` ganado.models `. |
| 2935 | ` Lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2932. |
| 2938 | ` Ganado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2932. |
| 2941 | ` MovimientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2932. |
| 2944 | ` BajaGanado, ` | Aporta un valor o parte de la instrucción iniciada en la línea 2932. |
| 2947 | ` ) ` | Delimita la estructura de la instrucción de la línea 2932. |
| 2953 | ` if not str(lote_id).isdigit(): ` | Ejecuta esta rama si se cumple ` not str(lote_id).isdigit() `. |
| 2956 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 2959 | ` "Identificador de lote inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 2956. |
| 2962 | ` ) ` | Delimita la estructura de la instrucción de la línea 2956. |
| 2968 | ` lote = Lote.objects.get( ` | Asigna el resultado de ` Lote.objects.get ` a ` lote `. |
| 2971 | ` pk=int(str(lote_id)) ` | Asigna o pasa ` int(str(lote_id)) ` al nombre ` pk `. |
| 2974 | ` ) ` | Delimita la estructura de la instrucción de la línea 2968. |
| 2980 | ` # Bovinos identificados actualmente. ` | Comentario que describe ` Bovinos identificados actualmente. `. |
| 2983 | ` # No incluye los vendidos retirados ` | Comentario que describe ` No incluye los vendidos retirados `. |
| 2986 | ` # del lote ni los trasladados fuera. ` | Comentario que describe ` del lote ni los trasladados fuera. `. |
| 2989 | ` fichas = Ganado.objects.filter( ` | Asigna el resultado de ` Ganado.objects.filter(lote_actual_id=lote.pk).exclude ` a ` fichas `. |
| 2992 | ` lote_actual_id=lote.pk ` | Asigna o pasa ` lote.pk ` al nombre ` lote_actual_id `. |
| 2995 | ` ).exclude( ` | Excluye los resultados que coinciden con los criterios indicados. |
| 2998 | ` estado__in=[ ` | Asigna o pasa ` [ ` al nombre ` estado__in `. |
| 3001 | ` "VENDIDO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2989. |
| 3004 | ` "BAJA", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2989. |
| 3007 | ` "FALLECIDO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 2989. |
| 3010 | ` ] ` | Delimita la estructura de la instrucción de la línea 2989. |
| 3013 | ` ) ` | Delimita la estructura de la instrucción de la línea 2989. |
| 3019 | ` # Historial de movimientos. ` | Comentario que describe ` Historial de movimientos. `. |
| 3022 | ` # Son eventos registrados, NO cabezas ` | Comentario que describe ` Son eventos registrados, NO cabezas `. |
| 3025 | ` # adicionales al inventario inicial. ` | Comentario que describe ` adicionales al inventario inicial. `. |
| 3028 | ` movimientos = MovimientoLote.objects ` | Asigna ` MovimientoLote.objects ` a ` movimientos `. |
| 3034 | ` ingresos = movimientos.filter( ` | Asigna el resultado de ` movimientos.filter(lote_destino_id=lote.pk, tipo_movimiento='INGRESO').count ` a ` ingresos `. |
| 3037 | ` lote_destino_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_destino_id `. |
| 3040 | ` tipo_movimiento="INGRESO", ` | Asigna o pasa ` "INGRESO" ` al nombre ` tipo_movimiento `. |
| 3043 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 3049 | ` traslados_entrada = movimientos.filter( ` | Asigna el resultado de ` movimientos.filter(lote_destino_id=lote.pk, tipo_movimiento='TRASLADO').count ` a ` traslados_entrada `. |
| 3052 | ` lote_destino_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_destino_id `. |
| 3055 | ` tipo_movimiento="TRASLADO", ` | Asigna o pasa ` "TRASLADO" ` al nombre ` tipo_movimiento `. |
| 3058 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 3064 | ` traslados_salida = movimientos.filter( ` | Asigna el resultado de ` movimientos.filter(lote_origen_id=lote.pk, tipo_movimiento='TRASLADO').count ` a ` traslados_salida `. |
| 3067 | ` lote_origen_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_origen_id `. |
| 3070 | ` tipo_movimiento="TRASLADO", ` | Asigna o pasa ` "TRASLADO" ` al nombre ` tipo_movimiento `. |
| 3073 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 3079 | ` salidas = movimientos.filter( ` | Asigna el resultado de ` movimientos.filter(lote_origen_id=lote.pk, tipo_movimiento='SALIDA').count ` a ` salidas `. |
| 3082 | ` lote_origen_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_origen_id `. |
| 3085 | ` tipo_movimiento="SALIDA", ` | Asigna o pasa ` "SALIDA" ` al nombre ` tipo_movimiento `. |
| 3088 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 3094 | ` bajas = BajaGanado.objects.filter( ` | Asigna el resultado de ` BajaGanado.objects.filter(lote_id=lote.pk).count ` a ` bajas `. |
| 3097 | ` lote_id=lote.pk ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 3100 | ` ).count() ` | Cuenta los elementos que coinciden. |
| 3106 | ` cantidad_inicial = lote.cantidad_inicial ` | Asigna ` lote.cantidad_inicial ` a ` cantidad_inicial `. |
| 3112 | ` return EstadoGanadoLoteV2Tipo( ` | Devuelve el resultado de ` EstadoGanadoLoteV2Tipo ` al llamador. |
| 3115 | ` cantidad_inicial=cantidad_inicial, ` | Asigna o pasa ` cantidad_inicial ` al nombre ` cantidad_inicial `. |
| 3118 | ` fichas_actuales=fichas.count(), ` | Asigna o pasa ` fichas.count() ` al nombre ` fichas_actuales `. |
| 3121 | ` fichas_disponibles=fichas.filter( ` | Asigna o pasa ` fichas.filter( ` al nombre ` fichas_disponibles `. |
| 3124 | ` estado="DISPONIBLE" ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 3127 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 3130 | ` fichas_reservadas=fichas.filter( ` | Asigna o pasa ` fichas.filter( ` al nombre ` fichas_reservadas `. |
| 3133 | ` estado="RESERVADO" ` | Asigna o pasa ` "RESERVADO" ` al nombre ` estado `. |
| 3136 | ` ).count(), ` | Cuenta los elementos que coinciden. |
| 3139 | ` ingresos_registrados=ingresos, ` | Asigna o pasa ` ingresos ` al nombre ` ingresos_registrados `. |
| 3142 | ` traslados_entrada=traslados_entrada, ` | Asigna o pasa ` traslados_entrada ` al nombre ` traslados_entrada `. |
| 3145 | ` traslados_salida=traslados_salida, ` | Asigna o pasa ` traslados_salida ` al nombre ` traslados_salida `. |
| 3148 | ` salidas_registradas=salidas, ` | Asigna o pasa ` salidas ` al nombre ` salidas_registradas `. |
| 3151 | ` bajas_registradas=bajas, ` | Asigna o pasa ` bajas ` al nombre ` bajas_registradas `. |
| 3154 | ` inventario_conciliado=False, ` | Asigna o pasa ` False ` al nombre ` inventario_conciliado `. |
| 3157 | ` ) ` | Delimita la estructura de la instrucción de la línea 3112. |
| 3163 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3166 | ` # CONSULTAR CONVERSIONES DEL LOTE ` | Comentario que describe ` CONSULTAR CONVERSIONES DEL LOTE `. |
| 3169 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3175 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` conversiones_lote_v2 `. |
| 3178 | ` def conversiones_lote_v2( ` | Define la función ` conversiones_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 3181 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 3178. |
| 3184 | ` info: strawberry.Info, ` | Especifica el valor o tipo de ` info ` mediante ` strawberry.Info `. |
| 3187 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 3190 | ` ) -> list[ConversionLoteV2Tipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3178. |
| 3196 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 3202 | ` if not str(lote_id).isdigit(): ` | Ejecuta esta rama si se cumple ` not str(lote_id).isdigit() `. |
| 3205 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 3208 | ` "El ID del lote no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 3205. |
| 3211 | ` ) ` | Delimita la estructura de la instrucción de la línea 3205. |
| 3217 | ` registros = ( ` | Asigna el resultado de ` ConversionAlimenticiaLote.objects.filter ` a ` registros `. |
| 3220 | ` ConversionAlimenticiaLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 3217. |
| 3223 | ` .filter(lote_id=int(str(lote_id))) ` | Filtra los resultados con los criterios indicados. |
| 3226 | ` ) ` | Delimita la estructura de la instrucción de la línea 3217. |
| 3232 | ` return [ ` | Devuelve ` [convertir_conversion_lote_v2(registro) for registro in registros] ` al llamador. |
| 3235 | ` convertir_conversion_lote_v2(registro) ` | Invoca ` convertir_conversion_lote_v2 ` con los argumentos indicados. |
| 3238 | ` for registro in registros ` | Recorre los elementos según ` registro in registros `. |
| 3241 | ` ] ` | Delimita la estructura de la instrucción de la línea 3232. |
| 3247 | ` # ========================================== ` | Comentario o separador visual del código. |
| 3250 | ` # CONSULTAR TRATAMIENTOS POR LOTE ` | Comentario que describe ` CONSULTAR TRATAMIENTOS POR LOTE `. |
| 3253 | ` # ========================================== ` | Comentario o separador visual del código. |
| 3259 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` tratamientos_lote_v2 `. |
| 3262 | ` def tratamientos_lote_v2( ` | Define la función ` tratamientos_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 3265 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 3262. |
| 3268 | ` info: strawberry.Info, ` | Especifica el valor o tipo de ` info ` mediante ` strawberry.Info `. |
| 3271 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 3274 | ` ) -> list[TratamientoLoteV2Tipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3262. |
| 3280 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 3286 | ` if not str(lote_id).isdigit(): ` | Ejecuta esta rama si se cumple ` not str(lote_id).isdigit() `. |
| 3289 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 3292 | ` "ID de lote inválido" ` | Aporta un valor o parte de la instrucción iniciada en la línea 3289. |
| 3295 | ` ) ` | Delimita la estructura de la instrucción de la línea 3289. |
| 3301 | ` registros = ( ` | Asigna el resultado de ` TratamientoLote.objects.filter ` a ` registros `. |
| 3304 | ` TratamientoLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 3301. |
| 3307 | ` .filter(lote_id=int(str(lote_id))) ` | Filtra los resultados con los criterios indicados. |
| 3310 | ` ) ` | Delimita la estructura de la instrucción de la línea 3301. |
| 3316 | ` return [ ` | Devuelve ` [TratamientoLoteV2Tipo(id=strawberry.ID(str(t.pk)), fecha=t.fecha, tipo=t.tipo, medicamento=t.medicamento, dosis=str(t.dosis), unidad=… ` al llamador. |
| 3319 | ` TratamientoLoteV2Tipo( ` | Invoca ` TratamientoLoteV2Tipo ` con los argumentos indicados. |
| 3322 | ` id=strawberry.ID(str(t.pk)), ` | Asigna o pasa ` strawberry.ID(str(t.pk)) ` al nombre ` id `. |
| 3325 | ` fecha=t.fecha, ` | Asigna o pasa ` t.fecha ` al nombre ` fecha `. |
| 3328 | ` tipo=t.tipo, ` | Asigna o pasa ` t.tipo ` al nombre ` tipo `. |
| 3331 | ` medicamento=t.medicamento, ` | Asigna o pasa ` t.medicamento ` al nombre ` medicamento `. |
| 3334 | ` dosis=str(t.dosis), ` | Asigna o pasa ` str(t.dosis) ` al nombre ` dosis `. |
| 3337 | ` unidad=t.unidad, ` | Asigna o pasa ` t.unidad ` al nombre ` unidad `. |
| 3340 | ` via=t.via, ` | Asigna o pasa ` t.via ` al nombre ` via `. |
| 3343 | ` duracion_dias=t.duracion_dias, ` | Asigna o pasa ` t.duracion_dias ` al nombre ` duracion_dias `. |
| 3346 | ` hora=t.hora.strftime("%H:%M"), ` | Asigna o pasa ` t.hora.strftime("%H:%M") ` al nombre ` hora `. |
| 3349 | ` observacion=t.observacion, ` | Asigna o pasa ` t.observacion ` al nombre ` observacion `. |
| 3352 | ` ) ` | Delimita la estructura de la instrucción de la línea 3316. |
| 3355 | ` for t in registros ` | Recorre los elementos según ` t in registros `. |
| 3358 | ` ] ` | Delimita la estructura de la instrucción de la línea 3316. |
| 3364 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` pesajes_grupales_lote_v2 `. |
| 3367 | ` def pesajes_grupales_lote_v2( ` | Define la función ` pesajes_grupales_lote_v2 ` con los parámetros ` self, info, lote_id `. |
| 3370 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 3367. |
| 3373 | ` info: strawberry.Info, ` | Especifica el valor o tipo de ` info ` mediante ` strawberry.Info `. |
| 3376 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 3379 | ` ) -> list[PesajeGrupalLoteV2Tipo]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3367. |
| 3385 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 3391 | ` if not str(lote_id).isdigit(): ` | Ejecuta esta rama si se cumple ` not str(lote_id).isdigit() `. |
| 3394 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 3397 | ` "El ID del lote no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 3394. |
| 3400 | ` ) ` | Delimita la estructura de la instrucción de la línea 3394. |
| 3406 | ` registros = ( ` | Asigna el resultado de ` PesajeGrupalLote.objects.filter ` a ` registros `. |
| 3409 | ` PesajeGrupalLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 3406. |
| 3412 | ` .filter(lote_id=int(str(lote_id))) ` | Filtra los resultados con los criterios indicados. |
| 3415 | ` ) ` | Delimita la estructura de la instrucción de la línea 3406. |
| 3421 | ` return [ ` | Devuelve ` [convertir_pesaje_grupal_lote_v2(registro) for registro in registros] ` al llamador. |
| 3424 | ` convertir_pesaje_grupal_lote_v2(registro) ` | Invoca ` convertir_pesaje_grupal_lote_v2 ` con los argumentos indicados. |
| 3427 | ` for registro in registros ` | Recorre los elementos según ` registro in registros `. |
| 3430 | ` ] ` | Delimita la estructura de la instrucción de la línea 3421. |
| 3436 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` ingresos_adicionales_lote_v2 `. |
| 3439 | ` def ingresos_adicionales_lote_v2( ` | Define la función ` ingresos_adicionales_lote_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 3442 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 3439. |
| 3445 | ` info: strawberry.Info, ` | Especifica el valor o tipo de ` info ` mediante ` strawberry.Info `. |
| 3448 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 3451 | ` fecha_inicio: FechaIngreso, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` FechaIngreso `. |
| 3454 | ` fecha_fin: FechaIngreso, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` FechaIngreso `. |
| 3457 | ` ) -> list[IngresoAdicionalLoteTipoV2]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3439. |
| 3463 | ` _verificar_admin_ingresos(info) ` | Invoca ` _verificar_admin_ingresos ` con los argumentos indicados. |
| 3469 | ` if fecha_inicio > fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio > fecha_fin `. |
| 3472 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 3475 | ` "El rango de fechas no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 3472. |
| 3478 | ` ) ` | Delimita la estructura de la instrucción de la línea 3472. |
| 3484 | ` if not str(lote_id).isdigit(): ` | Ejecuta esta rama si se cumple ` not str(lote_id).isdigit() `. |
| 3487 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 3490 | ` "El ID del lote no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 3487. |
| 3493 | ` ) ` | Delimita la estructura de la instrucción de la línea 3487. |
| 3499 | ` if not ModeloLoteIngreso.objects.filter( ` | Ejecuta esta rama si se cumple ` not ModeloLoteIngreso.objects.filter(pk=int(str(lote_id))).exists() `. |
| 3502 | ` pk=int(str(lote_id)) ` | Asigna o pasa ` int(str(lote_id)) ` al nombre ` pk `. |
| 3505 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 3508 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 3511 | ` "El lote no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 3508. |
| 3514 | ` ) ` | Delimita la estructura de la instrucción de la línea 3508. |
| 3520 | ` ingresos = ( ` | Asigna el resultado de ` ModeloIngresoAdicional.objects.filter(lote_id=int(str(lote_id)), fecha__gte=fecha_inicio, fecha__lte=fecha_fin).order_by ` a ` ingresos `. |
| 3523 | ` ModeloIngresoAdicional.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 3520. |
| 3526 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 3529 | ` lote_id=int(str(lote_id)), ` | Asigna o pasa ` int(str(lote_id)) ` al nombre ` lote_id `. |
| 3532 | ` fecha__gte=fecha_inicio, ` | Asigna o pasa ` fecha_inicio ` al nombre ` fecha__gte `. |
| 3535 | ` fecha__lte=fecha_fin, ` | Asigna o pasa ` fecha_fin ` al nombre ` fecha__lte `. |
| 3538 | ` ) ` | Delimita la estructura de la instrucción de la línea 3520. |
| 3541 | ` .order_by("-fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 3544 | ` ) ` | Delimita la estructura de la instrucción de la línea 3520. |
| 3550 | ` return [ ` | Devuelve ` [_convertir_ingreso_tipo(ingreso) for ingreso in ingresos] ` al llamador. |
| 3553 | ` _convertir_ingreso_tipo(ingreso) ` | Invoca ` _convertir_ingreso_tipo ` con los argumentos indicados. |
| 3556 | ` for ingreso in ingresos ` | Recorre los elementos según ` ingreso in ingresos `. |
| 3559 | ` ] ` | Delimita la estructura de la instrucción de la línea 3550. |
| 3565 | ` # TOTAL DE GASTOS CALCULADO, NO ALMACENADO ` | Comentario que describe ` TOTAL DE GASTOS CALCULADO, NO ALMACENADO `. |
| 3568 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` total_costos_transporte `. |
| 3571 | ` def total_costos_transporte( ` | Define la función ` total_costos_transporte ` con los parámetros ` self, info, transporte_id `. |
| 3574 | ` self, info: Info, transporte_id: strawberry.ID ` | Aporta un valor o parte de la instrucción iniciada en la línea 3571. |
| 3577 | ` ) -> str: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3571. |
| 3580 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 3583 | ` return str(servicio_calcular_total_costos(transporte_id)) ` | Devuelve ` str(servicio_calcular_total_costos(transporte_id)) ` al llamador. |
| 3592 | ` # LISTAR COSTOS DE UN TRANSPORTE ` | Comentario que describe ` LISTAR COSTOS DE UN TRANSPORTE `. |
| 3595 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` costos_transporte `. |
| 3598 | ` def costos_transporte( ` | Define la función ` costos_transporte ` con los parámetros ` self, info, transporte_id `. |
| 3601 | ` self, info: Info, transporte_id: strawberry.ID ` | Aporta un valor o parte de la instrucción iniciada en la línea 3598. |
| 3604 | ` ) -> List[CostoTransporteType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3598. |
| 3607 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 3610 | ` return [ ` | Devuelve ` [convertir_costo_transporte(costo) for costo in servicio_listar_costos_transporte(transporte_id)] ` al llamador. |
| 3613 | ` convertir_costo_transporte(costo) ` | Invoca ` convertir_costo_transporte ` con los argumentos indicados. |
| 3616 | ` for costo in servicio_listar_costos_transporte(transporte_id) ` | Recorre los elementos según ` costo in servicio_listar_costos_transporte(transporte_id) `. |
| 3619 | ` ] ` | Delimita la estructura de la instrucción de la línea 3610. |
| 3625 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3628 | ` # LOGISTICA - CONSULTAR RUTAS ` | Comentario que describe ` LOGISTICA - CONSULTAR RUTAS `. |
| 3631 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3637 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` rutas `. |
| 3640 | ` def rutas(self, info: Info) -> List[RutaLogisticaType]: ` | Define la función ` rutas ` con los parámetros ` self, info `. |
| 3643 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 3646 | ` return [ ` | Devuelve ` [convertir_ruta_logistica(ruta) for ruta in servicio_listar_rutas()] ` al llamador. |
| 3649 | ` convertir_ruta_logistica(ruta) ` | Invoca ` convertir_ruta_logistica ` con los argumentos indicados. |
| 3652 | ` for ruta in servicio_listar_rutas() ` | Recorre los elementos según ` ruta in servicio_listar_rutas() `. |
| 3655 | ` ] ` | Delimita la estructura de la instrucción de la línea 3646. |
| 3661 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3664 | ` # LOGISTICA - CONSULTAR TRANSPORTES ` | Comentario que describe ` LOGISTICA - CONSULTAR TRANSPORTES `. |
| 3667 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3673 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` transportes `. |
| 3676 | ` def transportes(self, info: Info) -> List[TransporteLogisticaType]: ` | Define la función ` transportes ` con los parámetros ` self, info `. |
| 3679 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 3682 | ` return [ ` | Devuelve ` [convertir_transporte_logistica(transporte) for transporte in servicio_listar_transportes()] ` al llamador. |
| 3685 | ` convertir_transporte_logistica(transporte) ` | Invoca ` convertir_transporte_logistica ` con los argumentos indicados. |
| 3688 | ` for transporte in servicio_listar_transportes() ` | Recorre los elementos según ` transporte in servicio_listar_transportes() `. |
| 3691 | ` ] ` | Delimita la estructura de la instrucción de la línea 3682. |
| 3697 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3700 | ` # LOGISTICA - GANADO ASIGNADO ` | Comentario que describe ` LOGISTICA - GANADO ASIGNADO `. |
| 3703 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3709 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` ganado_asignado_transporte `. |
| 3712 | ` def ganado_asignado_transporte( ` | Define la función ` ganado_asignado_transporte ` con los parámetros ` self, info, transporte_id `. |
| 3715 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 3712. |
| 3718 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 3721 | ` transporte_id: strawberry.ID, ` | Especifica el valor o tipo de ` transporte_id ` mediante ` strawberry.ID `. |
| 3724 | ` ) -> List[GanadoAsignadoTransporteType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3712. |
| 3727 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 3730 | ` return [ ` | Devuelve ` [convertir_asignacion_ganado(asignacion) for asignacion in servicio_listar_ganado_asignado(transporte_id)] ` al llamador. |
| 3733 | ` convertir_asignacion_ganado(asignacion) ` | Invoca ` convertir_asignacion_ganado ` con los argumentos indicados. |
| 3736 | ` for asignacion in servicio_listar_ganado_asignado(transporte_id) ` | Recorre los elementos según ` asignacion in servicio_listar_ganado_asignado(transporte_id) `. |
| 3739 | ` ] ` | Delimita la estructura de la instrucción de la línea 3730. |
| 3745 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3748 | ` # ESTADO DEL SISTEMA ` | Comentario que describe ` ESTADO DEL SISTEMA `. |
| 3751 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3757 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` estado_sistema `. |
| 3760 | ` def estado_sistema(self) -> str: ` | Define la función ` estado_sistema ` con los parámetros ` self `. |
| 3763 | ` return "BoviMec API GraphQL funcionando correctamente" ` | Devuelve ` 'BoviMec API GraphQL funcionando correctamente' ` al llamador. |
| 3769 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3772 | ` # CATALOGO PUBLICO ` | Comentario que describe ` CATALOGO PUBLICO `. |
| 3775 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3781 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` ganado_disponible `. |
| 3784 | ` def ganado_disponible( ` | Define la función ` ganado_disponible ` con los parámetros ` self `. |
| 3787 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 3784. |
| 3790 | ` ) -> List[GanadoType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3784. |
| 3796 | ` animales = ( ` | Asigna el resultado de ` Ganado.objects.filter(estado='DISPONIBLE', publicado=True).select_related('raza').order_by ` a ` animales `. |
| 3799 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 3796. |
| 3802 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 3805 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 3808 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 3811 | ` ) ` | Delimita la estructura de la instrucción de la línea 3796. |
| 3814 | ` .select_related("raza") ` | Incluye relaciones en la misma consulta. |
| 3817 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 3820 | ` ) ` | Delimita la estructura de la instrucción de la línea 3796. |
| 3826 | ` return [ ` | Devuelve ` [convertir_ganado_publico(animal) for animal in animales] ` al llamador. |
| 3829 | ` convertir_ganado_publico(animal) ` | Invoca ` convertir_ganado_publico ` con los argumentos indicados. |
| 3832 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 3835 | ` ] ` | Delimita la estructura de la instrucción de la línea 3826. |
| 3841 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` detalle_ganado `. |
| 3844 | ` def detalle_ganado( ` | Define la función ` detalle_ganado ` con los parámetros ` self, codigo `. |
| 3847 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 3844. |
| 3850 | ` codigo: str, ` | Especifica el valor o tipo de ` codigo ` mediante ` str `. |
| 3853 | ` ) -> GanadoType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3844. |
| 3859 | ` animal = ( ` | Asigna el resultado de ` Ganado.objects.filter(codigo=codigo, estado='DISPONIBLE', publicado=True).select_related('raza').first ` a ` animal `. |
| 3862 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 3859. |
| 3865 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 3868 | ` codigo=codigo, ` | Asigna o pasa ` codigo ` al nombre ` codigo `. |
| 3871 | ` estado="DISPONIBLE", ` | Asigna o pasa ` "DISPONIBLE" ` al nombre ` estado `. |
| 3874 | ` publicado=True, ` | Asigna o pasa ` True ` al nombre ` publicado `. |
| 3877 | ` ) ` | Delimita la estructura de la instrucción de la línea 3859. |
| 3880 | ` .select_related("raza") ` | Incluye relaciones en la misma consulta. |
| 3883 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 3886 | ` ) ` | Delimita la estructura de la instrucción de la línea 3859. |
| 3892 | ` if animal is None: ` | Ejecuta esta rama si se cumple ` animal is None `. |
| 3895 | ` return None ` | Devuelve ` None ` al llamador. |
| 3901 | ` return convertir_ganado_publico(animal) ` | Devuelve ` convertir_ganado_publico(animal) ` al llamador. |
| 3907 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3910 | ` # ADMINISTRADOR ACTUAL ` | Comentario que describe ` ADMINISTRADOR ACTUAL `. |
| 3913 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3919 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` administrador_actual `. |
| 3922 | ` def administrador_actual( ` | Define la función ` administrador_actual ` con los parámetros ` self, info `. |
| 3925 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 3922. |
| 3928 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 3931 | ` ) -> str: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3922. |
| 3937 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 3943 | ` return usuario.get_username() ` | Devuelve ` usuario.get_username() ` al llamador. |
| 3949 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3952 | ` # ESTADISTICAS DEL DASHBOARD ` | Comentario que describe ` ESTADISTICAS DEL DASHBOARD `. |
| 3955 | ` # ====================================== ` | Comentario o separador visual del código. |
| 3961 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` estadisticas_dashboard `. |
| 3964 | ` def estadisticas_dashboard( ` | Define la función ` estadisticas_dashboard ` con los parámetros ` self, info `. |
| 3967 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 3964. |
| 3970 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 3973 | ` ) -> EstadisticasDashboard: ` | Aporta un valor o parte de la instrucción iniciada en la línea 3964. |
| 3979 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 3985 | ` return EstadisticasDashboard( ` | Devuelve el resultado de ` EstadisticasDashboard ` al llamador. |
| 3988 | ` ganado_registrado=Ganado.objects.count(), ` | Asigna o pasa ` Ganado.objects.count() ` al nombre ` ganado_registrado `. |
| 3991 | ` solicitudes_pendientes=( ` | Asigna o pasa ` ( ` al nombre ` solicitudes_pendientes `. |
| 3994 | ` SolicitudCompra.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 3985. |
| 3997 | ` .filter(estado="PENDIENTE") ` | Filtra los resultados con los criterios indicados. |
| 4000 | ` .count() ` | Cuenta los elementos que coinciden. |
| 4003 | ` ), ` | Delimita la estructura de la instrucción de la línea 3985. |
| 4006 | ` ventas_realizadas=( ` | Asigna o pasa ` ( ` al nombre ` ventas_realizadas `. |
| 4009 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 3985. |
| 4012 | ` .filter(estado="CONFIRMADA") ` | Filtra los resultados con los criterios indicados. |
| 4015 | ` .count() ` | Cuenta los elementos que coinciden. |
| 4018 | ` ), ` | Delimita la estructura de la instrucción de la línea 3985. |
| 4021 | ` lotes_registrados=Lote.objects.count(), ` | Asigna o pasa ` Lote.objects.count() ` al nombre ` lotes_registrados `. |
| 4024 | ` ) ` | Delimita la estructura de la instrucción de la línea 3985. |
| 4030 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4033 | ` # LISTADO ADMINISTRATIVO DE GANADO ` | Comentario que describe ` LISTADO ADMINISTRATIVO DE GANADO `. |
| 4036 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4042 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` ganado_administrativo `. |
| 4045 | ` def ganado_administrativo( ` | Define la función ` ganado_administrativo ` con los parámetros ` self, info `. |
| 4048 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4045. |
| 4051 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4054 | ` ) -> List[GanadoAdministrativoType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4045. |
| 4060 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4066 | ` animales = ( ` | Asigna el resultado de ` Ganado.objects.select_related('raza', 'lote_actual').order_by ` a ` animales `. |
| 4069 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4066. |
| 4072 | ` .select_related("raza", "lote_actual") ` | Incluye relaciones en la misma consulta. |
| 4075 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 4078 | ` ) ` | Delimita la estructura de la instrucción de la línea 4066. |
| 4084 | ` return [ ` | Devuelve ` [convertir_ganado_administrativo(animal) for animal in animales] ` al llamador. |
| 4087 | ` convertir_ganado_administrativo(animal) ` | Invoca ` convertir_ganado_administrativo ` con los argumentos indicados. |
| 4090 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 4093 | ` ] ` | Delimita la estructura de la instrucción de la línea 4084. |
| 4099 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4102 | ` # RAZAS ACTIVAS ` | Comentario que describe ` RAZAS ACTIVAS `. |
| 4105 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4111 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4114 | ` # COMPRADORES ADMINISTRATIVOS ` | Comentario que describe ` COMPRADORES ADMINISTRATIVOS `. |
| 4117 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4123 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` compradores_administrativos `. |
| 4126 | ` def compradores_administrativos( ` | Define la función ` compradores_administrativos ` con los parámetros ` self, info `. |
| 4129 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4126. |
| 4132 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4135 | ` ) -> List[CompradorAdministrativoType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4126. |
| 4141 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4147 | ` compradores = Comprador.objects.order_by( ` | Asigna el resultado de ` Comprador.objects.order_by ` a ` compradores `. |
| 4150 | ` "nombres", ` | Aporta un valor o parte de la instrucción iniciada en la línea 4147. |
| 4153 | ` "apellidos", ` | Aporta un valor o parte de la instrucción iniciada en la línea 4147. |
| 4156 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 4147. |
| 4159 | ` ) ` | Delimita la estructura de la instrucción de la línea 4147. |
| 4165 | ` return [ ` | Devuelve ` [convertir_comprador_administrativo(comprador) for comprador in compradores] ` al llamador. |
| 4168 | ` convertir_comprador_administrativo(comprador) ` | Invoca ` convertir_comprador_administrativo ` con los argumentos indicados. |
| 4171 | ` for comprador in compradores ` | Recorre los elementos según ` comprador in compradores `. |
| 4174 | ` ] ` | Delimita la estructura de la instrucción de la línea 4165. |
| 4180 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` detalle_comprador_administrativo `. |
| 4183 | ` def detalle_comprador_administrativo( ` | Define la función ` detalle_comprador_administrativo ` con los parámetros ` self, info, comprador_id `. |
| 4186 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4183. |
| 4189 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4192 | ` comprador_id: int, ` | Especifica el valor o tipo de ` comprador_id ` mediante ` int `. |
| 4195 | ` ) -> CompradorAdministrativoType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4183. |
| 4201 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4207 | ` comprador = Comprador.objects.filter( ` | Asigna el resultado de ` Comprador.objects.filter(pk=comprador_id).first ` a ` comprador `. |
| 4210 | ` pk=comprador_id ` | Asigna o pasa ` comprador_id ` al nombre ` pk `. |
| 4213 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 4219 | ` if comprador is None: ` | Ejecuta esta rama si se cumple ` comprador is None `. |
| 4222 | ` return None ` | Devuelve ` None ` al llamador. |
| 4228 | ` return convertir_comprador_administrativo( ` | Devuelve el resultado de ` convertir_comprador_administrativo ` al llamador. |
| 4231 | ` comprador ` | Aporta un valor o parte de la instrucción iniciada en la línea 4228. |
| 4234 | ` ) ` | Delimita la estructura de la instrucción de la línea 4228. |
| 4240 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4243 | ` # RAZAS ACTIVAS ` | Comentario que describe ` RAZAS ACTIVAS `. |
| 4246 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4252 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4255 | ` # SOLICITUDES ADMINISTRATIVAS ` | Comentario que describe ` SOLICITUDES ADMINISTRATIVAS `. |
| 4258 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4264 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` solicitudes_administrativas `. |
| 4267 | ` def solicitudes_administrativas( ` | Define la función ` solicitudes_administrativas ` con los parámetros ` self, info `. |
| 4270 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4267. |
| 4273 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4276 | ` ) -> List[SolicitudAdministrativaType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4267. |
| 4282 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4288 | ` solicitudes = ( ` | Asigna el resultado de ` SolicitudCompra.objects.select_related('comprador').prefetch_related('detalles').order_by ` a ` solicitudes `. |
| 4291 | ` SolicitudCompra.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4288. |
| 4294 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 4297 | ` .prefetch_related("detalles") ` | Precarga relaciones en consultas agrupadas. |
| 4300 | ` .order_by("-fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 4303 | ` ) ` | Delimita la estructura de la instrucción de la línea 4288. |
| 4309 | ` return [ ` | Devuelve ` [convertir_solicitud_administrativa(s) for s in solicitudes] ` al llamador. |
| 4312 | ` convertir_solicitud_administrativa(s) ` | Invoca ` convertir_solicitud_administrativa ` con los argumentos indicados. |
| 4315 | ` for s in solicitudes ` | Recorre los elementos según ` s in solicitudes `. |
| 4318 | ` ] ` | Delimita la estructura de la instrucción de la línea 4309. |
| 4324 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` detalle_solicitud_administrativa `. |
| 4327 | ` def detalle_solicitud_administrativa( ` | Define la función ` detalle_solicitud_administrativa ` con los parámetros ` self, info, solicitud_id `. |
| 4330 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4327. |
| 4333 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4336 | ` solicitud_id: int, ` | Especifica el valor o tipo de ` solicitud_id ` mediante ` int `. |
| 4339 | ` ) -> DetalleSolicitudAdministrativaType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4327. |
| 4345 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4351 | ` solicitud = ( ` | Asigna el resultado de ` SolicitudCompra.objects.select_related('comprador').filter(pk=solicitud_id).first ` a ` solicitud `. |
| 4354 | ` SolicitudCompra.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4351. |
| 4357 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 4360 | ` .filter(pk=solicitud_id) ` | Filtra los resultados con los criterios indicados. |
| 4363 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 4366 | ` ) ` | Delimita la estructura de la instrucción de la línea 4351. |
| 4372 | ` if solicitud is None: ` | Ejecuta esta rama si se cumple ` solicitud is None `. |
| 4375 | ` return None ` | Devuelve ` None ` al llamador. |
| 4381 | ` detalles = ( ` | Asigna el resultado de ` DetalleSolicitud.objects.filter(solicitud_id=solicitud.pk).select_related('ganado', 'ganado__raza').order_by ` a ` detalles `. |
| 4384 | ` DetalleSolicitud.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4381. |
| 4387 | ` .filter(solicitud_id=solicitud.pk) ` | Filtra los resultados con los criterios indicados. |
| 4390 | ` .select_related("ganado", "ganado__raza") ` | Incluye relaciones en la misma consulta. |
| 4393 | ` .order_by("ganado__codigo") ` | Ordena la consulta por los campos indicados. |
| 4396 | ` ) ` | Delimita la estructura de la instrucción de la línea 4381. |
| 4402 | ` return DetalleSolicitudAdministrativaType( ` | Devuelve el resultado de ` DetalleSolicitudAdministrativaType ` al llamador. |
| 4405 | ` solicitud=convertir_solicitud_administrativa( ` | Asigna o pasa ` convertir_solicitud_administrativa( ` al nombre ` solicitud `. |
| 4408 | ` solicitud ` | Aporta un valor o parte de la instrucción iniciada en la línea 4402. |
| 4411 | ` ), ` | Delimita la estructura de la instrucción de la línea 4402. |
| 4414 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 4417 | ` convertir_animal_solicitado(d) ` | Invoca ` convertir_animal_solicitado ` con los argumentos indicados. |
| 4420 | ` for d in detalles ` | Recorre los elementos según ` d in detalles `. |
| 4423 | ` ], ` | Delimita la estructura de la instrucción de la línea 4402. |
| 4426 | ` ) ` | Delimita la estructura de la instrucción de la línea 4402. |
| 4432 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4435 | ` # LISTAR RESERVAS ` | Comentario que describe ` LISTAR RESERVAS `. |
| 4438 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4444 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` reservas_administrativas `. |
| 4447 | ` def reservas_administrativas( ` | Define la función ` reservas_administrativas ` con los parámetros ` self, info `. |
| 4450 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4447. |
| 4453 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4456 | ` ) -> List[ReservaAdministrativaType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4447. |
| 4462 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4468 | ` reservas = ( ` | Asigna el resultado de ` Reserva.objects.select_related('comprador').prefetch_related('detalles').order_by ` a ` reservas `. |
| 4471 | ` Reserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4468. |
| 4474 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 4477 | ` .prefetch_related("detalles") ` | Precarga relaciones en consultas agrupadas. |
| 4480 | ` .order_by("-fecha_reserva", "-id") ` | Ordena la consulta por los campos indicados. |
| 4483 | ` ) ` | Delimita la estructura de la instrucción de la línea 4468. |
| 4489 | ` return [ ` | Devuelve ` [convertir_reserva_administrativa(reserva) for reserva in reservas] ` al llamador. |
| 4492 | ` convertir_reserva_administrativa(reserva) ` | Invoca ` convertir_reserva_administrativa ` con los argumentos indicados. |
| 4495 | ` for reserva in reservas ` | Recorre los elementos según ` reserva in reservas `. |
| 4498 | ` ] ` | Delimita la estructura de la instrucción de la línea 4489. |
| 4504 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4507 | ` # DETALLE DE RESERVA ` | Comentario que describe ` DETALLE DE RESERVA `. |
| 4510 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4516 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` detalle_reserva_administrativa `. |
| 4519 | ` def detalle_reserva_administrativa( ` | Define la función ` detalle_reserva_administrativa ` con los parámetros ` self, info, reserva_id `. |
| 4522 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4519. |
| 4525 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4528 | ` reserva_id: int, ` | Especifica el valor o tipo de ` reserva_id ` mediante ` int `. |
| 4531 | ` ) -> DetalleReservaAdministrativaType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4519. |
| 4537 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4543 | ` reserva = ( ` | Asigna el resultado de ` Reserva.objects.select_related('comprador').filter(pk=reserva_id).first ` a ` reserva `. |
| 4546 | ` Reserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4543. |
| 4549 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 4552 | ` .filter(pk=reserva_id) ` | Filtra los resultados con los criterios indicados. |
| 4555 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 4558 | ` ) ` | Delimita la estructura de la instrucción de la línea 4543. |
| 4564 | ` if reserva is None: ` | Ejecuta esta rama si se cumple ` reserva is None `. |
| 4567 | ` return None ` | Devuelve ` None ` al llamador. |
| 4573 | ` detalles = ( ` | Asigna el resultado de ` DetalleReserva.objects.filter(reserva_id=reserva.pk).select_related('ganado', 'ganado__raza', 'ganado__lote_actual').order_by ` a ` detalles `. |
| 4576 | ` DetalleReserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4573. |
| 4579 | ` .filter(reserva_id=reserva.pk) ` | Filtra los resultados con los criterios indicados. |
| 4582 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 4585 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 4573. |
| 4588 | ` "ganado__raza", ` | Aporta un valor o parte de la instrucción iniciada en la línea 4573. |
| 4591 | ` "ganado__lote_actual", ` | Aporta un valor o parte de la instrucción iniciada en la línea 4573. |
| 4594 | ` ) ` | Delimita la estructura de la instrucción de la línea 4573. |
| 4597 | ` .order_by("ganado__codigo") ` | Ordena la consulta por los campos indicados. |
| 4600 | ` ) ` | Delimita la estructura de la instrucción de la línea 4573. |
| 4606 | ` return DetalleReservaAdministrativaType( ` | Devuelve el resultado de ` DetalleReservaAdministrativaType ` al llamador. |
| 4609 | ` reserva=convertir_reserva_administrativa( ` | Asigna o pasa ` convertir_reserva_administrativa( ` al nombre ` reserva `. |
| 4612 | ` reserva ` | Aporta un valor o parte de la instrucción iniciada en la línea 4606. |
| 4615 | ` ), ` | Delimita la estructura de la instrucción de la línea 4606. |
| 4618 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 4621 | ` convertir_ganado_administrativo( ` | Invoca ` convertir_ganado_administrativo ` con los argumentos indicados. |
| 4624 | ` detalle.ganado ` | Aporta un valor o parte de la instrucción iniciada en la línea 4606. |
| 4627 | ` ) ` | Delimita la estructura de la instrucción de la línea 4606. |
| 4630 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 4633 | ` ], ` | Delimita la estructura de la instrucción de la línea 4606. |
| 4636 | ` ) ` | Delimita la estructura de la instrucción de la línea 4606. |
| 4642 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4645 | ` # LISTAR VENTAS ` | Comentario que describe ` LISTAR VENTAS `. |
| 4648 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4654 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` ventas_administrativas `. |
| 4657 | ` def ventas_administrativas( ` | Define la función ` ventas_administrativas ` con los parámetros ` self, info `. |
| 4660 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4657. |
| 4663 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4666 | ` ) -> List[VentaAdministrativaType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4657. |
| 4672 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4678 | ` ventas = ( ` | Asigna el resultado de ` Venta.objects.select_related('comprador').prefetch_related('detalles').order_by ` a ` ventas `. |
| 4681 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4678. |
| 4684 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 4687 | ` .prefetch_related("detalles") ` | Precarga relaciones en consultas agrupadas. |
| 4690 | ` .order_by("-fecha", "-id") ` | Ordena la consulta por los campos indicados. |
| 4693 | ` ) ` | Delimita la estructura de la instrucción de la línea 4678. |
| 4699 | ` return [ ` | Devuelve ` [convertir_venta_administrativa(venta) for venta in ventas] ` al llamador. |
| 4702 | ` convertir_venta_administrativa(venta) ` | Invoca ` convertir_venta_administrativa ` con los argumentos indicados. |
| 4705 | ` for venta in ventas ` | Recorre los elementos según ` venta in ventas `. |
| 4708 | ` ] ` | Delimita la estructura de la instrucción de la línea 4699. |
| 4714 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4717 | ` # DETALLE DE VENTA ` | Comentario que describe ` DETALLE DE VENTA `. |
| 4720 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4726 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` detalle_venta_administrativa `. |
| 4729 | ` def detalle_venta_administrativa( ` | Define la función ` detalle_venta_administrativa ` con los parámetros ` self, info, venta_id `. |
| 4732 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4729. |
| 4735 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4738 | ` venta_id: int, ` | Especifica el valor o tipo de ` venta_id ` mediante ` int `. |
| 4741 | ` ) -> DetalleVentaAdministrativaType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4729. |
| 4747 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4753 | ` venta = ( ` | Asigna el resultado de ` Venta.objects.select_related('comprador').filter(pk=venta_id).first ` a ` venta `. |
| 4756 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4753. |
| 4759 | ` .select_related("comprador") ` | Incluye relaciones en la misma consulta. |
| 4762 | ` .filter(pk=venta_id) ` | Filtra los resultados con los criterios indicados. |
| 4765 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 4768 | ` ) ` | Delimita la estructura de la instrucción de la línea 4753. |
| 4774 | ` if venta is None: ` | Ejecuta esta rama si se cumple ` venta is None `. |
| 4777 | ` return None ` | Devuelve ` None ` al llamador. |
| 4783 | ` detalles = ( ` | Asigna el resultado de ` DetalleVenta.objects.filter(venta_id=venta.pk).select_related('ganado', 'ganado__raza').order_by ` a ` detalles `. |
| 4786 | ` DetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4783. |
| 4789 | ` .filter(venta_id=venta.pk) ` | Filtra los resultados con los criterios indicados. |
| 4792 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 4795 | ` "ganado", ` | Aporta un valor o parte de la instrucción iniciada en la línea 4783. |
| 4798 | ` "ganado__raza", ` | Aporta un valor o parte de la instrucción iniciada en la línea 4783. |
| 4801 | ` ) ` | Delimita la estructura de la instrucción de la línea 4783. |
| 4804 | ` .order_by("ganado__codigo") ` | Ordena la consulta por los campos indicados. |
| 4807 | ` ) ` | Delimita la estructura de la instrucción de la línea 4783. |
| 4813 | ` return DetalleVentaAdministrativaType( ` | Devuelve el resultado de ` DetalleVentaAdministrativaType ` al llamador. |
| 4816 | ` venta=convertir_venta_administrativa( ` | Asigna o pasa ` convertir_venta_administrativa( ` al nombre ` venta `. |
| 4819 | ` venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 4813. |
| 4822 | ` ), ` | Delimita la estructura de la instrucción de la línea 4813. |
| 4825 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 4828 | ` convertir_animal_vendido(detalle) ` | Invoca ` convertir_animal_vendido ` con los argumentos indicados. |
| 4831 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 4834 | ` ], ` | Delimita la estructura de la instrucción de la línea 4813. |
| 4837 | ` ) ` | Delimita la estructura de la instrucción de la línea 4813. |
| 4843 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` razas_administrativas `. |
| 4846 | ` def razas_administrativas( ` | Define la función ` razas_administrativas ` con los parámetros ` self, info `. |
| 4849 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4846. |
| 4852 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4855 | ` ) -> List[RazaAdministrativaType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4846. |
| 4861 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4867 | ` razas = ( ` | Asigna el resultado de ` Raza.objects.filter(activo=True).order_by ` a ` razas `. |
| 4870 | ` Raza.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4867. |
| 4873 | ` .filter(activo=True) ` | Filtra los resultados con los criterios indicados. |
| 4876 | ` .order_by("nombre") ` | Ordena la consulta por los campos indicados. |
| 4879 | ` ) ` | Delimita la estructura de la instrucción de la línea 4867. |
| 4885 | ` return [ ` | Devuelve ` [RazaAdministrativaType(id=str(raza.pk), nombre=raza.nombre, descripcion=raza.descripcion or '') for raza in razas] ` al llamador. |
| 4888 | ` RazaAdministrativaType( ` | Invoca ` RazaAdministrativaType ` con los argumentos indicados. |
| 4891 | ` id=str(raza.pk), ` | Asigna o pasa ` str(raza.pk) ` al nombre ` id `. |
| 4894 | ` nombre=raza.nombre, ` | Asigna o pasa ` raza.nombre ` al nombre ` nombre `. |
| 4897 | ` descripcion=raza.descripcion or "", ` | Asigna o pasa ` raza.descripcion or "" ` al nombre ` descripcion `. |
| 4900 | ` ) ` | Delimita la estructura de la instrucción de la línea 4885. |
| 4903 | ` for raza in razas ` | Recorre los elementos según ` raza in razas `. |
| 4906 | ` ] ` | Delimita la estructura de la instrucción de la línea 4885. |
| 4912 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4915 | ` # LOTES ACTIVOS PARA FORMULARIOS ` | Comentario que describe ` LOTES ACTIVOS PARA FORMULARIOS `. |
| 4918 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4924 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` lotes_activos `. |
| 4927 | ` def lotes_activos( ` | Define la función ` lotes_activos ` con los parámetros ` self, info `. |
| 4930 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 4927. |
| 4933 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 4936 | ` ) -> List[LoteActivoType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 4927. |
| 4942 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 4948 | ` lotes = ( ` | Asigna el resultado de ` Lote.objects.filter(estado='ACTIVO').order_by ` a ` lotes `. |
| 4951 | ` Lote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 4948. |
| 4954 | ` .filter(estado="ACTIVO") ` | Filtra los resultados con los criterios indicados. |
| 4957 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 4960 | ` ) ` | Delimita la estructura de la instrucción de la línea 4948. |
| 4966 | ` return [ ` | Devuelve ` [LoteActivoType(id=str(lote.pk), codigo=lote.codigo, nombre=lote.nombre, descripcion=lote.descripcion or '') for lote in lotes] ` al llamador. |
| 4969 | ` LoteActivoType( ` | Invoca ` LoteActivoType ` con los argumentos indicados. |
| 4972 | ` id=str(lote.pk), ` | Asigna o pasa ` str(lote.pk) ` al nombre ` id `. |
| 4975 | ` codigo=lote.codigo, ` | Asigna o pasa ` lote.codigo ` al nombre ` codigo `. |
| 4978 | ` nombre=lote.nombre, ` | Asigna o pasa ` lote.nombre ` al nombre ` nombre `. |
| 4981 | ` descripcion=lote.descripcion or "", ` | Asigna o pasa ` lote.descripcion or "" ` al nombre ` descripcion `. |
| 4984 | ` ) ` | Delimita la estructura de la instrucción de la línea 4966. |
| 4987 | ` for lote in lotes ` | Recorre los elementos según ` lote in lotes `. |
| 4990 | ` ] ` | Delimita la estructura de la instrucción de la línea 4966. |
| 4996 | ` # ====================================== ` | Comentario o separador visual del código. |
| 4999 | ` # LISTADO ADMINISTRATIVO DE LOTES ` | Comentario que describe ` LISTADO ADMINISTRATIVO DE LOTES `. |
| 5002 | ` # ====================================== ` | Comentario o separador visual del código. |
| 5008 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` lotes_administrativos `. |
| 5011 | ` def lotes_administrativos( ` | Define la función ` lotes_administrativos ` con los parámetros ` self, info `. |
| 5014 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5011. |
| 5017 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 5020 | ` ) -> List[LoteAdministrativoType]: ` | Aporta un valor o parte de la instrucción iniciada en la línea 5011. |
| 5026 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 5032 | ` lotes = ( ` | Asigna el resultado de ` Lote.objects.annotate(total_animales=Count('animales')).order_by ` a ` lotes `. |
| 5035 | ` Lote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 5032. |
| 5038 | ` .annotate( ` | Añade un cálculo a cada resultado. |
| 5041 | ` total_animales=Count("animales") ` | Asigna o pasa ` Count("animales") ` al nombre ` total_animales `. |
| 5044 | ` ) ` | Delimita la estructura de la instrucción de la línea 5032. |
| 5047 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 5050 | ` ) ` | Delimita la estructura de la instrucción de la línea 5032. |
| 5056 | ` return [ ` | Devuelve ` [LoteAdministrativoType(id=str(lote.pk), codigo=lote.codigo, nombre=lote.nombre, descripcion=lote.descripcion or '', estado=lote.estad… ` al llamador. |
| 5059 | ` LoteAdministrativoType( ` | Invoca ` LoteAdministrativoType ` con los argumentos indicados. |
| 5062 | ` id=str(lote.pk), ` | Asigna o pasa ` str(lote.pk) ` al nombre ` id `. |
| 5065 | ` codigo=lote.codigo, ` | Asigna o pasa ` lote.codigo ` al nombre ` codigo `. |
| 5068 | ` nombre=lote.nombre, ` | Asigna o pasa ` lote.nombre ` al nombre ` nombre `. |
| 5071 | ` descripcion=lote.descripcion or "", ` | Asigna o pasa ` lote.descripcion or "" ` al nombre ` descripcion `. |
| 5074 | ` estado=lote.estado, ` | Asigna o pasa ` lote.estado ` al nombre ` estado `. |
| 5075 | ` archivado_en=lote.archivado_en, ` | Asigna o pasa ` lote.archivado_en ` al nombre ` archivado_en `. |
| 5078 | ` total_animales=lote.total_animales, ` | Asigna o pasa ` lote.total_animales ` al nombre ` total_animales `. |
| 5081 | ` fecha_creacion=lote.fecha_creacion, ` | Asigna o pasa ` lote.fecha_creacion ` al nombre ` fecha_creacion `. |
| 5084 | ` cantidad_inicial=lote.cantidad_inicial, ` | Asigna o pasa ` lote.cantidad_inicial ` al nombre ` cantidad_inicial `. |
| 5085 | ` machos_iniciales=lote.machos_iniciales, ` | Asigna o pasa ` lote.machos_iniciales ` al nombre ` machos_iniciales `. |
| 5086 | ` hembras_iniciales=lote.hembras_iniciales, ` | Asigna o pasa ` lote.hembras_iniciales ` al nombre ` hembras_iniciales `. |
| 5089 | ` fecha_inicio=lote.fecha_inicio, ` | Asigna o pasa ` lote.fecha_inicio ` al nombre ` fecha_inicio `. |
| 5092 | ` ) ` | Delimita la estructura de la instrucción de la línea 5056. |
| 5095 | ` for lote in lotes ` | Recorre los elementos según ` lote in lotes `. |
| 5098 | ` ] ` | Delimita la estructura de la instrucción de la línea 5056. |
| 5104 | ` # ====================================== ` | Comentario o separador visual del código. |
| 5107 | ` # DETALLE DE UN LOTE Y SUS ANIMALES ` | Comentario que describe ` DETALLE DE UN LOTE Y SUS ANIMALES `. |
| 5110 | ` # ====================================== ` | Comentario o separador visual del código. |
| 5116 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` detalle_lote_administrativo `. |
| 5119 | ` def detalle_lote_administrativo( ` | Define la función ` detalle_lote_administrativo ` con los parámetros ` self, info, lote_id `. |
| 5122 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5119. |
| 5128 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 5131 | ` lote_id: int, ` | Especifica el valor o tipo de ` lote_id ` mediante ` int `. |
| 5134 | ` ) -> DetalleLoteAdministrativoType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 5119. |
| 5140 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 5146 | ` lote = ( ` | Asigna el resultado de ` Lote.objects.filter(pk=lote_id).annotate(total_animales=Count('animales')).first ` a ` lote `. |
| 5149 | ` Lote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 5146. |
| 5152 | ` .filter(pk=lote_id) ` | Filtra los resultados con los criterios indicados. |
| 5155 | ` .annotate( ` | Añade un cálculo a cada resultado. |
| 5158 | ` total_animales=Count("animales") ` | Asigna o pasa ` Count("animales") ` al nombre ` total_animales `. |
| 5161 | ` ) ` | Delimita la estructura de la instrucción de la línea 5146. |
| 5164 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 5167 | ` ) ` | Delimita la estructura de la instrucción de la línea 5146. |
| 5173 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 5176 | ` return None ` | Devuelve ` None ` al llamador. |
| 5182 | ` animales = ( ` | Asigna el resultado de ` Ganado.objects.filter(lote_actual_id=lote.pk).select_related('raza', 'lote_actual').order_by ` a ` animales `. |
| 5185 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 5182. |
| 5188 | ` .filter(lote_actual_id=lote.pk) ` | Filtra los resultados con los criterios indicados. |
| 5191 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 5194 | ` "raza", ` | Aporta un valor o parte de la instrucción iniciada en la línea 5182. |
| 5197 | ` "lote_actual", ` | Aporta un valor o parte de la instrucción iniciada en la línea 5182. |
| 5200 | ` ) ` | Delimita la estructura de la instrucción de la línea 5182. |
| 5203 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 5206 | ` ) ` | Delimita la estructura de la instrucción de la línea 5182. |
| 5212 | ` lote_detalle = LoteAdministrativoType( ` | Asigna el resultado de ` LoteAdministrativoType ` a ` lote_detalle `. |
| 5215 | ` cantidad_inicial=lote.cantidad_inicial, ` | Asigna o pasa ` lote.cantidad_inicial ` al nombre ` cantidad_inicial `. |
| 5216 | ` machos_iniciales=lote.machos_iniciales, ` | Asigna o pasa ` lote.machos_iniciales ` al nombre ` machos_iniciales `. |
| 5217 | ` hembras_iniciales=lote.hembras_iniciales, ` | Asigna o pasa ` lote.hembras_iniciales ` al nombre ` hembras_iniciales `. |
| 5220 | ` fecha_inicio=lote.fecha_inicio, ` | Asigna o pasa ` lote.fecha_inicio ` al nombre ` fecha_inicio `. |
| 5223 | ` id=str(lote.pk), ` | Asigna o pasa ` str(lote.pk) ` al nombre ` id `. |
| 5226 | ` codigo=lote.codigo, ` | Asigna o pasa ` lote.codigo ` al nombre ` codigo `. |
| 5229 | ` nombre=lote.nombre, ` | Asigna o pasa ` lote.nombre ` al nombre ` nombre `. |
| 5232 | ` descripcion=lote.descripcion or "", ` | Asigna o pasa ` lote.descripcion or "" ` al nombre ` descripcion `. |
| 5235 | ` estado=lote.estado, ` | Asigna o pasa ` lote.estado ` al nombre ` estado `. |
| 5236 | ` archivado_en=lote.archivado_en, ` | Asigna o pasa ` lote.archivado_en ` al nombre ` archivado_en `. |
| 5239 | ` total_animales=lote.total_animales, ` | Asigna o pasa ` lote.total_animales ` al nombre ` total_animales `. |
| 5242 | ` fecha_creacion=lote.fecha_creacion, ` | Asigna o pasa ` lote.fecha_creacion ` al nombre ` fecha_creacion `. |
| 5245 | ` ) ` | Delimita la estructura de la instrucción de la línea 5212. |
| 5251 | ` return DetalleLoteAdministrativoType( ` | Devuelve el resultado de ` DetalleLoteAdministrativoType ` al llamador. |
| 5254 | ` lote=lote_detalle, ` | Asigna o pasa ` lote_detalle ` al nombre ` lote `. |
| 5257 | ` animales=[ ` | Asigna o pasa ` [ ` al nombre ` animales `. |
| 5260 | ` convertir_ganado_administrativo(animal) ` | Invoca ` convertir_ganado_administrativo ` con los argumentos indicados. |
| 5263 | ` for animal in animales ` | Recorre los elementos según ` animal in animales `. |
| 5266 | ` ], ` | Delimita la estructura de la instrucción de la línea 5251. |
| 5269 | ` ) ` | Delimita la estructura de la instrucción de la línea 5251. |
| 5275 | ` # ====================================== ` | Comentario o separador visual del código. |
| 5278 | ` # DETALLE DEL GANADO Y SU HISTORIAL ` | Comentario que describe ` DETALLE DEL GANADO Y SU HISTORIAL `. |
| 5281 | ` # ====================================== ` | Comentario o separador visual del código. |
| 5287 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` detalle_ganado_administrativo `. |
| 5290 | ` def detalle_ganado_administrativo( ` | Define la función ` detalle_ganado_administrativo ` con los parámetros ` self, info, ganado_id `. |
| 5293 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 5290. |
| 5296 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 5299 | ` ganado_id: int, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` int `. |
| 5302 | ` ) -> DetalleGanadoAdministrativoType \| None: ` | Aporta un valor o parte de la instrucción iniciada en la línea 5290. |
| 5308 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 5314 | ` animal = ( ` | Asigna el resultado de ` Ganado.objects.select_related('raza', 'lote_actual').filter(pk=ganado_id).first ` a ` animal `. |
| 5317 | ` Ganado.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 5314. |
| 5320 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 5323 | ` "raza", ` | Aporta un valor o parte de la instrucción iniciada en la línea 5314. |
| 5326 | ` "lote_actual", ` | Aporta un valor o parte de la instrucción iniciada en la línea 5314. |
| 5329 | ` ) ` | Delimita la estructura de la instrucción de la línea 5314. |
| 5332 | ` .filter(pk=ganado_id) ` | Filtra los resultados con los criterios indicados. |
| 5335 | ` .first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 5338 | ` ) ` | Delimita la estructura de la instrucción de la línea 5314. |
| 5344 | ` if animal is None: ` | Ejecuta esta rama si se cumple ` animal is None `. |
| 5347 | ` return None ` | Devuelve ` None ` al llamador. |
| 5353 | ` movimientos = ( ` | Asigna el resultado de ` MovimientoLote.objects.filter(ganado_id=animal.pk).select_related('lote_origen', 'lote_destino', 'usuario').order_by ` a ` movimientos `. |
| 5356 | ` MovimientoLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 5353. |
| 5359 | ` .filter(ganado_id=animal.pk) ` | Filtra los resultados con los criterios indicados. |
| 5362 | ` .select_related( ` | Incluye relaciones en la misma consulta. |
| 5365 | ` "lote_origen", ` | Aporta un valor o parte de la instrucción iniciada en la línea 5353. |
| 5368 | ` "lote_destino", ` | Aporta un valor o parte de la instrucción iniciada en la línea 5353. |
| 5371 | ` "usuario", ` | Aporta un valor o parte de la instrucción iniciada en la línea 5353. |
| 5374 | ` ) ` | Delimita la estructura de la instrucción de la línea 5353. |
| 5377 | ` .order_by( ` | Ordena la consulta por los campos indicados. |
| 5380 | ` "-fecha_movimiento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 5353. |
| 5383 | ` "-id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 5353. |
| 5386 | ` ) ` | Delimita la estructura de la instrucción de la línea 5353. |
| 5389 | ` ) ` | Delimita la estructura de la instrucción de la línea 5353. |
| 5395 | ` return DetalleGanadoAdministrativoType( ` | Devuelve el resultado de ` DetalleGanadoAdministrativoType ` al llamador. |
| 5398 | ` animal=convertir_ganado_administrativo(animal), ` | Asigna o pasa ` convertir_ganado_administrativo(animal) ` al nombre ` animal `. |
| 5401 | ` movimientos=[ ` | Asigna o pasa ` [ ` al nombre ` movimientos `. |
| 5404 | ` convertir_movimiento(movimiento) ` | Invoca ` convertir_movimiento ` con los argumentos indicados. |
| 5407 | ` for movimiento in movimientos ` | Recorre los elementos según ` movimiento in movimientos `. |
| 5410 | ` ], ` | Delimita la estructura de la instrucción de la línea 5395. |
| 5413 | ` ) ` | Delimita la estructura de la instrucción de la línea 5395. |
| 5422 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5425 | ` # DATOS DE ENTRADA GRAPHQL ` | Comentario que describe ` DATOS DE ENTRADA GRAPHQL `. |
| 5428 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5434 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` SolicitudCompraInput `. |
| 5437 | ` class SolicitudCompraInput: ` | Define la clase ` SolicitudCompraInput `. |
| 5440 | ` nombres: str ` | Declara el tipo ` str ` para ` nombres `. |
| 5443 | ` apellidos: str ` | Declara el tipo ` str ` para ` apellidos `. |
| 5446 | ` telefono: str ` | Declara el tipo ` str ` para ` telefono `. |
| 5449 | ` ganado_ids: list[int] ` | Declara el tipo ` list[int] ` para ` ganado_ids `. |
| 5452 | ` email: str = "" ` | Asigna ` '' ` a ` email `. |
| 5455 | ` direccion: str = "" ` | Asigna ` '' ` a ` direccion `. |
| 5458 | ` observacion: str = "" ` | Asigna ` '' ` a ` observacion `. |
| 5467 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` RegistroSolicitudAdministrativaInput `. |
| 5470 | ` class RegistroSolicitudAdministrativaInput: ` | Define la clase ` RegistroSolicitudAdministrativaInput `. |
| 5473 | ` comprador_id: int ` | Declara el tipo ` int ` para ` comprador_id `. |
| 5476 | ` ganado_ids: List[int] ` | Declara el tipo ` List[int] ` para ` ganado_ids `. |
| 5479 | ` observacion: str = "" ` | Asigna ` '' ` a ` observacion `. |
| 5488 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` ActualizarEstadoSolicitudInput `. |
| 5491 | ` class ActualizarEstadoSolicitudInput: ` | Define la clase ` ActualizarEstadoSolicitudInput `. |
| 5494 | ` solicitud_id: int ` | Declara el tipo ` int ` para ` solicitud_id `. |
| 5497 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 5500 | ` observacion: str \| None = None ` | Asigna ` None ` a ` observacion `. |
| 5509 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` RegistroReservaAdministrativaInput `. |
| 5512 | ` class RegistroReservaAdministrativaInput: ` | Define la clase ` RegistroReservaAdministrativaInput `. |
| 5515 | ` comprador_id: int ` | Declara el tipo ` int ` para ` comprador_id `. |
| 5518 | ` ganado_ids: List[int] ` | Declara el tipo ` List[int] ` para ` ganado_ids `. |
| 5521 | ` fecha_vencimiento: datetime ` | Declara el tipo ` datetime ` para ` fecha_vencimiento `. |
| 5524 | ` observacion: str = "" ` | Asigna ` '' ` a ` observacion `. |
| 5533 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` CancelarReservaAdministrativaInput `. |
| 5536 | ` class CancelarReservaAdministrativaInput: ` | Define la clase ` CancelarReservaAdministrativaInput `. |
| 5539 | ` reserva_id: int ` | Declara el tipo ` int ` para ` reserva_id `. |
| 5542 | ` motivo: str = "" ` | Asigna ` '' ` a ` motivo `. |
| 5551 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5554 | ` # APROBACION DE SOLICITUDES ` | Comentario que describe ` APROBACION DE SOLICITUDES `. |
| 5557 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5563 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` AprobarSolicitudCompraInput `. |
| 5566 | ` class AprobarSolicitudCompraInput: ` | Define la clase ` AprobarSolicitudCompraInput `. |
| 5569 | ` solicitud_id: int ` | Declara el tipo ` int ` para ` solicitud_id `. |
| 5572 | ` fecha_vencimiento: datetime ` | Declara el tipo ` datetime ` para ` fecha_vencimiento `. |
| 5575 | ` observacion: str = "" ` | Asigna ` '' ` a ` observacion `. |
| 5584 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5587 | ` # ENTRADAS PARA VENTAS ` | Comentario que describe ` ENTRADAS PARA VENTAS `. |
| 5590 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5596 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` DetalleVentaInput `. |
| 5599 | ` class DetalleVentaInput: ` | Define la clase ` DetalleVentaInput `. |
| 5602 | ` ganado_id: int ` | Declara el tipo ` int ` para ` ganado_id `. |
| 5605 | ` precio_venta: str ` | Declara el tipo ` str ` para ` precio_venta `. |
| 5614 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` RegistrarVentaInput `. |
| 5617 | ` class RegistrarVentaInput: ` | Define la clase ` RegistrarVentaInput `. |
| 5620 | ` comprador_id: int ` | Declara el tipo ` int ` para ` comprador_id `. |
| 5623 | ` detalles: List[DetalleVentaInput] ` | Declara el tipo ` List[DetalleVentaInput] ` para ` detalles `. |
| 5626 | ` observacion: str = "" ` | Asigna ` '' ` a ` observacion `. |
| 5635 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` RegistrarVentaReservadaInput `. |
| 5638 | ` class RegistrarVentaReservadaInput: ` | Define la clase ` RegistrarVentaReservadaInput `. |
| 5641 | ` reserva_id: int ` | Declara el tipo ` int ` para ` reserva_id `. |
| 5644 | ` detalles: List[DetalleVentaInput] ` | Declara el tipo ` List[DetalleVentaInput] ` para ` detalles `. |
| 5647 | ` observacion: str = "" ` | Asigna ` '' ` a ` observacion `. |
| 5656 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` RegistrarVentaLoteInput `. |
| 5659 | ` class RegistrarVentaLoteInput: ` | Define la clase ` RegistrarVentaLoteInput `. |
| 5662 | ` lote_id: int ` | Declara el tipo ` int ` para ` lote_id `. |
| 5665 | ` comprador_id: int ` | Declara el tipo ` int ` para ` comprador_id `. |
| 5668 | ` ganado_ids: List[int] \| None = None ` | Asigna ` None ` a ` ganado_ids `. |
| 5671 | ` precio_total_negociado: str \| None = None ` | Asigna ` None ` a ` precio_total_negociado `. |
| 5674 | ` observacion: str = "" ` | Asigna ` '' ` a ` observacion `. |
| 5683 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` CancelarVentaInput `. |
| 5686 | ` class CancelarVentaInput: ` | Define la clase ` CancelarVentaInput `. |
| 5689 | ` venta_id: int ` | Declara el tipo ` int ` para ` venta_id `. |
| 5692 | ` motivo: str = "" ` | Asigna ` '' ` a ` motivo `. |
| 5701 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` RegistroGanadoInput `. |
| 5704 | ` class RegistroGanadoInput: ` | Define la clase ` RegistroGanadoInput `. |
| 5707 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 5710 | ` nombre_identificador: str ` | Declara el tipo ` str ` para ` nombre_identificador `. |
| 5713 | ` raza_id: int ` | Declara el tipo ` int ` para ` raza_id `. |
| 5716 | ` sexo: str ` | Declara el tipo ` str ` para ` sexo `. |
| 5719 | ` precio: str ` | Declara el tipo ` str ` para ` precio `. |
| 5722 | ` fecha_nacimiento: date \| None = None ` | Asigna ` None ` a ` fecha_nacimiento `. |
| 5725 | ` lote_id: int \| None = None ` | Asigna ` None ` a ` lote_id `. |
| 5728 | ` publicado: bool = False ` | Asigna ` False ` a ` publicado `. |
| 5737 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` RegistroCompradorInput `. |
| 5740 | ` class RegistroCompradorInput: ` | Define la clase ` RegistroCompradorInput `. |
| 5743 | ` nombres: str ` | Declara el tipo ` str ` para ` nombres `. |
| 5746 | ` apellidos: str ` | Declara el tipo ` str ` para ` apellidos `. |
| 5749 | ` telefono: str ` | Declara el tipo ` str ` para ` telefono `. |
| 5752 | ` ci_nit: str \| None = None ` | Asigna ` None ` a ` ci_nit `. |
| 5755 | ` email: str = "" ` | Asigna ` '' ` a ` email `. |
| 5758 | ` direccion: str = "" ` | Asigna ` '' ` a ` direccion `. |
| 5761 | ` estado: str = "ACTIVO" ` | Asigna ` 'ACTIVO' ` a ` estado `. |
| 5770 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` EditarCompradorInput `. |
| 5773 | ` class EditarCompradorInput: ` | Define la clase ` EditarCompradorInput `. |
| 5776 | ` comprador_id: int ` | Declara el tipo ` int ` para ` comprador_id `. |
| 5779 | ` nombres: str ` | Declara el tipo ` str ` para ` nombres `. |
| 5782 | ` apellidos: str ` | Declara el tipo ` str ` para ` apellidos `. |
| 5785 | ` telefono: str ` | Declara el tipo ` str ` para ` telefono `. |
| 5788 | ` ci_nit: str \| None = None ` | Asigna ` None ` a ` ci_nit `. |
| 5791 | ` email: str = "" ` | Asigna ` '' ` a ` email `. |
| 5794 | ` direccion: str = "" ` | Asigna ` '' ` a ` direccion `. |
| 5797 | ` estado: str = "ACTIVO" ` | Asigna ` 'ACTIVO' ` a ` estado `. |
| 5809 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` RegistroLoteInput `. |
| 5812 | ` class RegistroLoteInput: ` | Define la clase ` RegistroLoteInput `. |
| 5815 | ` codigo: str ` | Declara el tipo ` str ` para ` codigo `. |
| 5818 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 5821 | ` descripcion: str = "" ` | Asigna ` '' ` a ` descripcion `. |
| 5824 | ` estado: str = "ACTIVO" ` | Asigna ` 'ACTIVO' ` a ` estado `. |
| 5827 | ` cantidad_inicial: int = 0 ` | Asigna ` 0 ` a ` cantidad_inicial `. |
| 5828 | ` machos_iniciales: int = 0 ` | Asigna ` 0 ` a ` machos_iniciales `. |
| 5829 | ` hembras_iniciales: int = 0 ` | Asigna ` 0 ` a ` hembras_iniciales `. |
| 5832 | ` fecha_inicio: date \| None = None ` | Asigna ` None ` a ` fecha_inicio `. |
| 5841 | ` @strawberry.input ` | Aplica ` strawberry.input ` como decorador a ` EditarLoteInput `. |
| 5844 | ` class EditarLoteInput: ` | Define la clase ` EditarLoteInput `. |
| 5847 | ` lote_id: int ` | Declara el tipo ` int ` para ` lote_id `. |
| 5850 | ` nombre: str ` | Declara el tipo ` str ` para ` nombre `. |
| 5853 | ` descripcion: str ` | Declara el tipo ` str ` para ` descripcion `. |
| 5856 | ` estado: str ` | Declara el tipo ` str ` para ` estado `. |
| 5857 | ` machos_iniciales: int \| None = None ` | Asigna ` None ` a ` machos_iniciales `. |
| 5858 | ` hembras_iniciales: int \| None = None ` | Asigna ` None ` a ` hembras_iniciales `. |
| 5867 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5870 | ` # RESULTADOS GRAPHQL ` | Comentario que describe ` RESULTADOS GRAPHQL `. |
| 5873 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5879 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` SolicitudCompraResultado `. |
| 5882 | ` class SolicitudCompraResultado: ` | Define la clase ` SolicitudCompraResultado `. |
| 5885 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 5888 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 5891 | ` solicitud_id: int \| None = None ` | Asigna ` None ` a ` solicitud_id `. |
| 5900 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` GestionSolicitudResultado `. |
| 5903 | ` class GestionSolicitudResultado: ` | Define la clase ` GestionSolicitudResultado `. |
| 5906 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 5909 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 5912 | ` solicitud_id: int \| None = None ` | Asigna ` None ` a ` solicitud_id `. |
| 5921 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` GestionReservaResultado `. |
| 5924 | ` class GestionReservaResultado: ` | Define la clase ` GestionReservaResultado `. |
| 5927 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 5930 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 5933 | ` reserva_id: int \| None = None ` | Asigna ` None ` a ` reserva_id `. |
| 5942 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5945 | ` # RESULTADO DE GESTION DE VENTAS ` | Comentario que describe ` RESULTADO DE GESTION DE VENTAS `. |
| 5948 | ` # ========================================== ` | Comentario o separador visual del código. |
| 5954 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` GestionVentaResultado `. |
| 5957 | ` class GestionVentaResultado: ` | Define la clase ` GestionVentaResultado `. |
| 5960 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 5963 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 5966 | ` venta_id: int \| None = None ` | Asigna ` None ` a ` venta_id `. |
| 5975 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` RegistroGanadoResultado `. |
| 5978 | ` class RegistroGanadoResultado: ` | Define la clase ` RegistroGanadoResultado `. |
| 5981 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 5984 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 5987 | ` ganado_id: int \| None = None ` | Asigna ` None ` a ` ganado_id `. |
| 5996 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` RegistroLoteResultado `. |
| 5999 | ` class RegistroLoteResultado: ` | Define la clase ` RegistroLoteResultado `. |
| 6002 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 6005 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 6008 | ` lote_id: int \| None = None ` | Asigna ` None ` a ` lote_id `. |
| 6017 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` EditarLoteResultado `. |
| 6020 | ` class EditarLoteResultado: ` | Define la clase ` EditarLoteResultado `. |
| 6023 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 6026 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 6029 | ` lote_id: int \| None = None ` | Asigna ` None ` a ` lote_id `. |
| 6038 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CompradorResultado `. |
| 6041 | ` class CompradorResultado: ` | Define la clase ` CompradorResultado `. |
| 6044 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 6047 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 6050 | ` comprador_id: int \| None = None ` | Asigna ` None ` a ` comprador_id `. |
| 6059 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` MovimientoGanadoResultado `. |
| 6062 | ` class MovimientoGanadoResultado: ` | Define la clase ` MovimientoGanadoResultado `. |
| 6065 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 6068 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 6071 | ` movimiento_id: int \| None = None ` | Asigna ` None ` a ` movimiento_id `. |
| 6074 | ` ganado_id: int \| None = None ` | Asigna ` None ` a ` ganado_id `. |
| 6083 | ` # ========================================== ` | Comentario o separador visual del código. |
| 6086 | ` # MUTACIONES GRAPHQL ` | Comentario que describe ` MUTACIONES GRAPHQL `. |
| 6089 | ` # ========================================== ` | Comentario o separador visual del código. |
| 6092 | ` # ========================================== ` | Comentario o separador visual del código. |
| 6095 | ` # RESULTADO CAMBIO ESTADO TRANSPORTE ` | Comentario que describe ` RESULTADO CAMBIO ESTADO TRANSPORTE `. |
| 6098 | ` # ========================================== ` | Comentario o separador visual del código. |
| 6104 | ` from datetime import date as FechaPesoGrupal ` | Importa ` date como FechaPesoGrupal ` desde ` datetime `. |
| 6110 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ResultadoGuardarPesoGrupalV2 `. |
| 6113 | ` class ResultadoGuardarPesoGrupalV2: ` | Define la clase ` ResultadoGuardarPesoGrupalV2 `. |
| 6116 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 6119 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 6122 | ` pesaje_id: strawberry.ID \| None = None ` | Asigna ` None ` a ` pesaje_id `. |
| 6128 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` CambioEstadoTransporteResultado `. |
| 6131 | ` class CambioEstadoTransporteResultado: ` | Define la clase ` CambioEstadoTransporteResultado `. |
| 6134 | ` exito: bool ` | Declara el tipo ` bool ` para ` exito `. |
| 6137 | ` mensaje: str ` | Declara el tipo ` str ` para ` mensaje `. |
| 6140 | ` transporte_id: strawberry.ID \| None ` | Declara el tipo ` strawberry.ID \| None ` para ` transporte_id `. |
| 6143 | ` estado: str \| None ` | Declara el tipo ` str \| None ` para ` estado `. |
| 6146 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` Mutation `. |
| 6149 | ` class Mutation( ` | Define la clase ` Mutation ` que hereda de ` MutacionesCobrosEntregasCabezasV2, MutacionesGastosLoteV2, MutacionesFinanzas, MutacionesGastos, MutacionesGanadoMasivo, MutacionesPes… `. |
| 6152 | ` MutacionesCobrosEntregasCabezasV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6155 | ` MutacionesGastosLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6158 | ` MutacionesFinanzas, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6161 | ` MutacionesGastos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6164 | ` MutacionesGanadoMasivo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6167 | ` MutacionesPesosV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6170 | ` MutacionesAlimentacionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6173 | ` MutacionesMortalidadV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6176 | ` MutacionesTratamientosV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6179 | ` MutacionesCabezasLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6182 | ` MutacionesCobrosLoteV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6149. |
| 6185 | ` ): ` | Delimita la estructura de la instrucción de la línea 6149. |
| 6191 | ` # ====================================== ` | Comentario o separador visual del código. |
| 6194 | ` # REGISTRAR CONVERSION ALIMENTICIA ` | Comentario que describe ` REGISTRAR CONVERSION ALIMENTICIA `. |
| 6197 | ` # ====================================== ` | Comentario o separador visual del código. |
| 6203 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_conversion_lote_v2 `. |
| 6206 | ` def registrar_conversion_lote_v2( ` | Define la función ` registrar_conversion_lote_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin, cantidad_bovinos, peso_inicial_kg, peso_final_kg, alimento_consumido_kg, observacion `. |
| 6209 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6206. |
| 6212 | ` info: strawberry.Info, ` | Especifica el valor o tipo de ` info ` mediante ` strawberry.Info `. |
| 6215 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 6218 | ` fecha_inicio: FechaConversionV2, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` FechaConversionV2 `. |
| 6221 | ` fecha_fin: FechaConversionV2, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` FechaConversionV2 `. |
| 6224 | ` cantidad_bovinos: int, ` | Especifica el valor o tipo de ` cantidad_bovinos ` mediante ` int `. |
| 6227 | ` peso_inicial_kg: str, ` | Especifica el valor o tipo de ` peso_inicial_kg ` mediante ` str `. |
| 6230 | ` peso_final_kg: str, ` | Especifica el valor o tipo de ` peso_final_kg ` mediante ` str `. |
| 6233 | ` alimento_consumido_kg: str, ` | Especifica el valor o tipo de ` alimento_consumido_kg ` mediante ` str `. |
| 6236 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 6239 | ` ) -> ResultadoConversionLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 6206. |
| 6245 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 6251 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 6254 | ` from ganado.models import Lote ` | Importa ` Lote ` desde ` ganado.models `. |
| 6260 | ` if not str(lote_id).isdigit(): ` | Ejecuta esta rama si se cumple ` not str(lote_id).isdigit() `. |
| 6263 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6266 | ` "Identificador de lote inválido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6263. |
| 6269 | ` ) ` | Delimita la estructura de la instrucción de la línea 6263. |
| 6275 | ` lote = Lote.objects.filter( ` | Asigna el resultado de ` Lote.objects.filter(pk=int(str(lote_id))).first ` a ` lote `. |
| 6278 | ` pk=int(str(lote_id)) ` | Asigna o pasa ` int(str(lote_id)) ` al nombre ` pk `. |
| 6281 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 6283 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 6286 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6289 | ` "El lote no existe." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6286. |
| 6292 | ` ) ` | Delimita la estructura de la instrucción de la línea 6286. |
| 6294 | ` lote.validar_disponible() ` | Invoca ` lote.validar_disponible ` con los argumentos indicados. |
| 6300 | ` if cantidad_bovinos <= 0: ` | Ejecuta esta rama si se cumple ` cantidad_bovinos <= 0 `. |
| 6303 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6306 | ` "La cantidad de bovinos debe " ` | Aporta un valor o parte de la instrucción iniciada en la línea 6303. |
| 6309 | ` "ser mayor a cero." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6303. |
| 6312 | ` ) ` | Delimita la estructura de la instrucción de la línea 6303. |
| 6318 | ` if fecha_inicio >= fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio >= fecha_fin `. |
| 6321 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6324 | ` "La fecha final debe ser " ` | Aporta un valor o parte de la instrucción iniciada en la línea 6321. |
| 6327 | ` "posterior a la inicial." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6321. |
| 6330 | ` ) ` | Delimita la estructura de la instrucción de la línea 6321. |
| 6336 | ` if fecha_fin > ZonaConversionV2.localdate(): ` | Ejecuta esta rama si se cumple ` fecha_fin > ZonaConversionV2.localdate() `. |
| 6339 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6342 | ` "No puedes registrar un período futuro." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6339. |
| 6345 | ` ) ` | Delimita la estructura de la instrucción de la línea 6339. |
| 6351 | ` def convertir_decimal(valor): ` | Define la función ` convertir_decimal ` con los parámetros ` valor `. |
| 6354 | ` limpio = valor.strip().replace(",", ".") ` | Asigna ` valor.strip().replace(',', '.') ` a ` limpio `. |
| 6360 | ` if not re.fullmatch( ` | Ejecuta esta rama si se cumple ` not re.fullmatch('\\d{1,9}(?:\\.\\d{1,2})?', limpio) `. |
| 6363 | ` r"\d{1,9}(?:\.\d{1,2})?", ` | Aporta un valor o parte de la instrucción iniciada en la línea 6360. |
| 6366 | ` limpio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6360. |
| 6369 | ` ): ` | Delimita la estructura de la instrucción de la línea 6360. |
| 6372 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6375 | ` "Los valores deben ser positivos " ` | Aporta un valor o parte de la instrucción iniciada en la línea 6372. |
| 6378 | ` "y tener máximo dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6372. |
| 6381 | ` ) ` | Delimita la estructura de la instrucción de la línea 6372. |
| 6387 | ` resultado = DecimalConversionV2(limpio) ` | Asigna ` DecimalConversionV2(limpio) ` a ` resultado `. |
| 6393 | ` if resultado <= 0: ` | Ejecuta esta rama si se cumple ` resultado <= 0 `. |
| 6396 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6399 | ` "Todos los valores deben ser " ` | Aporta un valor o parte de la instrucción iniciada en la línea 6396. |
| 6402 | ` "mayores a cero." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6396. |
| 6405 | ` ) ` | Delimita la estructura de la instrucción de la línea 6396. |
| 6411 | ` return resultado ` | Devuelve ` resultado ` al llamador. |
| 6417 | ` inicial = convertir_decimal(peso_inicial_kg) ` | Asigna ` convertir_decimal(peso_inicial_kg) ` a ` inicial `. |
| 6420 | ` final = convertir_decimal(peso_final_kg) ` | Asigna ` convertir_decimal(peso_final_kg) ` a ` final `. |
| 6423 | ` alimento = convertir_decimal( ` | Asigna el resultado de ` convertir_decimal ` a ` alimento `. |
| 6426 | ` alimento_consumido_kg ` | Aporta un valor o parte de la instrucción iniciada en la línea 6423. |
| 6429 | ` ) ` | Delimita la estructura de la instrucción de la línea 6423. |
| 6435 | ` if final <= inicial: ` | Ejecuta esta rama si se cumple ` final <= inicial `. |
| 6438 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6441 | ` "El peso final debe superar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 6438. |
| 6444 | ` "el peso inicial." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6438. |
| 6447 | ` ) ` | Delimita la estructura de la instrucción de la línea 6438. |
| 6453 | ` registro = ConversionAlimenticiaLote( ` | Asigna el resultado de ` ConversionAlimenticiaLote ` a ` registro `. |
| 6456 | ` lote_id=int(str(lote_id)), ` | Asigna o pasa ` int(str(lote_id)) ` al nombre ` lote_id `. |
| 6459 | ` fecha_inicio=fecha_inicio, ` | Asigna o pasa ` fecha_inicio ` al nombre ` fecha_inicio `. |
| 6462 | ` fecha_fin=fecha_fin, ` | Asigna o pasa ` fecha_fin ` al nombre ` fecha_fin `. |
| 6465 | ` cantidad_bovinos=cantidad_bovinos, ` | Asigna o pasa ` cantidad_bovinos ` al nombre ` cantidad_bovinos `. |
| 6468 | ` peso_inicial_kg=inicial, ` | Asigna o pasa ` inicial ` al nombre ` peso_inicial_kg `. |
| 6471 | ` peso_final_kg=final, ` | Asigna o pasa ` final ` al nombre ` peso_final_kg `. |
| 6474 | ` alimento_consumido_kg=alimento, ` | Asigna o pasa ` alimento ` al nombre ` alimento_consumido_kg `. |
| 6477 | ` observacion=observacion.strip()[:1000], ` | Asigna o pasa ` observacion.strip()[:1000] ` al nombre ` observacion `. |
| 6480 | ` ) ` | Delimita la estructura de la instrucción de la línea 6453. |
| 6486 | ` registro.full_clean() ` | Ejecuta la validación del modelo. |
| 6492 | ` with TransaccionConversionV2.atomic(): ` | Ejecuta el bloque bajo el contexto de ` TransaccionConversionV2.atomic() `. |
| 6495 | ` registro.save() ` | Guarda los cambios de la instancia. |
| 6501 | ` return ResultadoConversionLoteV2( ` | Devuelve el resultado de ` ResultadoConversionLoteV2 ` al llamador. |
| 6504 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 6507 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 6510 | ` "Conversión alimenticia " ` | Aporta un valor o parte de la instrucción iniciada en la línea 6501. |
| 6513 | ` "registrada correctamente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6501. |
| 6516 | ` ), ` | Delimita la estructura de la instrucción de la línea 6501. |
| 6519 | ` registro_id=strawberry.ID( ` | Asigna o pasa ` strawberry.ID( ` al nombre ` registro_id `. |
| 6522 | ` str(registro.pk) ` | Invoca ` str ` con los argumentos indicados. |
| 6525 | ` ), ` | Delimita la estructura de la instrucción de la línea 6501. |
| 6528 | ` ) ` | Delimita la estructura de la instrucción de la línea 6501. |
| 6534 | ` except ( ` | Atiende ` (ValueError, DecimalInvalidoConversionV2, ErrorConversionV2, ErrorIntegridadConversionV2) ` y la guarda como ` error `. |
| 6537 | ` ValueError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6534. |
| 6540 | ` DecimalInvalidoConversionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6534. |
| 6543 | ` ErrorConversionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6534. |
| 6546 | ` ErrorIntegridadConversionV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6534. |
| 6549 | ` ) as error: ` | Aporta un valor o parte de la instrucción iniciada en la línea 6534. |
| 6555 | ` return ResultadoConversionLoteV2( ` | Devuelve el resultado de ` ResultadoConversionLoteV2 ` al llamador. |
| 6558 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 6561 | ` mensaje=str(error), ` | Asigna o pasa ` str(error) ` al nombre ` mensaje `. |
| 6564 | ` ) ` | Delimita la estructura de la instrucción de la línea 6555. |
| 6570 | ` # ========================================== ` | Comentario o separador visual del código. |
| 6573 | ` # REGISTRAR TRATAMIENTO POR LOTE ` | Comentario que describe ` REGISTRAR TRATAMIENTO POR LOTE `. |
| 6576 | ` # ========================================== ` | Comentario o separador visual del código. |
| 6582 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_tratamiento_lote_v2 `. |
| 6585 | ` def registrar_tratamiento_lote_v2( ` | Define la función ` registrar_tratamiento_lote_v2 ` con los parámetros ` self, info, lote_id, tipo, medicamento, dosis, unidad, via, duracion_dias, fecha, hora, observacion `. |
| 6588 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6585. |
| 6591 | ` info: strawberry.Info, ` | Especifica el valor o tipo de ` info ` mediante ` strawberry.Info `. |
| 6594 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 6597 | ` tipo: str, ` | Especifica el valor o tipo de ` tipo ` mediante ` str `. |
| 6600 | ` medicamento: str, ` | Especifica el valor o tipo de ` medicamento ` mediante ` str `. |
| 6603 | ` dosis: str, ` | Especifica el valor o tipo de ` dosis ` mediante ` str `. |
| 6606 | ` unidad: str, ` | Especifica el valor o tipo de ` unidad ` mediante ` str `. |
| 6609 | ` via: str, ` | Especifica el valor o tipo de ` via ` mediante ` str `. |
| 6612 | ` duracion_dias: int, ` | Especifica el valor o tipo de ` duracion_dias ` mediante ` int `. |
| 6615 | ` fecha: FechaTratamientoV2, ` | Especifica el valor o tipo de ` fecha ` mediante ` FechaTratamientoV2 `. |
| 6618 | ` hora: str, ` | Especifica el valor o tipo de ` hora ` mediante ` str `. |
| 6621 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 6624 | ` ) -> ResultadoTratamientoLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 6585. |
| 6630 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 6636 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 6639 | ` if not str(lote_id).isdigit(): ` | Ejecuta esta rama si se cumple ` not str(lote_id).isdigit() `. |
| 6642 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6645 | ` "ID de lote inválido" ` | Aporta un valor o parte de la instrucción iniciada en la línea 6642. |
| 6648 | ` ) ` | Delimita la estructura de la instrucción de la línea 6642. |
| 6654 | ` lote = Lote.objects.filter( ` | Asigna el resultado de ` Lote.objects.filter(pk=int(str(lote_id))).first ` a ` lote `. |
| 6657 | ` pk=int(str(lote_id)) ` | Asigna o pasa ` int(str(lote_id)) ` al nombre ` pk `. |
| 6660 | ` ).first() ` | Obtiene el primer resultado o None si no hay coincidencias. |
| 6662 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 6665 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6668 | ` "No existe el lote indicado" ` | Aporta un valor o parte de la instrucción iniciada en la línea 6665. |
| 6671 | ` ) ` | Delimita la estructura de la instrucción de la línea 6665. |
| 6673 | ` lote.validar_disponible() ` | Invoca ` lote.validar_disponible ` con los argumentos indicados. |
| 6679 | ` dosis_limpia = ( ` | Asigna ` dosis.strip().replace(',', '.') ` a ` dosis_limpia `. |
| 6682 | ` dosis.strip().replace(",", ".") ` | Invoca ` dosis.strip ` con los argumentos indicados. |
| 6685 | ` ) ` | Delimita la estructura de la instrucción de la línea 6679. |
| 6691 | ` if not re.fullmatch( ` | Ejecuta esta rama si se cumple ` not re.fullmatch('\\d{1,8}(?:\\.\\d{1,2})?', dosis_limpia) `. |
| 6694 | ` r"\d{1,8}(?:\.\d{1,2})?", ` | Aporta un valor o parte de la instrucción iniciada en la línea 6691. |
| 6697 | ` dosis_limpia, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6691. |
| 6700 | ` ): ` | Delimita la estructura de la instrucción de la línea 6691. |
| 6703 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6706 | ` "Dosis inválida: máximo dos decimales" ` | Aporta un valor o parte de la instrucción iniciada en la línea 6703. |
| 6709 | ` ) ` | Delimita la estructura de la instrucción de la línea 6703. |
| 6715 | ` if not 1 <= duracion_dias <= 365: ` | Ejecuta esta rama si se cumple ` not 1 <= duracion_dias <= 365 `. |
| 6718 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6721 | ` "La duración debe estar " ` | Aporta un valor o parte de la instrucción iniciada en la línea 6718. |
| 6724 | ` "entre 1 y 365 días" ` | Aporta un valor o parte de la instrucción iniciada en la línea 6718. |
| 6727 | ` ) ` | Delimita la estructura de la instrucción de la línea 6718. |
| 6733 | ` tratamiento = TratamientoLote( ` | Asigna el resultado de ` TratamientoLote ` a ` tratamiento `. |
| 6736 | ` lote_id=int(str(lote_id)), ` | Asigna o pasa ` int(str(lote_id)) ` al nombre ` lote_id `. |
| 6739 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 6742 | ` medicamento=medicamento.strip(), ` | Asigna o pasa ` medicamento.strip() ` al nombre ` medicamento `. |
| 6745 | ` dosis=DecimalTratamientoV2( ` | Asigna o pasa ` DecimalTratamientoV2( ` al nombre ` dosis `. |
| 6748 | ` dosis_limpia ` | Aporta un valor o parte de la instrucción iniciada en la línea 6733. |
| 6751 | ` ), ` | Delimita la estructura de la instrucción de la línea 6733. |
| 6754 | ` unidad=unidad, ` | Asigna o pasa ` unidad ` al nombre ` unidad `. |
| 6757 | ` via=via, ` | Asigna o pasa ` via ` al nombre ` via `. |
| 6760 | ` duracion_dias=duracion_dias, ` | Asigna o pasa ` duracion_dias ` al nombre ` duracion_dias `. |
| 6763 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 6766 | ` hora=HoraTratamientoV2.fromisoformat( ` | Asigna o pasa ` HoraTratamientoV2.fromisoformat( ` al nombre ` hora `. |
| 6769 | ` hora ` | Aporta un valor o parte de la instrucción iniciada en la línea 6733. |
| 6772 | ` ), ` | Delimita la estructura de la instrucción de la línea 6733. |
| 6775 | ` observacion=observacion.strip()[:1000], ` | Asigna o pasa ` observacion.strip()[:1000] ` al nombre ` observacion `. |
| 6778 | ` ) ` | Delimita la estructura de la instrucción de la línea 6733. |
| 6784 | ` tratamiento.full_clean() ` | Ejecuta la validación del modelo. |
| 6787 | ` tratamiento.save() ` | Guarda los cambios de la instancia. |
| 6793 | ` return ResultadoTratamientoLoteV2( ` | Devuelve el resultado de ` ResultadoTratamientoLoteV2 ` al llamador. |
| 6796 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 6799 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 6802 | ` "Tratamiento registrado correctamente" ` | Aporta un valor o parte de la instrucción iniciada en la línea 6793. |
| 6805 | ` ), ` | Delimita la estructura de la instrucción de la línea 6793. |
| 6808 | ` tratamiento_id=strawberry.ID( ` | Asigna o pasa ` strawberry.ID( ` al nombre ` tratamiento_id `. |
| 6811 | ` str(tratamiento.pk) ` | Invoca ` str ` con los argumentos indicados. |
| 6814 | ` ), ` | Delimita la estructura de la instrucción de la línea 6793. |
| 6817 | ` ) ` | Delimita la estructura de la instrucción de la línea 6793. |
| 6823 | ` except ( ` | Atiende ` (ValueError, ErrorTratamientoV2) ` y la guarda como ` error `. |
| 6826 | ` ValueError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6823. |
| 6829 | ` ErrorTratamientoV2, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6823. |
| 6832 | ` ) as error: ` | Aporta un valor o parte de la instrucción iniciada en la línea 6823. |
| 6835 | ` return ResultadoTratamientoLoteV2( ` | Devuelve el resultado de ` ResultadoTratamientoLoteV2 ` al llamador. |
| 6838 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 6841 | ` mensaje=str(error), ` | Asigna o pasa ` str(error) ` al nombre ` mensaje `. |
| 6844 | ` ) ` | Delimita la estructura de la instrucción de la línea 6835. |
| 6850 | ` # ========================================= ` | Comentario o separador visual del código. |
| 6853 | ` # CONTROL - REGISTRAR PESAJE GRUPAL ` | Comentario que describe ` CONTROL - REGISTRAR PESAJE GRUPAL `. |
| 6856 | ` # ========================================= ` | Comentario o separador visual del código. |
| 6862 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_pesaje_grupal_lote_v2 `. |
| 6865 | ` def registrar_pesaje_grupal_lote_v2( ` | Define la función ` registrar_pesaje_grupal_lote_v2 ` con los parámetros ` self, info, lote_id, cantidad_bovinos, peso_promedio_kg, fecha_pesaje, observacion `. |
| 6868 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6865. |
| 6871 | ` info: strawberry.Info, ` | Especifica el valor o tipo de ` info ` mediante ` strawberry.Info `. |
| 6874 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 6877 | ` cantidad_bovinos: int, ` | Especifica el valor o tipo de ` cantidad_bovinos ` mediante ` int `. |
| 6880 | ` peso_promedio_kg: str, ` | Especifica el valor o tipo de ` peso_promedio_kg ` mediante ` str `. |
| 6883 | ` fecha_pesaje: FechaPesoGrupal, ` | Especifica el valor o tipo de ` fecha_pesaje ` mediante ` FechaPesoGrupal `. |
| 6886 | ` observacion: str = "", ` | Especifica el valor o tipo de ` observacion ` mediante ` str = "" `. |
| 6889 | ` ) -> ResultadoGuardarPesoGrupalV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 6865. |
| 6895 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 6901 | ` from decimal import Decimal, InvalidOperation ` | Importa ` Decimal, InvalidOperation ` desde ` decimal `. |
| 6904 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6907 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 6910 | ` from ganado.models import Lote, PesajeGrupalLote ` | Importa ` Lote, PesajeGrupalLote ` desde ` ganado.models `. |
| 6913 | ` import re ` | Importa ` re `. |
| 6919 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 6922 | ` if not str(lote_id).isdigit(): ` | Ejecuta esta rama si se cumple ` not str(lote_id).isdigit() `. |
| 6925 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6928 | ` "El identificador del lote no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6925. |
| 6931 | ` ) ` | Delimita la estructura de la instrucción de la línea 6925. |
| 6937 | ` if cantidad_bovinos <= 0: ` | Ejecuta esta rama si se cumple ` cantidad_bovinos <= 0 `. |
| 6940 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6943 | ` "La cantidad de bovinos debe ser positiva." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6940. |
| 6946 | ` ) ` | Delimita la estructura de la instrucción de la línea 6940. |
| 6952 | ` texto_peso = peso_promedio_kg.strip() ` | Asigna ` peso_promedio_kg.strip() ` a ` texto_peso `. |
| 6958 | ` if not re.fullmatch( ` | Ejecuta esta rama si se cumple ` not re.fullmatch('\\d{1,8}(?:\\.\\d{1,2})?', texto_peso) `. |
| 6961 | ` r"\d{1,8}(?:\.\d{1,2})?", ` | Aporta un valor o parte de la instrucción iniciada en la línea 6958. |
| 6964 | ` texto_peso, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6958. |
| 6967 | ` ): ` | Delimita la estructura de la instrucción de la línea 6958. |
| 6970 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6973 | ` "El peso debe tener hasta dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6970. |
| 6976 | ` ) ` | Delimita la estructura de la instrucción de la línea 6970. |
| 6982 | ` peso = Decimal(texto_peso) ` | Asigna ` Decimal(texto_peso) ` a ` peso `. |
| 6988 | ` if peso <= 0: ` | Ejecuta esta rama si se cumple ` peso <= 0 `. |
| 6991 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 6994 | ` "El peso debe ser mayor a cero." ` | Aporta un valor o parte de la instrucción iniciada en la línea 6991. |
| 6997 | ` ) ` | Delimita la estructura de la instrucción de la línea 6991. |
| 7003 | ` if fecha_pesaje > timezone.localdate(): ` | Ejecuta esta rama si se cumple ` fecha_pesaje > timezone.localdate() `. |
| 7006 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7009 | ` "No puedes registrar un pesaje futuro." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7006. |
| 7012 | ` ) ` | Delimita la estructura de la instrucción de la línea 7006. |
| 7018 | ` lote = Lote.objects.get( ` | Asigna el resultado de ` Lote.objects.get ` a ` lote `. |
| 7021 | ` pk=int(str(lote_id)) ` | Asigna o pasa ` int(str(lote_id)) ` al nombre ` pk `. |
| 7024 | ` ) ` | Delimita la estructura de la instrucción de la línea 7018. |
| 7026 | ` lote.validar_disponible() ` | Invoca ` lote.validar_disponible ` con los argumentos indicados. |
| 7032 | ` cantidad_inicial = getattr( ` | Asigna el resultado de ` getattr ` a ` cantidad_inicial `. |
| 7035 | ` lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7032. |
| 7038 | ` "cantidad_inicial", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7032. |
| 7041 | ` None, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7032. |
| 7044 | ` ) ` | Delimita la estructura de la instrucción de la línea 7032. |
| 7050 | ` if ( ` | Ejecuta esta rama si se cumple ` cantidad_inicial is not None and int(cantidad_inicial) > 0 and (cantidad_bovinos > int(cantidad_inicial)) `. |
| 7053 | ` cantidad_inicial is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 7050. |
| 7056 | ` and int(cantidad_inicial) > 0 ` | Invoca ` int ` con los argumentos indicados. |
| 7059 | ` and cantidad_bovinos > int(cantidad_inicial) ` | Invoca ` int ` con los argumentos indicados. |
| 7062 | ` ): ` | Delimita la estructura de la instrucción de la línea 7050. |
| 7065 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7068 | ` "La muestra supera la cantidad inicial " ` | Aporta un valor o parte de la instrucción iniciada en la línea 7065. |
| 7071 | ` "de bovinos del lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7065. |
| 7074 | ` ) ` | Delimita la estructura de la instrucción de la línea 7065. |
| 7080 | ` registro = PesajeGrupalLote( ` | Asigna el resultado de ` PesajeGrupalLote ` a ` registro `. |
| 7083 | ` lote=lote, ` | Asigna o pasa ` lote ` al nombre ` lote `. |
| 7086 | ` cantidad_bovinos=cantidad_bovinos, ` | Asigna o pasa ` cantidad_bovinos ` al nombre ` cantidad_bovinos `. |
| 7089 | ` peso_promedio_kg=peso, ` | Asigna o pasa ` peso ` al nombre ` peso_promedio_kg `. |
| 7092 | ` fecha_pesaje=fecha_pesaje, ` | Asigna o pasa ` fecha_pesaje ` al nombre ` fecha_pesaje `. |
| 7095 | ` observacion=observacion.strip()[:1000], ` | Asigna o pasa ` observacion.strip()[:1000] ` al nombre ` observacion `. |
| 7098 | ` ) ` | Delimita la estructura de la instrucción de la línea 7080. |
| 7104 | ` registro.full_clean() ` | Ejecuta la validación del modelo. |
| 7107 | ` registro.save() ` | Guarda los cambios de la instancia. |
| 7113 | ` return ResultadoGuardarPesoGrupalV2( ` | Devuelve el resultado de ` ResultadoGuardarPesoGrupalV2 ` al llamador. |
| 7116 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 7119 | ` mensaje="Pesaje grupal registrado correctamente.", ` | Asigna o pasa ` "Pesaje grupal registrado correctamente." ` al nombre ` mensaje `. |
| 7122 | ` pesaje_id=strawberry.ID(str(registro.pk)), ` | Asigna o pasa ` strawberry.ID(str(registro.pk)) ` al nombre ` pesaje_id `. |
| 7125 | ` ) ` | Delimita la estructura de la instrucción de la línea 7113. |
| 7131 | ` except ( ` | Atiende ` (ValueError, InvalidOperation, ValidationError, Lote.DoesNotExist) ` y la guarda como ` error `. |
| 7134 | ` ValueError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7131. |
| 7137 | ` InvalidOperation, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7131. |
| 7140 | ` ValidationError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7131. |
| 7143 | ` Lote.DoesNotExist, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7131. |
| 7146 | ` ) as error: ` | Aporta un valor o parte de la instrucción iniciada en la línea 7131. |
| 7152 | ` return ResultadoGuardarPesoGrupalV2( ` | Devuelve el resultado de ` ResultadoGuardarPesoGrupalV2 ` al llamador. |
| 7155 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 7158 | ` mensaje=str(error), ` | Asigna o pasa ` str(error) ` al nombre ` mensaje `. |
| 7161 | ` ) ` | Delimita la estructura de la instrucción de la línea 7152. |
| 7167 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_ingreso_adicional_lote_v2 `. |
| 7170 | ` def registrar_ingreso_adicional_lote_v2( ` | Define la función ` registrar_ingreso_adicional_lote_v2 ` con los parámetros ` self, info, datos `. |
| 7173 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7170. |
| 7176 | ` info: strawberry.Info, ` | Especifica el valor o tipo de ` info ` mediante ` strawberry.Info `. |
| 7179 | ` datos: NuevoIngresoAdicionalLoteV2Input, ` | Especifica el valor o tipo de ` datos ` mediante ` NuevoIngresoAdicionalLoteV2Input `. |
| 7182 | ` ) -> ResultadoIngresoAdicionalLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 7170. |
| 7188 | ` _verificar_admin_ingresos(info) ` | Invoca ` _verificar_admin_ingresos ` con los argumentos indicados. |
| 7194 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 7197 | ` if not str(datos.lote_id).isdigit(): ` | Ejecuta esta rama si se cumple ` not str(datos.lote_id).isdigit() `. |
| 7200 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7203 | ` "El ID del lote no es válido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7200. |
| 7206 | ` ) ` | Delimita la estructura de la instrucción de la línea 7200. |
| 7212 | ` lote = ModeloLoteIngreso.objects.get( ` | Asigna el resultado de ` ModeloLoteIngreso.objects.get ` a ` lote `. |
| 7215 | ` pk=int(str(datos.lote_id)) ` | Asigna o pasa ` int(str(datos.lote_id)) ` al nombre ` pk `. |
| 7218 | ` ) ` | Delimita la estructura de la instrucción de la línea 7212. |
| 7220 | ` lote.validar_disponible() ` | Invoca ` lote.validar_disponible ` con los argumentos indicados. |
| 7226 | ` categoria = datos.categoria.strip().upper() ` | Asigna ` datos.categoria.strip().upper() ` a ` categoria `. |
| 7229 | ` unidad = datos.unidad.strip().upper() ` | Asigna ` datos.unidad.strip().upper() ` a ` unidad `. |
| 7232 | ` concepto = datos.concepto.strip() ` | Asigna ` datos.concepto.strip() ` a ` concepto `. |
| 7238 | ` if categoria not in ( ` | Ejecuta esta rama si se cumple ` categoria not in ('SUBPRODUCTOS', 'OTROS') `. |
| 7241 | ` "SUBPRODUCTOS", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7238. |
| 7244 | ` "OTROS", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7238. |
| 7247 | ` ): ` | Delimita la estructura de la instrucción de la línea 7238. |
| 7250 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7253 | ` "Categoría de ingreso no permitida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7250. |
| 7256 | ` ) ` | Delimita la estructura de la instrucción de la línea 7250. |
| 7262 | ` if not concepto: ` | Ejecuta esta rama si se cumple ` not concepto `. |
| 7265 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7268 | ` "Ingresa un concepto." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7265. |
| 7271 | ` ) ` | Delimita la estructura de la instrucción de la línea 7265. |
| 7277 | ` if len(concepto) > 160: ` | Ejecuta esta rama si se cumple ` len(concepto) > 160 `. |
| 7280 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7283 | ` "El concepto es demasiado largo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7280. |
| 7286 | ` ) ` | Delimita la estructura de la instrucción de la línea 7280. |
| 7292 | ` cantidad_texto = ( ` | Asigna el resultado de ` datos.cantidad.strip().replace ` a ` cantidad_texto `. |
| 7295 | ` datos.cantidad.strip() ` | Invoca ` datos.cantidad.strip ` con los argumentos indicados. |
| 7298 | ` .replace(",", ".") ` | Invoca ` .replace ` con los argumentos indicados. |
| 7301 | ` ) ` | Delimita la estructura de la instrucción de la línea 7292. |
| 7307 | ` precio_texto = ( ` | Asigna el resultado de ` datos.precio_unitario.strip().replace ` a ` precio_texto `. |
| 7310 | ` datos.precio_unitario.strip() ` | Invoca ` datos.precio_unitario.strip ` con los argumentos indicados. |
| 7313 | ` .replace(",", ".") ` | Invoca ` .replace ` con los argumentos indicados. |
| 7316 | ` ) ` | Delimita la estructura de la instrucción de la línea 7307. |
| 7322 | ` import re ` | Importa ` re `. |
| 7328 | ` if not re.fullmatch( ` | Ejecuta esta rama si se cumple ` not re.fullmatch('\\d+(?:\\.\\d{1,3})?', cantidad_texto) `. |
| 7331 | ` r"\d+(?:\.\d{1,3})?", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7328. |
| 7334 | ` cantidad_texto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7328. |
| 7337 | ` ): ` | Delimita la estructura de la instrucción de la línea 7328. |
| 7340 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7343 | ` "La cantidad debe tener hasta " ` | Aporta un valor o parte de la instrucción iniciada en la línea 7340. |
| 7346 | ` "tres decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7340. |
| 7349 | ` ) ` | Delimita la estructura de la instrucción de la línea 7340. |
| 7355 | ` if not re.fullmatch( ` | Ejecuta esta rama si se cumple ` not re.fullmatch('\\d+(?:\\.\\d{1,2})?', precio_texto) `. |
| 7358 | ` r"\d+(?:\.\d{1,2})?", ` | Aporta un valor o parte de la instrucción iniciada en la línea 7355. |
| 7361 | ` precio_texto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7355. |
| 7364 | ` ): ` | Delimita la estructura de la instrucción de la línea 7355. |
| 7367 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7370 | ` "El precio debe tener hasta " ` | Aporta un valor o parte de la instrucción iniciada en la línea 7367. |
| 7373 | ` "dos decimales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7367. |
| 7376 | ` ) ` | Delimita la estructura de la instrucción de la línea 7367. |
| 7382 | ` cantidad = DecimalIngreso( ` | Asigna el resultado de ` DecimalIngreso ` a ` cantidad `. |
| 7385 | ` cantidad_texto ` | Aporta un valor o parte de la instrucción iniciada en la línea 7382. |
| 7388 | ` ) ` | Delimita la estructura de la instrucción de la línea 7382. |
| 7394 | ` precio = DecimalIngreso( ` | Asigna el resultado de ` DecimalIngreso ` a ` precio `. |
| 7397 | ` precio_texto ` | Aporta un valor o parte de la instrucción iniciada en la línea 7394. |
| 7400 | ` ) ` | Delimita la estructura de la instrucción de la línea 7394. |
| 7406 | ` if cantidad <= 0 or precio <= 0: ` | Ejecuta esta rama si se cumple ` cantidad <= 0 or precio <= 0 `. |
| 7409 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7412 | ` "Cantidad y precio deben ser positivos." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7409. |
| 7415 | ` ) ` | Delimita la estructura de la instrucción de la línea 7409. |
| 7421 | ` if datos.fecha > zonaIngreso.localdate(): ` | Ejecuta esta rama si se cumple ` datos.fecha > zonaIngreso.localdate() `. |
| 7424 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 7427 | ` "La fecha del ingreso no puede ser futura." ` | Aporta un valor o parte de la instrucción iniciada en la línea 7424. |
| 7430 | ` ) ` | Delimita la estructura de la instrucción de la línea 7424. |
| 7436 | ` observacion = datos.observacion.strip() ` | Asigna ` datos.observacion.strip() ` a ` observacion `. |
| 7442 | ` ingreso = ModeloIngresoAdicional( ` | Asigna el resultado de ` ModeloIngresoAdicional ` a ` ingreso `. |
| 7445 | ` lote=lote, ` | Asigna o pasa ` lote ` al nombre ` lote `. |
| 7448 | ` categoria=categoria, ` | Asigna o pasa ` categoria ` al nombre ` categoria `. |
| 7451 | ` concepto=concepto, ` | Asigna o pasa ` concepto ` al nombre ` concepto `. |
| 7454 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 7457 | ` unidad=unidad, ` | Asigna o pasa ` unidad ` al nombre ` unidad `. |
| 7460 | ` precio_unitario=precio, ` | Asigna o pasa ` precio ` al nombre ` precio_unitario `. |
| 7463 | ` fecha=datos.fecha, ` | Asigna o pasa ` datos.fecha ` al nombre ` fecha `. |
| 7466 | ` observacion=observacion, ` | Asigna o pasa ` observacion ` al nombre ` observacion `. |
| 7469 | ` ) ` | Delimita la estructura de la instrucción de la línea 7442. |
| 7475 | ` ingreso.full_clean() ` | Ejecuta la validación del modelo. |
| 7478 | ` ingreso.save() ` | Guarda los cambios de la instancia. |
| 7484 | ` return ResultadoIngresoAdicionalLoteV2( ` | Devuelve el resultado de ` ResultadoIngresoAdicionalLoteV2 ` al llamador. |
| 7487 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 7490 | ` mensaje="Ingreso registrado correctamente.", ` | Asigna o pasa ` "Ingreso registrado correctamente." ` al nombre ` mensaje `. |
| 7493 | ` ingreso_id=str(ingreso.pk), ` | Asigna o pasa ` str(ingreso.pk) ` al nombre ` ingreso_id `. |
| 7496 | ` ) ` | Delimita la estructura de la instrucción de la línea 7484. |
| 7502 | ` except ( ` | Atiende ` (ModeloLoteIngreso.DoesNotExist, ErrorIngreso, ValueError) ` y la guarda como ` error `. |
| 7505 | ` ModeloLoteIngreso.DoesNotExist, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7502. |
| 7508 | ` ErrorIngreso, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7502. |
| 7511 | ` ValueError, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7502. |
| 7514 | ` ) as error: ` | Aporta un valor o parte de la instrucción iniciada en la línea 7502. |
| 7517 | ` return ResultadoIngresoAdicionalLoteV2( ` | Devuelve el resultado de ` ResultadoIngresoAdicionalLoteV2 ` al llamador. |
| 7520 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 7523 | ` mensaje=str(error), ` | Asigna o pasa ` str(error) ` al nombre ` mensaje `. |
| 7526 | ` ) ` | Delimita la estructura de la instrucción de la línea 7517. |
| 7532 | ` # Aquí continúa el código que ya tenías. ` | Comentario que describe ` Aquí continúa el código que ya tenías. `. |
| 7535 | ` # ========================================== ` | Comentario o separador visual del código. |
| 7538 | ` # CAMBIAR ESTADO DE TRANSPORTE ` | Comentario que describe ` CAMBIAR ESTADO DE TRANSPORTE `. |
| 7544 | ` # ========================================== ` | Comentario o separador visual del código. |
| 7550 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` cambiar_estado_transporte `. |
| 7553 | ` def cambiar_estado_transporte( ` | Define la función ` cambiar_estado_transporte ` con los parámetros ` self, info, transporte_id, nuevo_estado `. |
| 7556 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7553. |
| 7559 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 7562 | ` transporte_id: strawberry.ID, ` | Especifica el valor o tipo de ` transporte_id ` mediante ` strawberry.ID `. |
| 7565 | ` nuevo_estado: str, ` | Especifica el valor o tipo de ` nuevo_estado ` mediante ` str `. |
| 7568 | ` ) -> CambioEstadoTransporteResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 7553. |
| 7574 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 7580 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 7583 | ` transporte = servicio_cambiar_estado_transporte( ` | Asigna el resultado de ` servicio_cambiar_estado_transporte ` a ` transporte `. |
| 7586 | ` transporte_id=transporte_id, ` | Asigna o pasa ` transporte_id ` al nombre ` transporte_id `. |
| 7589 | ` nuevo_estado=nuevo_estado, ` | Asigna o pasa ` nuevo_estado ` al nombre ` nuevo_estado `. |
| 7592 | ` ) ` | Delimita la estructura de la instrucción de la línea 7583. |
| 7598 | ` except DjangoValidationError as error: ` | Atiende ` DjangoValidationError ` y la guarda como ` error `. |
| 7601 | ` return CambioEstadoTransporteResultado( ` | Devuelve el resultado de ` CambioEstadoTransporteResultado ` al llamador. |
| 7604 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 7607 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 7610 | ` transporte_id=None, ` | Asigna o pasa ` None ` al nombre ` transporte_id `. |
| 7613 | ` estado=None, ` | Asigna o pasa ` None ` al nombre ` estado `. |
| 7616 | ` ) ` | Delimita la estructura de la instrucción de la línea 7601. |
| 7622 | ` return CambioEstadoTransporteResultado( ` | Devuelve el resultado de ` CambioEstadoTransporteResultado ` al llamador. |
| 7625 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 7628 | ` mensaje="Estado del transporte actualizado correctamente.", ` | Asigna o pasa ` "Estado del transporte actualizado correctamente." ` al nombre ` mensaje `. |
| 7631 | ` transporte_id=strawberry.ID(str(transporte.pk)), ` | Asigna o pasa ` strawberry.ID(str(transporte.pk)) ` al nombre ` transporte_id `. |
| 7634 | ` estado=transporte.estado, ` | Asigna o pasa ` transporte.estado ` al nombre ` estado `. |
| 7637 | ` ) ` | Delimita la estructura de la instrucción de la línea 7622. |
| 7640 | ` # ELIMINAR UN GASTO REGISTRADO ` | Comentario que describe ` ELIMINAR UN GASTO REGISTRADO `. |
| 7643 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` eliminar_costo_transporte `. |
| 7646 | ` def eliminar_costo_transporte( ` | Define la función ` eliminar_costo_transporte ` con los parámetros ` self, info, costo_id `. |
| 7649 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7646. |
| 7652 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 7655 | ` costo_id: strawberry.ID, ` | Especifica el valor o tipo de ` costo_id ` mediante ` strawberry.ID `. |
| 7658 | ` ) -> CostoTransporteResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 7646. |
| 7661 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 7664 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 7667 | ` servicio_eliminar_costo_transporte(costo_id=costo_id) ` | Invoca ` servicio_eliminar_costo_transporte ` con los argumentos indicados. |
| 7670 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 7673 | ` return CostoTransporteResultado( ` | Devuelve el resultado de ` CostoTransporteResultado ` al llamador. |
| 7676 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 7679 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 7682 | ` costo=None, ` | Asigna o pasa ` None ` al nombre ` costo `. |
| 7685 | ` ) ` | Delimita la estructura de la instrucción de la línea 7673. |
| 7688 | ` return CostoTransporteResultado( ` | Devuelve el resultado de ` CostoTransporteResultado ` al llamador. |
| 7691 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 7694 | ` mensaje="Costo eliminado correctamente.", ` | Asigna o pasa ` "Costo eliminado correctamente." ` al nombre ` mensaje `. |
| 7697 | ` costo=None, ` | Asigna o pasa ` None ` al nombre ` costo `. |
| 7700 | ` ) ` | Delimita la estructura de la instrucción de la línea 7688. |
| 7709 | ` # EDITAR UN GASTO REGISTRADO ` | Comentario que describe ` EDITAR UN GASTO REGISTRADO `. |
| 7712 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` editar_costo_transporte `. |
| 7715 | ` def editar_costo_transporte( ` | Define la función ` editar_costo_transporte ` con los parámetros ` self, info, costo_id, tipo_costo, monto, descripcion `. |
| 7718 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7715. |
| 7721 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 7724 | ` costo_id: strawberry.ID, ` | Especifica el valor o tipo de ` costo_id ` mediante ` strawberry.ID `. |
| 7727 | ` tipo_costo: str, ` | Especifica el valor o tipo de ` tipo_costo ` mediante ` str `. |
| 7730 | ` monto: str, ` | Especifica el valor o tipo de ` monto ` mediante ` str `. |
| 7733 | ` descripcion: str = "", ` | Especifica el valor o tipo de ` descripcion ` mediante ` str = "" `. |
| 7736 | ` ) -> CostoTransporteResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 7715. |
| 7739 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 7742 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 7745 | ` costo = servicio_editar_costo_transporte( ` | Asigna el resultado de ` servicio_editar_costo_transporte ` a ` costo `. |
| 7748 | ` costo_id=costo_id, ` | Asigna o pasa ` costo_id ` al nombre ` costo_id `. |
| 7751 | ` tipo_costo=tipo_costo, ` | Asigna o pasa ` tipo_costo ` al nombre ` tipo_costo `. |
| 7754 | ` monto=monto, ` | Asigna o pasa ` monto ` al nombre ` monto `. |
| 7757 | ` descripcion=descripcion, ` | Asigna o pasa ` descripcion ` al nombre ` descripcion `. |
| 7760 | ` ) ` | Delimita la estructura de la instrucción de la línea 7745. |
| 7763 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 7766 | ` return CostoTransporteResultado( ` | Devuelve el resultado de ` CostoTransporteResultado ` al llamador. |
| 7769 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 7772 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 7775 | ` costo=None, ` | Asigna o pasa ` None ` al nombre ` costo `. |
| 7778 | ` ) ` | Delimita la estructura de la instrucción de la línea 7766. |
| 7781 | ` return CostoTransporteResultado( ` | Devuelve el resultado de ` CostoTransporteResultado ` al llamador. |
| 7784 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 7787 | ` mensaje="Costo actualizado correctamente.", ` | Asigna o pasa ` "Costo actualizado correctamente." ` al nombre ` mensaje `. |
| 7790 | ` costo=convertir_costo_transporte(costo), ` | Asigna o pasa ` convertir_costo_transporte(costo) ` al nombre ` costo `. |
| 7793 | ` ) ` | Delimita la estructura de la instrucción de la línea 7781. |
| 7802 | ` # REGISTRAR COSTO DE UN TRANSPORTE ` | Comentario que describe ` REGISTRAR COSTO DE UN TRANSPORTE `. |
| 7805 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_costo_transporte `. |
| 7808 | ` def registrar_costo_transporte( ` | Define la función ` registrar_costo_transporte ` con los parámetros ` self, info, transporte_id, tipo_costo, monto, descripcion `. |
| 7811 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7808. |
| 7814 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 7817 | ` transporte_id: strawberry.ID, ` | Especifica el valor o tipo de ` transporte_id ` mediante ` strawberry.ID `. |
| 7820 | ` tipo_costo: str, ` | Especifica el valor o tipo de ` tipo_costo ` mediante ` str `. |
| 7823 | ` monto: str, ` | Especifica el valor o tipo de ` monto ` mediante ` str `. |
| 7826 | ` descripcion: str = "", ` | Especifica el valor o tipo de ` descripcion ` mediante ` str = "" `. |
| 7829 | ` ) -> CostoTransporteResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 7808. |
| 7832 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 7835 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 7838 | ` costo = servicio_registrar_costo_transporte( ` | Asigna el resultado de ` servicio_registrar_costo_transporte ` a ` costo `. |
| 7841 | ` transporte_id=transporte_id, ` | Asigna o pasa ` transporte_id ` al nombre ` transporte_id `. |
| 7844 | ` tipo_costo=tipo_costo, ` | Asigna o pasa ` tipo_costo ` al nombre ` tipo_costo `. |
| 7847 | ` monto=monto, ` | Asigna o pasa ` monto ` al nombre ` monto `. |
| 7850 | ` descripcion=descripcion, ` | Asigna o pasa ` descripcion ` al nombre ` descripcion `. |
| 7853 | ` ) ` | Delimita la estructura de la instrucción de la línea 7838. |
| 7856 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 7859 | ` return CostoTransporteResultado( ` | Devuelve el resultado de ` CostoTransporteResultado ` al llamador. |
| 7862 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 7865 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 7868 | ` costo=None, ` | Asigna o pasa ` None ` al nombre ` costo `. |
| 7871 | ` ) ` | Delimita la estructura de la instrucción de la línea 7859. |
| 7874 | ` return CostoTransporteResultado( ` | Devuelve el resultado de ` CostoTransporteResultado ` al llamador. |
| 7877 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 7880 | ` mensaje="Costo registrado correctamente.", ` | Asigna o pasa ` "Costo registrado correctamente." ` al nombre ` mensaje `. |
| 7883 | ` costo=convertir_costo_transporte(costo), ` | Asigna o pasa ` convertir_costo_transporte(costo) ` al nombre ` costo `. |
| 7886 | ` ) ` | Delimita la estructura de la instrucción de la línea 7874. |
| 7892 | ` # ASIGNAR GANADO A UN TRANSPORTE ` | Comentario que describe ` ASIGNAR GANADO A UN TRANSPORTE `. |
| 7898 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` asignar_ganado_transporte `. |
| 7901 | ` def asignar_ganado_transporte( ` | Define la función ` asignar_ganado_transporte ` con los parámetros ` self, info, transporte_id, ganado_id `. |
| 7904 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 7901. |
| 7907 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 7910 | ` transporte_id: strawberry.ID, ` | Especifica el valor o tipo de ` transporte_id ` mediante ` strawberry.ID `. |
| 7913 | ` ganado_id: strawberry.ID, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` strawberry.ID `. |
| 7916 | ` ) -> AsignacionGanadoResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 7901. |
| 7922 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 7928 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 7931 | ` asignacion = servicio_asignar_ganado_transporte( ` | Asigna el resultado de ` servicio_asignar_ganado_transporte ` a ` asignacion `. |
| 7934 | ` transporte_id=transporte_id, ` | Asigna o pasa ` transporte_id ` al nombre ` transporte_id `. |
| 7937 | ` ganado_id=ganado_id, ` | Asigna o pasa ` ganado_id ` al nombre ` ganado_id `. |
| 7940 | ` ) ` | Delimita la estructura de la instrucción de la línea 7931. |
| 7946 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 7949 | ` return AsignacionGanadoResultado( ` | Devuelve el resultado de ` AsignacionGanadoResultado ` al llamador. |
| 7952 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 7955 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 7958 | ` asignacion=None, ` | Asigna o pasa ` None ` al nombre ` asignacion `. |
| 7961 | ` ) ` | Delimita la estructura de la instrucción de la línea 7949. |
| 7967 | ` return AsignacionGanadoResultado( ` | Devuelve el resultado de ` AsignacionGanadoResultado ` al llamador. |
| 7970 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 7973 | ` mensaje="Ganado asignado correctamente.", ` | Asigna o pasa ` "Ganado asignado correctamente." ` al nombre ` mensaje `. |
| 7976 | ` asignacion=convertir_asignacion_ganado( ` | Asigna o pasa ` convertir_asignacion_ganado( ` al nombre ` asignacion `. |
| 7979 | ` asignacion ` | Aporta un valor o parte de la instrucción iniciada en la línea 7967. |
| 7982 | ` ), ` | Delimita la estructura de la instrucción de la línea 7967. |
| 7985 | ` ) ` | Delimita la estructura de la instrucción de la línea 7967. |
| 7988 | ` # ====================================== ` | Comentario o separador visual del código. |
| 7991 | ` # LOGISTICA - REGISTRAR TRANSPORTE ` | Comentario que describe ` LOGISTICA - REGISTRAR TRANSPORTE `. |
| 7994 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8000 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_transporte `. |
| 8003 | ` def registrar_transporte( ` | Define la función ` registrar_transporte ` con los parámetros ` self, info, ruta_id, fecha, conductor, transportista `. |
| 8006 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8003. |
| 8009 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 8012 | ` ruta_id: strawberry.ID, ` | Especifica el valor o tipo de ` ruta_id ` mediante ` strawberry.ID `. |
| 8015 | ` fecha: datetime, ` | Especifica el valor o tipo de ` fecha ` mediante ` datetime `. |
| 8018 | ` conductor: str, ` | Especifica el valor o tipo de ` conductor ` mediante ` str `. |
| 8021 | ` transportista: str, ` | Especifica el valor o tipo de ` transportista ` mediante ` str `. |
| 8024 | ` ) -> TransporteLogisticaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 8003. |
| 8030 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 8036 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 8039 | ` transporte = servicio_registrar_transporte( ` | Asigna el resultado de ` servicio_registrar_transporte ` a ` transporte `. |
| 8042 | ` ruta_id=ruta_id, ` | Asigna o pasa ` ruta_id ` al nombre ` ruta_id `. |
| 8045 | ` fecha=fecha, ` | Asigna o pasa ` fecha ` al nombre ` fecha `. |
| 8048 | ` conductor=conductor, ` | Asigna o pasa ` conductor ` al nombre ` conductor `. |
| 8051 | ` transportista=transportista, ` | Asigna o pasa ` transportista ` al nombre ` transportista `. |
| 8054 | ` ) ` | Delimita la estructura de la instrucción de la línea 8039. |
| 8060 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 8063 | ` return TransporteLogisticaResultado( ` | Devuelve el resultado de ` TransporteLogisticaResultado ` al llamador. |
| 8066 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 8069 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 8072 | ` transporte=None, ` | Asigna o pasa ` None ` al nombre ` transporte `. |
| 8075 | ` ) ` | Delimita la estructura de la instrucción de la línea 8063. |
| 8081 | ` return TransporteLogisticaResultado( ` | Devuelve el resultado de ` TransporteLogisticaResultado ` al llamador. |
| 8084 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 8087 | ` mensaje="Transporte registrado correctamente.", ` | Asigna o pasa ` "Transporte registrado correctamente." ` al nombre ` mensaje `. |
| 8090 | ` transporte=convertir_transporte_logistica( ` | Asigna o pasa ` convertir_transporte_logistica( ` al nombre ` transporte `. |
| 8093 | ` transporte ` | Aporta un valor o parte de la instrucción iniciada en la línea 8081. |
| 8096 | ` ), ` | Delimita la estructura de la instrucción de la línea 8081. |
| 8099 | ` ) ` | Delimita la estructura de la instrucción de la línea 8081. |
| 8102 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8105 | ` # CREAR LOTE ` | Comentario que describe ` CREAR LOTE `. |
| 8108 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8111 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8114 | ` # LOGISTICA - REGISTRAR RUTA ` | Comentario que describe ` LOGISTICA - REGISTRAR RUTA `. |
| 8117 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8123 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_ruta `. |
| 8126 | ` def registrar_ruta( ` | Define la función ` registrar_ruta ` con los parámetros ` self, info, origen, destino, distancia_km `. |
| 8129 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8126. |
| 8132 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 8135 | ` origen: str, ` | Especifica el valor o tipo de ` origen ` mediante ` str `. |
| 8138 | ` destino: str, ` | Especifica el valor o tipo de ` destino ` mediante ` str `. |
| 8141 | ` distancia_km: str, ` | Especifica el valor o tipo de ` distancia_km ` mediante ` str `. |
| 8144 | ` ) -> RutaLogisticaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 8126. |
| 8150 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 8156 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 8159 | ` ruta = servicio_registrar_ruta( ` | Asigna el resultado de ` servicio_registrar_ruta ` a ` ruta `. |
| 8162 | ` origen=origen, ` | Asigna o pasa ` origen ` al nombre ` origen `. |
| 8165 | ` destino=destino, ` | Asigna o pasa ` destino ` al nombre ` destino `. |
| 8168 | ` distancia_km=distancia_km, ` | Asigna o pasa ` distancia_km ` al nombre ` distancia_km `. |
| 8171 | ` ) ` | Delimita la estructura de la instrucción de la línea 8159. |
| 8177 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 8180 | ` return RutaLogisticaResultado( ` | Devuelve el resultado de ` RutaLogisticaResultado ` al llamador. |
| 8183 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 8186 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 8189 | ` ruta=None, ` | Asigna o pasa ` None ` al nombre ` ruta `. |
| 8192 | ` ) ` | Delimita la estructura de la instrucción de la línea 8180. |
| 8198 | ` return RutaLogisticaResultado( ` | Devuelve el resultado de ` RutaLogisticaResultado ` al llamador. |
| 8201 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 8204 | ` mensaje="Ruta registrada correctamente.", ` | Asigna o pasa ` "Ruta registrada correctamente." ` al nombre ` mensaje `. |
| 8207 | ` ruta=convertir_ruta_logistica(ruta), ` | Asigna o pasa ` convertir_ruta_logistica(ruta) ` al nombre ` ruta `. |
| 8210 | ` ) ` | Delimita la estructura de la instrucción de la línea 8198. |
| 8216 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8219 | ` # LOGISTICA - ACTUALIZAR RUTA ` | Comentario que describe ` LOGISTICA - ACTUALIZAR RUTA `. |
| 8222 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8228 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` actualizar_ruta `. |
| 8231 | ` def actualizar_ruta( ` | Define la función ` actualizar_ruta ` con los parámetros ` self, info, ruta_id, origen, destino, distancia_km, estado `. |
| 8234 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8231. |
| 8237 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 8240 | ` ruta_id: strawberry.ID, ` | Especifica el valor o tipo de ` ruta_id ` mediante ` strawberry.ID `. |
| 8243 | ` origen: str, ` | Especifica el valor o tipo de ` origen ` mediante ` str `. |
| 8246 | ` destino: str, ` | Especifica el valor o tipo de ` destino ` mediante ` str `. |
| 8249 | ` distancia_km: str, ` | Especifica el valor o tipo de ` distancia_km ` mediante ` str `. |
| 8252 | ` estado: str, ` | Especifica el valor o tipo de ` estado ` mediante ` str `. |
| 8255 | ` ) -> RutaLogisticaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 8231. |
| 8261 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 8267 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 8270 | ` ruta = servicio_actualizar_ruta( ` | Asigna el resultado de ` servicio_actualizar_ruta ` a ` ruta `. |
| 8273 | ` ruta_id=ruta_id, ` | Asigna o pasa ` ruta_id ` al nombre ` ruta_id `. |
| 8276 | ` origen=origen, ` | Asigna o pasa ` origen ` al nombre ` origen `. |
| 8279 | ` destino=destino, ` | Asigna o pasa ` destino ` al nombre ` destino `. |
| 8282 | ` distancia_km=distancia_km, ` | Asigna o pasa ` distancia_km ` al nombre ` distancia_km `. |
| 8285 | ` estado=estado, ` | Asigna o pasa ` estado ` al nombre ` estado `. |
| 8288 | ` ) ` | Delimita la estructura de la instrucción de la línea 8270. |
| 8294 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 8297 | ` return RutaLogisticaResultado( ` | Devuelve el resultado de ` RutaLogisticaResultado ` al llamador. |
| 8300 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 8303 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 8306 | ` ruta=None, ` | Asigna o pasa ` None ` al nombre ` ruta `. |
| 8309 | ` ) ` | Delimita la estructura de la instrucción de la línea 8297. |
| 8315 | ` return RutaLogisticaResultado( ` | Devuelve el resultado de ` RutaLogisticaResultado ` al llamador. |
| 8318 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 8321 | ` mensaje="Ruta actualizada correctamente.", ` | Asigna o pasa ` "Ruta actualizada correctamente." ` al nombre ` mensaje `. |
| 8324 | ` ruta=convertir_ruta_logistica(ruta), ` | Asigna o pasa ` convertir_ruta_logistica(ruta) ` al nombre ` ruta `. |
| 8327 | ` ) ` | Delimita la estructura de la instrucción de la línea 8315. |
| 8330 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8333 | ` # CREAR COMPRADOR ` | Comentario que describe ` CREAR COMPRADOR `. |
| 8336 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8342 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8345 | ` # REGISTRAR SOLICITUD ADMINISTRATIVA ` | Comentario que describe ` REGISTRAR SOLICITUD ADMINISTRATIVA `. |
| 8348 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8354 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` crear_solicitud_administrativa `. |
| 8357 | ` def crear_solicitud_administrativa( ` | Define la función ` crear_solicitud_administrativa ` con los parámetros ` self, info, datos `. |
| 8360 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8357. |
| 8363 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 8366 | ` datos: RegistroSolicitudAdministrativaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroSolicitudAdministrativaInput `. |
| 8369 | ` ) -> GestionSolicitudResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 8357. |
| 8375 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 8381 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 8384 | ` solicitud = registrar_solicitud_administrativa( ` | Asigna el resultado de ` registrar_solicitud_administrativa ` a ` solicitud `. |
| 8387 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 8390 | ` ganado_ids=datos.ganado_ids, ` | Asigna o pasa ` datos.ganado_ids ` al nombre ` ganado_ids `. |
| 8393 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 8396 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 8399 | ` ) ` | Delimita la estructura de la instrucción de la línea 8384. |
| 8405 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 8408 | ` return GestionSolicitudResultado( ` | Devuelve el resultado de ` GestionSolicitudResultado ` al llamador. |
| 8411 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 8414 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 8417 | ` solicitud_id=None, ` | Asigna o pasa ` None ` al nombre ` solicitud_id `. |
| 8420 | ` ) ` | Delimita la estructura de la instrucción de la línea 8408. |
| 8426 | ` return GestionSolicitudResultado( ` | Devuelve el resultado de ` GestionSolicitudResultado ` al llamador. |
| 8429 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 8432 | ` mensaje="Solicitud registrada correctamente.", ` | Asigna o pasa ` "Solicitud registrada correctamente." ` al nombre ` mensaje `. |
| 8435 | ` solicitud_id=solicitud.pk, ` | Asigna o pasa ` solicitud.pk ` al nombre ` solicitud_id `. |
| 8438 | ` ) ` | Delimita la estructura de la instrucción de la línea 8426. |
| 8444 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8447 | ` # ACTUALIZAR ESTADO DE SOLICITUD ` | Comentario que describe ` ACTUALIZAR ESTADO DE SOLICITUD `. |
| 8450 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8456 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` actualizar_estado_solicitud `. |
| 8459 | ` def actualizar_estado_solicitud( ` | Define la función ` actualizar_estado_solicitud ` con los parámetros ` self, info, datos `. |
| 8462 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8459. |
| 8465 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 8468 | ` datos: ActualizarEstadoSolicitudInput, ` | Especifica el valor o tipo de ` datos ` mediante ` ActualizarEstadoSolicitudInput `. |
| 8471 | ` ) -> GestionSolicitudResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 8459. |
| 8477 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 8483 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 8486 | ` solicitud = actualizar_estado_solicitud( ` | Asigna el resultado de ` actualizar_estado_solicitud ` a ` solicitud `. |
| 8489 | ` solicitud_id=datos.solicitud_id, ` | Asigna o pasa ` datos.solicitud_id ` al nombre ` solicitud_id `. |
| 8492 | ` estado=datos.estado, ` | Asigna o pasa ` datos.estado ` al nombre ` estado `. |
| 8495 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 8498 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 8501 | ` ) ` | Delimita la estructura de la instrucción de la línea 8486. |
| 8507 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 8510 | ` return GestionSolicitudResultado( ` | Devuelve el resultado de ` GestionSolicitudResultado ` al llamador. |
| 8513 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 8516 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 8519 | ` solicitud_id=None, ` | Asigna o pasa ` None ` al nombre ` solicitud_id `. |
| 8522 | ` ) ` | Delimita la estructura de la instrucción de la línea 8510. |
| 8528 | ` return GestionSolicitudResultado( ` | Devuelve el resultado de ` GestionSolicitudResultado ` al llamador. |
| 8531 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 8534 | ` mensaje="Solicitud actualizada correctamente.", ` | Asigna o pasa ` "Solicitud actualizada correctamente." ` al nombre ` mensaje `. |
| 8537 | ` solicitud_id=solicitud.pk, ` | Asigna o pasa ` solicitud.pk ` al nombre ` solicitud_id `. |
| 8540 | ` ) ` | Delimita la estructura de la instrucción de la línea 8528. |
| 8546 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8549 | ` # CREAR RESERVA ADMINISTRATIVA ` | Comentario que describe ` CREAR RESERVA ADMINISTRATIVA `. |
| 8552 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8558 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` crear_reserva_administrativa `. |
| 8561 | ` def crear_reserva_administrativa( ` | Define la función ` crear_reserva_administrativa ` con los parámetros ` self, info, datos `. |
| 8564 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8561. |
| 8567 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 8570 | ` datos: RegistroReservaAdministrativaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroReservaAdministrativaInput `. |
| 8573 | ` ) -> GestionReservaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 8561. |
| 8579 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 8585 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 8588 | ` reserva = registrar_reserva( ` | Asigna el resultado de ` registrar_reserva ` a ` reserva `. |
| 8591 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 8594 | ` ganado_ids=datos.ganado_ids, ` | Asigna o pasa ` datos.ganado_ids ` al nombre ` ganado_ids `. |
| 8597 | ` fecha_vencimiento=datos.fecha_vencimiento, ` | Asigna o pasa ` datos.fecha_vencimiento ` al nombre ` fecha_vencimiento `. |
| 8600 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 8603 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 8606 | ` ) ` | Delimita la estructura de la instrucción de la línea 8588. |
| 8612 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 8615 | ` return GestionReservaResultado( ` | Devuelve el resultado de ` GestionReservaResultado ` al llamador. |
| 8618 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 8621 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 8624 | ` reserva_id=None, ` | Asigna o pasa ` None ` al nombre ` reserva_id `. |
| 8627 | ` ) ` | Delimita la estructura de la instrucción de la línea 8615. |
| 8633 | ` return GestionReservaResultado( ` | Devuelve el resultado de ` GestionReservaResultado ` al llamador. |
| 8636 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 8639 | ` mensaje="Reserva registrada correctamente.", ` | Asigna o pasa ` "Reserva registrada correctamente." ` al nombre ` mensaje `. |
| 8642 | ` reserva_id=reserva.pk, ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 8645 | ` ) ` | Delimita la estructura de la instrucción de la línea 8633. |
| 8651 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8654 | ` # CANCELAR RESERVA ADMINISTRATIVA ` | Comentario que describe ` CANCELAR RESERVA ADMINISTRATIVA `. |
| 8657 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8663 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` cancelar_reserva_administrativa `. |
| 8666 | ` def cancelar_reserva_administrativa( ` | Define la función ` cancelar_reserva_administrativa ` con los parámetros ` self, info, datos `. |
| 8669 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8666. |
| 8672 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 8675 | ` datos: CancelarReservaAdministrativaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` CancelarReservaAdministrativaInput `. |
| 8678 | ` ) -> GestionReservaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 8666. |
| 8684 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 8690 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 8693 | ` reserva = cancelar_reserva( ` | Asigna el resultado de ` cancelar_reserva ` a ` reserva `. |
| 8696 | ` reserva_id=datos.reserva_id, ` | Asigna o pasa ` datos.reserva_id ` al nombre ` reserva_id `. |
| 8699 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 8702 | ` motivo=datos.motivo, ` | Asigna o pasa ` datos.motivo ` al nombre ` motivo `. |
| 8705 | ` ) ` | Delimita la estructura de la instrucción de la línea 8693. |
| 8711 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 8714 | ` return GestionReservaResultado( ` | Devuelve el resultado de ` GestionReservaResultado ` al llamador. |
| 8717 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 8720 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 8723 | ` reserva_id=None, ` | Asigna o pasa ` None ` al nombre ` reserva_id `. |
| 8726 | ` ) ` | Delimita la estructura de la instrucción de la línea 8714. |
| 8732 | ` return GestionReservaResultado( ` | Devuelve el resultado de ` GestionReservaResultado ` al llamador. |
| 8735 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 8738 | ` mensaje="Reserva cancelada correctamente.", ` | Asigna o pasa ` "Reserva cancelada correctamente." ` al nombre ` mensaje `. |
| 8741 | ` reserva_id=reserva.pk, ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 8744 | ` ) ` | Delimita la estructura de la instrucción de la línea 8732. |
| 8750 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8753 | ` # APROBAR SOLICITUD Y GENERAR RESERVA ` | Comentario que describe ` APROBAR SOLICITUD Y GENERAR RESERVA `. |
| 8756 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8762 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` aprobar_solicitud_compra `. |
| 8765 | ` def aprobar_solicitud_compra( ` | Define la función ` aprobar_solicitud_compra ` con los parámetros ` self, info, datos `. |
| 8768 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8765. |
| 8771 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 8774 | ` datos: AprobarSolicitudCompraInput, ` | Especifica el valor o tipo de ` datos ` mediante ` AprobarSolicitudCompraInput `. |
| 8777 | ` ) -> GestionReservaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 8765. |
| 8783 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 8789 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 8792 | ` reserva = servicio_aprobar_solicitud( ` | Asigna el resultado de ` servicio_aprobar_solicitud ` a ` reserva `. |
| 8795 | ` solicitud_id=datos.solicitud_id, ` | Asigna o pasa ` datos.solicitud_id ` al nombre ` solicitud_id `. |
| 8798 | ` fecha_vencimiento=datos.fecha_vencimiento, ` | Asigna o pasa ` datos.fecha_vencimiento ` al nombre ` fecha_vencimiento `. |
| 8801 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 8804 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 8807 | ` ) ` | Delimita la estructura de la instrucción de la línea 8792. |
| 8813 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 8816 | ` return GestionReservaResultado( ` | Devuelve el resultado de ` GestionReservaResultado ` al llamador. |
| 8819 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 8822 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 8825 | ` reserva_id=None, ` | Asigna o pasa ` None ` al nombre ` reserva_id `. |
| 8828 | ` ) ` | Delimita la estructura de la instrucción de la línea 8816. |
| 8834 | ` return GestionReservaResultado( ` | Devuelve el resultado de ` GestionReservaResultado ` al llamador. |
| 8837 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 8840 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 8843 | ` "Solicitud aprobada y reserva " ` | Aporta un valor o parte de la instrucción iniciada en la línea 8834. |
| 8846 | ` "generada correctamente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 8834. |
| 8849 | ` ), ` | Delimita la estructura de la instrucción de la línea 8834. |
| 8852 | ` reserva_id=reserva.pk, ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 8855 | ` ) ` | Delimita la estructura de la instrucción de la línea 8834. |
| 8861 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8864 | ` # REGISTRAR VENTA PENDIENTE ` | Comentario que describe ` REGISTRAR VENTA PENDIENTE `. |
| 8867 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8873 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_venta_pendiente `. |
| 8876 | ` def registrar_venta_pendiente( ` | Define la función ` registrar_venta_pendiente ` con los parámetros ` self, info, datos `. |
| 8879 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8876. |
| 8882 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 8885 | ` datos: RegistrarVentaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistrarVentaInput `. |
| 8888 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 8876. |
| 8894 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 8900 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 8903 | ` venta = servicio_registrar_venta( ` | Asigna el resultado de ` servicio_registrar_venta ` a ` venta `. |
| 8906 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 8909 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 8912 | ` { ` | Delimita la estructura de la instrucción de la línea 8903. |
| 8915 | ` "ganado_id": detalle.ganado_id, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` detalle.ganado_id `. |
| 8918 | ` "precio_venta": detalle.precio_venta, ` | Especifica el valor o tipo de ` precio_venta ` mediante ` detalle.precio_venta `. |
| 8921 | ` } ` | Delimita la estructura de la instrucción de la línea 8903. |
| 8924 | ` for detalle in datos.detalles ` | Recorre los elementos según ` detalle in datos.detalles `. |
| 8927 | ` ], ` | Delimita la estructura de la instrucción de la línea 8903. |
| 8930 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 8933 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 8936 | ` ) ` | Delimita la estructura de la instrucción de la línea 8903. |
| 8942 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 8945 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 8948 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 8951 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 8954 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 8957 | ` ) ` | Delimita la estructura de la instrucción de la línea 8945. |
| 8963 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 8966 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 8969 | ` mensaje="Venta pendiente registrada correctamente.", ` | Asigna o pasa ` "Venta pendiente registrada correctamente." ` al nombre ` mensaje `. |
| 8972 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 8975 | ` ) ` | Delimita la estructura de la instrucción de la línea 8963. |
| 8981 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8984 | ` # CONFIRMAR VENTA ` | Comentario que describe ` CONFIRMAR VENTA `. |
| 8987 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8993 | ` # ====================================== ` | Comentario o separador visual del código. |
| 8996 | ` # REGISTRAR VENTA DESDE RESERVA ` | Comentario que describe ` REGISTRAR VENTA DESDE RESERVA `. |
| 8999 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9005 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_venta_reservada `. |
| 9008 | ` def registrar_venta_reservada( ` | Define la función ` registrar_venta_reservada ` con los parámetros ` self, info, datos `. |
| 9011 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9008. |
| 9014 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 9017 | ` datos: RegistrarVentaReservadaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistrarVentaReservadaInput `. |
| 9020 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 9008. |
| 9026 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 9032 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 9035 | ` venta = servicio_registrar_venta_reservada( ` | Asigna el resultado de ` servicio_registrar_venta_reservada ` a ` venta `. |
| 9038 | ` reserva_id=datos.reserva_id, ` | Asigna o pasa ` datos.reserva_id ` al nombre ` reserva_id `. |
| 9041 | ` detalles=[ ` | Asigna o pasa ` [ ` al nombre ` detalles `. |
| 9044 | ` { ` | Delimita la estructura de la instrucción de la línea 9035. |
| 9047 | ` "ganado_id": detalle.ganado_id, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` detalle.ganado_id `. |
| 9050 | ` "precio_venta": detalle.precio_venta, ` | Especifica el valor o tipo de ` precio_venta ` mediante ` detalle.precio_venta `. |
| 9053 | ` } ` | Delimita la estructura de la instrucción de la línea 9035. |
| 9056 | ` for detalle in datos.detalles ` | Recorre los elementos según ` detalle in datos.detalles `. |
| 9059 | ` ], ` | Delimita la estructura de la instrucción de la línea 9035. |
| 9062 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 9065 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 9068 | ` ) ` | Delimita la estructura de la instrucción de la línea 9035. |
| 9074 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 9077 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 9080 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 9083 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 9086 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 9089 | ` ) ` | Delimita la estructura de la instrucción de la línea 9077. |
| 9095 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 9098 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 9101 | ` mensaje="Venta reservada registrada correctamente.", ` | Asigna o pasa ` "Venta reservada registrada correctamente." ` al nombre ` mensaje `. |
| 9104 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 9107 | ` ) ` | Delimita la estructura de la instrucción de la línea 9095. |
| 9113 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9116 | ` # REGISTRAR VENTA POR LOTE ` | Comentario que describe ` REGISTRAR VENTA POR LOTE `. |
| 9119 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9125 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_venta_lote_pendiente `. |
| 9128 | ` def registrar_venta_lote_pendiente( ` | Define la función ` registrar_venta_lote_pendiente ` con los parámetros ` self, info, datos `. |
| 9131 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9128. |
| 9134 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 9137 | ` datos: RegistrarVentaLoteInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistrarVentaLoteInput `. |
| 9140 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 9128. |
| 9146 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 9152 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 9155 | ` venta = servicio_registrar_venta_lote( ` | Asigna el resultado de ` servicio_registrar_venta_lote ` a ` venta `. |
| 9158 | ` lote_id=datos.lote_id, ` | Asigna o pasa ` datos.lote_id ` al nombre ` lote_id `. |
| 9161 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 9164 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 9167 | ` ganado_ids=datos.ganado_ids, ` | Asigna o pasa ` datos.ganado_ids ` al nombre ` ganado_ids `. |
| 9170 | ` precio_total_negociado=( ` | Asigna o pasa ` ( ` al nombre ` precio_total_negociado `. |
| 9173 | ` datos.precio_total_negociado ` | Aporta un valor o parte de la instrucción iniciada en la línea 9155. |
| 9176 | ` ), ` | Delimita la estructura de la instrucción de la línea 9155. |
| 9179 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 9182 | ` ) ` | Delimita la estructura de la instrucción de la línea 9155. |
| 9188 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 9191 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 9194 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 9197 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 9200 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 9203 | ` ) ` | Delimita la estructura de la instrucción de la línea 9191. |
| 9209 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 9212 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 9215 | ` mensaje="Venta por lote registrada correctamente.", ` | Asigna o pasa ` "Venta por lote registrada correctamente." ` al nombre ` mensaje `. |
| 9218 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 9221 | ` ) ` | Delimita la estructura de la instrucción de la línea 9209. |
| 9227 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9230 | ` # CONFIRMAR VENTA ADMINISTRATIVA ` | Comentario que describe ` CONFIRMAR VENTA ADMINISTRATIVA `. |
| 9233 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9239 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` confirmar_venta_administrativa `. |
| 9242 | ` def confirmar_venta_administrativa( ` | Define la función ` confirmar_venta_administrativa ` con los parámetros ` self, info, venta_id `. |
| 9245 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9242. |
| 9248 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 9251 | ` venta_id: int, ` | Especifica el valor o tipo de ` venta_id ` mediante ` int `. |
| 9254 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 9242. |
| 9260 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 9266 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 9269 | ` es_venta_cabezas = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter(venta_id=venta_id, tipo='VENTA').exists ` a ` es_venta_cabezas `. |
| 9272 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 9269. |
| 9275 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 9278 | ` venta_id=venta_id, ` | Asigna o pasa ` venta_id ` al nombre ` venta_id `. |
| 9281 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 9284 | ` ) ` | Delimita la estructura de la instrucción de la línea 9269. |
| 9287 | ` .exists() ` | Comprueba si existe alguna coincidencia. |
| 9290 | ` ) ` | Delimita la estructura de la instrucción de la línea 9269. |
| 9296 | ` if es_venta_cabezas: ` | Ejecuta esta rama si se cumple ` es_venta_cabezas `. |
| 9299 | ` venta = confirmar_venta_cabezas( ` | Asigna el resultado de ` confirmar_venta_cabezas ` a ` venta `. |
| 9302 | ` venta_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 9299. |
| 9305 | ` ) ` | Delimita la estructura de la instrucción de la línea 9299. |
| 9308 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 9311 | ` venta = servicio_confirmar_venta( ` | Asigna el resultado de ` servicio_confirmar_venta ` a ` venta `. |
| 9314 | ` venta_id=venta_id, ` | Asigna o pasa ` venta_id ` al nombre ` venta_id `. |
| 9317 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 9320 | ` ) ` | Delimita la estructura de la instrucción de la línea 9311. |
| 9326 | ` except (ValidationError, ValueError) as error: ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 9329 | ` mensaje = ( ` | Asigna ` ' '.join(error.messages) if isinstance(error, ValidationError) else str(error) ` a ` mensaje `. |
| 9332 | ` " ".join(error.messages) ` | Invoca ` .join ` con los argumentos indicados. |
| 9335 | ` if isinstance(error, ValidationError) ` | Decide si ejecuta la rama según ` isinstance(error, ValidationError) `. |
| 9338 | ` else str(error) ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 9341 | ` ) ` | Delimita la estructura de la instrucción de la línea 9329. |
| 9347 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 9350 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 9353 | ` mensaje=mensaje, ` | Asigna o pasa ` mensaje ` al nombre ` mensaje `. |
| 9356 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 9359 | ` ) ` | Delimita la estructura de la instrucción de la línea 9347. |
| 9365 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 9368 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 9371 | ` mensaje="Venta confirmada correctamente.", ` | Asigna o pasa ` "Venta confirmada correctamente." ` al nombre ` mensaje `. |
| 9374 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 9377 | ` ) ` | Delimita la estructura de la instrucción de la línea 9365. |
| 9383 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9386 | ` # CANCELAR VENTA PENDIENTE ` | Comentario que describe ` CANCELAR VENTA PENDIENTE `. |
| 9389 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9395 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` cancelar_venta_administrativa `. |
| 9398 | ` def cancelar_venta_administrativa( ` | Define la función ` cancelar_venta_administrativa ` con los parámetros ` self, info, datos `. |
| 9401 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9398. |
| 9404 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 9407 | ` datos: CancelarVentaInput, ` | Especifica el valor o tipo de ` datos ` mediante ` CancelarVentaInput `. |
| 9410 | ` ) -> GestionVentaResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 9398. |
| 9416 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 9422 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 9425 | ` es_venta_cabezas = ( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter(venta_id=datos.venta_id, tipo='VENTA').exists ` a ` es_venta_cabezas `. |
| 9428 | ` MovimientoCabezasLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 9425. |
| 9431 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 9434 | ` venta_id=datos.venta_id, ` | Asigna o pasa ` datos.venta_id ` al nombre ` venta_id `. |
| 9437 | ` tipo="VENTA", ` | Asigna o pasa ` "VENTA" ` al nombre ` tipo `. |
| 9440 | ` ) ` | Delimita la estructura de la instrucción de la línea 9425. |
| 9443 | ` .exists() ` | Comprueba si existe alguna coincidencia. |
| 9446 | ` ) ` | Delimita la estructura de la instrucción de la línea 9425. |
| 9452 | ` if es_venta_cabezas: ` | Ejecuta esta rama si se cumple ` es_venta_cabezas `. |
| 9455 | ` venta = cancelar_venta_cabezas( ` | Asigna el resultado de ` cancelar_venta_cabezas ` a ` venta `. |
| 9458 | ` datos.venta_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9455. |
| 9461 | ` datos.motivo, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9455. |
| 9464 | ` ) ` | Delimita la estructura de la instrucción de la línea 9455. |
| 9467 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 9470 | ` venta = servicio_cancelar_venta( ` | Asigna el resultado de ` servicio_cancelar_venta ` a ` venta `. |
| 9473 | ` venta_id=datos.venta_id, ` | Asigna o pasa ` datos.venta_id ` al nombre ` venta_id `. |
| 9476 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 9479 | ` motivo=datos.motivo, ` | Asigna o pasa ` datos.motivo ` al nombre ` motivo `. |
| 9482 | ` ) ` | Delimita la estructura de la instrucción de la línea 9470. |
| 9488 | ` except (ValidationError, ValueError) as error: ` | Atiende ` (ValidationError, ValueError) ` y la guarda como ` error `. |
| 9491 | ` mensaje = ( ` | Asigna ` ' '.join(error.messages) if isinstance(error, ValidationError) else str(error) ` a ` mensaje `. |
| 9494 | ` " ".join(error.messages) ` | Invoca ` .join ` con los argumentos indicados. |
| 9497 | ` if isinstance(error, ValidationError) ` | Decide si ejecuta la rama según ` isinstance(error, ValidationError) `. |
| 9500 | ` else str(error) ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 9503 | ` ) ` | Delimita la estructura de la instrucción de la línea 9491. |
| 9509 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 9512 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 9515 | ` mensaje=mensaje, ` | Asigna o pasa ` mensaje ` al nombre ` mensaje `. |
| 9518 | ` venta_id=None, ` | Asigna o pasa ` None ` al nombre ` venta_id `. |
| 9521 | ` ) ` | Delimita la estructura de la instrucción de la línea 9509. |
| 9527 | ` return GestionVentaResultado( ` | Devuelve el resultado de ` GestionVentaResultado ` al llamador. |
| 9530 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 9533 | ` mensaje="Venta cancelada correctamente.", ` | Asigna o pasa ` "Venta cancelada correctamente." ` al nombre ` mensaje `. |
| 9536 | ` venta_id=venta.pk, ` | Asigna o pasa ` venta.pk ` al nombre ` venta_id `. |
| 9539 | ` ) ` | Delimita la estructura de la instrucción de la línea 9527. |
| 9542 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` crear_comprador `. |
| 9545 | ` def crear_comprador( ` | Define la función ` crear_comprador ` con los parámetros ` self, info, datos `. |
| 9548 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9545. |
| 9551 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 9554 | ` datos: RegistroCompradorInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroCompradorInput `. |
| 9557 | ` ) -> CompradorResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 9545. |
| 9563 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 9569 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 9572 | ` comprador = registrar_comprador_administrativo( ` | Asigna el resultado de ` registrar_comprador_administrativo ` a ` comprador `. |
| 9575 | ` nombres=datos.nombres, ` | Asigna o pasa ` datos.nombres ` al nombre ` nombres `. |
| 9578 | ` apellidos=datos.apellidos, ` | Asigna o pasa ` datos.apellidos ` al nombre ` apellidos `. |
| 9581 | ` telefono=datos.telefono, ` | Asigna o pasa ` datos.telefono ` al nombre ` telefono `. |
| 9584 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 9587 | ` ci_nit=datos.ci_nit, ` | Asigna o pasa ` datos.ci_nit ` al nombre ` ci_nit `. |
| 9590 | ` email=datos.email, ` | Asigna o pasa ` datos.email ` al nombre ` email `. |
| 9593 | ` direccion=datos.direccion, ` | Asigna o pasa ` datos.direccion ` al nombre ` direccion `. |
| 9596 | ` estado=datos.estado, ` | Asigna o pasa ` datos.estado ` al nombre ` estado `. |
| 9599 | ` ) ` | Delimita la estructura de la instrucción de la línea 9572. |
| 9605 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 9608 | ` return CompradorResultado( ` | Devuelve el resultado de ` CompradorResultado ` al llamador. |
| 9611 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 9614 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 9617 | ` comprador_id=None, ` | Asigna o pasa ` None ` al nombre ` comprador_id `. |
| 9620 | ` ) ` | Delimita la estructura de la instrucción de la línea 9608. |
| 9626 | ` return CompradorResultado( ` | Devuelve el resultado de ` CompradorResultado ` al llamador. |
| 9629 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 9632 | ` mensaje="Comprador registrado correctamente.", ` | Asigna o pasa ` "Comprador registrado correctamente." ` al nombre ` mensaje `. |
| 9635 | ` comprador_id=comprador.pk, ` | Asigna o pasa ` comprador.pk ` al nombre ` comprador_id `. |
| 9638 | ` ) ` | Delimita la estructura de la instrucción de la línea 9626. |
| 9644 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9647 | ` # ACTUALIZAR COMPRADOR ` | Comentario que describe ` ACTUALIZAR COMPRADOR `. |
| 9650 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9656 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` actualizar_comprador `. |
| 9659 | ` def actualizar_comprador( ` | Define la función ` actualizar_comprador ` con los parámetros ` self, info, datos `. |
| 9662 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9659. |
| 9665 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 9668 | ` datos: EditarCompradorInput, ` | Especifica el valor o tipo de ` datos ` mediante ` EditarCompradorInput `. |
| 9671 | ` ) -> CompradorResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 9659. |
| 9677 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 9683 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 9686 | ` comprador = editar_comprador( ` | Asigna el resultado de ` editar_comprador ` a ` comprador `. |
| 9689 | ` comprador_id=datos.comprador_id, ` | Asigna o pasa ` datos.comprador_id ` al nombre ` comprador_id `. |
| 9692 | ` nombres=datos.nombres, ` | Asigna o pasa ` datos.nombres ` al nombre ` nombres `. |
| 9695 | ` apellidos=datos.apellidos, ` | Asigna o pasa ` datos.apellidos ` al nombre ` apellidos `. |
| 9698 | ` telefono=datos.telefono, ` | Asigna o pasa ` datos.telefono ` al nombre ` telefono `. |
| 9701 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 9704 | ` ci_nit=datos.ci_nit, ` | Asigna o pasa ` datos.ci_nit ` al nombre ` ci_nit `. |
| 9707 | ` email=datos.email, ` | Asigna o pasa ` datos.email ` al nombre ` email `. |
| 9710 | ` direccion=datos.direccion, ` | Asigna o pasa ` datos.direccion ` al nombre ` direccion `. |
| 9713 | ` estado=datos.estado, ` | Asigna o pasa ` datos.estado ` al nombre ` estado `. |
| 9716 | ` ) ` | Delimita la estructura de la instrucción de la línea 9686. |
| 9722 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 9725 | ` return CompradorResultado( ` | Devuelve el resultado de ` CompradorResultado ` al llamador. |
| 9728 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 9731 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 9734 | ` comprador_id=None, ` | Asigna o pasa ` None ` al nombre ` comprador_id `. |
| 9737 | ` ) ` | Delimita la estructura de la instrucción de la línea 9725. |
| 9743 | ` return CompradorResultado( ` | Devuelve el resultado de ` CompradorResultado ` al llamador. |
| 9746 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 9749 | ` mensaje="Comprador actualizado correctamente.", ` | Asigna o pasa ` "Comprador actualizado correctamente." ` al nombre ` mensaje `. |
| 9752 | ` comprador_id=comprador.pk, ` | Asigna o pasa ` comprador.pk ` al nombre ` comprador_id `. |
| 9755 | ` ) ` | Delimita la estructura de la instrucción de la línea 9743. |
| 9761 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9764 | ` # CREAR LOTE ` | Comentario que describe ` CREAR LOTE `. |
| 9767 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9773 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` crear_lote `. |
| 9776 | ` def crear_lote( ` | Define la función ` crear_lote ` con los parámetros ` self, info, datos `. |
| 9779 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9776. |
| 9782 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 9785 | ` datos: RegistroLoteInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroLoteInput `. |
| 9788 | ` ) -> RegistroLoteResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 9776. |
| 9794 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 9800 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 9803 | ` lote = registrar_lote( ` | Asigna el resultado de ` registrar_lote ` a ` lote `. |
| 9806 | ` codigo=datos.codigo, ` | Asigna o pasa ` datos.codigo ` al nombre ` codigo `. |
| 9809 | ` nombre=datos.nombre, ` | Asigna o pasa ` datos.nombre ` al nombre ` nombre `. |
| 9812 | ` descripcion=datos.descripcion, ` | Asigna o pasa ` datos.descripcion ` al nombre ` descripcion `. |
| 9815 | ` estado=datos.estado, ` | Asigna o pasa ` datos.estado ` al nombre ` estado `. |
| 9818 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 9821 | ` cantidad_inicial=datos.cantidad_inicial, ` | Asigna o pasa ` datos.cantidad_inicial ` al nombre ` cantidad_inicial `. |
| 9822 | ` machos_iniciales=datos.machos_iniciales, ` | Asigna o pasa ` datos.machos_iniciales ` al nombre ` machos_iniciales `. |
| 9823 | ` hembras_iniciales=datos.hembras_iniciales, ` | Asigna o pasa ` datos.hembras_iniciales ` al nombre ` hembras_iniciales `. |
| 9826 | ` fecha_inicio=datos.fecha_inicio, ` | Asigna o pasa ` datos.fecha_inicio ` al nombre ` fecha_inicio `. |
| 9829 | ` ) ` | Delimita la estructura de la instrucción de la línea 9803. |
| 9835 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 9838 | ` return RegistroLoteResultado( ` | Devuelve el resultado de ` RegistroLoteResultado ` al llamador. |
| 9841 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 9844 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 9847 | ` lote_id=None, ` | Asigna o pasa ` None ` al nombre ` lote_id `. |
| 9850 | ` ) ` | Delimita la estructura de la instrucción de la línea 9838. |
| 9856 | ` return RegistroLoteResultado( ` | Devuelve el resultado de ` RegistroLoteResultado ` al llamador. |
| 9859 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 9862 | ` mensaje="Lote registrado correctamente.", ` | Asigna o pasa ` "Lote registrado correctamente." ` al nombre ` mensaje `. |
| 9865 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 9868 | ` ) ` | Delimita la estructura de la instrucción de la línea 9856. |
| 9874 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9877 | ` # ACTUALIZAR LOTE ` | Comentario que describe ` ACTUALIZAR LOTE `. |
| 9880 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9886 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` archivar_lote `. |
| 9887 | ` def archivar_lote(self, info: Info, lote_id: int) -> EditarLoteResultado: ` | Define la función ` archivar_lote ` con los parámetros ` self, info, lote_id `. |
| 9888 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 9889 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 9890 | ` lote = archivar_lote(lote_id) ` | Asigna ` archivar_lote(lote_id) ` a ` lote `. |
| 9891 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 9892 | ` return EditarLoteResultado(exito=False, mensaje=" ".join(error.messages), lote_id=None) ` | Devuelve ` EditarLoteResultado(exito=False, mensaje=' '.join(error.messages), lote_id=None) ` al llamador. |
| 9893 | ` return EditarLoteResultado( ` | Devuelve el resultado de ` EditarLoteResultado ` al llamador. |
| 9894 | ` exito=True, mensaje="Lote eliminado de la lista operativa.", lote_id=lote.pk, ` | Asigna o pasa ` True, mensaje="Lote eliminado de la lista operativa.", lote_id=lote.pk ` al nombre ` exito `. |
| 9895 | ` ) ` | Delimita la estructura de la instrucción de la línea 9893. |
| 9897 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` actualizar_lote `. |
| 9898 | ` def actualizar_lote( ` | Define la función ` actualizar_lote ` con los parámetros ` self, info, datos `. |
| 9901 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9898. |
| 9904 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 9907 | ` datos: EditarLoteInput, ` | Especifica el valor o tipo de ` datos ` mediante ` EditarLoteInput `. |
| 9910 | ` ) -> EditarLoteResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 9898. |
| 9916 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 9922 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 9925 | ` lote = editar_lote( ` | Asigna el resultado de ` editar_lote ` a ` lote `. |
| 9928 | ` lote_id=datos.lote_id, ` | Asigna o pasa ` datos.lote_id ` al nombre ` lote_id `. |
| 9931 | ` nombre=datos.nombre, ` | Asigna o pasa ` datos.nombre ` al nombre ` nombre `. |
| 9934 | ` descripcion=datos.descripcion, ` | Asigna o pasa ` datos.descripcion ` al nombre ` descripcion `. |
| 9937 | ` estado=datos.estado, ` | Asigna o pasa ` datos.estado ` al nombre ` estado `. |
| 9940 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 9941 | ` machos_iniciales=datos.machos_iniciales, ` | Asigna o pasa ` datos.machos_iniciales ` al nombre ` machos_iniciales `. |
| 9942 | ` hembras_iniciales=datos.hembras_iniciales, ` | Asigna o pasa ` datos.hembras_iniciales ` al nombre ` hembras_iniciales `. |
| 9945 | ` ) ` | Delimita la estructura de la instrucción de la línea 9925. |
| 9951 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 9954 | ` return EditarLoteResultado( ` | Devuelve el resultado de ` EditarLoteResultado ` al llamador. |
| 9957 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 9960 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 9963 | ` lote_id=None, ` | Asigna o pasa ` None ` al nombre ` lote_id `. |
| 9966 | ` ) ` | Delimita la estructura de la instrucción de la línea 9954. |
| 9972 | ` return EditarLoteResultado( ` | Devuelve el resultado de ` EditarLoteResultado ` al llamador. |
| 9975 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 9978 | ` mensaje="Lote actualizado correctamente.", ` | Asigna o pasa ` "Lote actualizado correctamente." ` al nombre ` mensaje `. |
| 9981 | ` lote_id=lote.pk, ` | Asigna o pasa ` lote.pk ` al nombre ` lote_id `. |
| 9984 | ` ) ` | Delimita la estructura de la instrucción de la línea 9972. |
| 9990 | ` # ====================================== ` | Comentario o separador visual del código. |
| 9993 | ` # SOLICITUD PUBLICA DE COMPRA ` | Comentario que describe ` SOLICITUD PUBLICA DE COMPRA `. |
| 9996 | ` # ====================================== ` | Comentario o separador visual del código. |
| 10002 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` enviar_solicitud_compra `. |
| 10005 | ` def enviar_solicitud_compra( ` | Define la función ` enviar_solicitud_compra ` con los parámetros ` self, datos `. |
| 10008 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10005. |
| 10011 | ` datos: SolicitudCompraInput, ` | Especifica el valor o tipo de ` datos ` mediante ` SolicitudCompraInput `. |
| 10014 | ` ) -> SolicitudCompraResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 10005. |
| 10020 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 10023 | ` solicitud = registrar_solicitud_publica( ` | Asigna el resultado de ` registrar_solicitud_publica ` a ` solicitud `. |
| 10026 | ` nombres=datos.nombres, ` | Asigna o pasa ` datos.nombres ` al nombre ` nombres `. |
| 10029 | ` apellidos=datos.apellidos, ` | Asigna o pasa ` datos.apellidos ` al nombre ` apellidos `. |
| 10032 | ` telefono=datos.telefono, ` | Asigna o pasa ` datos.telefono ` al nombre ` telefono `. |
| 10035 | ` ganado_ids=datos.ganado_ids, ` | Asigna o pasa ` datos.ganado_ids ` al nombre ` ganado_ids `. |
| 10038 | ` email=datos.email, ` | Asigna o pasa ` datos.email ` al nombre ` email `. |
| 10041 | ` direccion=datos.direccion, ` | Asigna o pasa ` datos.direccion ` al nombre ` direccion `. |
| 10044 | ` observacion=datos.observacion, ` | Asigna o pasa ` datos.observacion ` al nombre ` observacion `. |
| 10047 | ` ) ` | Delimita la estructura de la instrucción de la línea 10023. |
| 10053 | ` except ValidationError: ` | Atiende ` ValidationError `. |
| 10056 | ` return SolicitudCompraResultado( ` | Devuelve el resultado de ` SolicitudCompraResultado ` al llamador. |
| 10059 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 10062 | ` mensaje=( ` | Asigna o pasa ` ( ` al nombre ` mensaje `. |
| 10065 | ` "No se pudo registrar la solicitud. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 10056. |
| 10068 | ` "Verifique los datos y la disponibilidad " ` | Aporta un valor o parte de la instrucción iniciada en la línea 10056. |
| 10071 | ` "de los animales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 10056. |
| 10074 | ` ), ` | Delimita la estructura de la instrucción de la línea 10056. |
| 10077 | ` ) ` | Delimita la estructura de la instrucción de la línea 10056. |
| 10083 | ` return SolicitudCompraResultado( ` | Devuelve el resultado de ` SolicitudCompraResultado ` al llamador. |
| 10086 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 10089 | ` mensaje="Solicitud registrada correctamente.", ` | Asigna o pasa ` "Solicitud registrada correctamente." ` al nombre ` mensaje `. |
| 10092 | ` solicitud_id=solicitud.pk, ` | Asigna o pasa ` solicitud.pk ` al nombre ` solicitud_id `. |
| 10095 | ` ) ` | Delimita la estructura de la instrucción de la línea 10083. |
| 10101 | ` # ====================================== ` | Comentario o separador visual del código. |
| 10104 | ` # REGISTRAR GANADO ` | Comentario que describe ` REGISTRAR GANADO `. |
| 10107 | ` # ====================================== ` | Comentario o separador visual del código. |
| 10113 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` registrar_ganado `. |
| 10116 | ` def registrar_ganado( ` | Define la función ` registrar_ganado ` con los parámetros ` self, info, datos `. |
| 10119 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10116. |
| 10122 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 10125 | ` datos: RegistroGanadoInput, ` | Especifica el valor o tipo de ` datos ` mediante ` RegistroGanadoInput `. |
| 10128 | ` ) -> RegistroGanadoResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 10116. |
| 10134 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 10140 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 10143 | ` animal = registrar_ganado( ` | Asigna el resultado de ` registrar_ganado ` a ` animal `. |
| 10146 | ` codigo=datos.codigo, ` | Asigna o pasa ` datos.codigo ` al nombre ` codigo `. |
| 10149 | ` nombre_identificador=datos.nombre_identificador, ` | Asigna o pasa ` datos.nombre_identificador ` al nombre ` nombre_identificador `. |
| 10152 | ` raza_id=datos.raza_id, ` | Asigna o pasa ` datos.raza_id ` al nombre ` raza_id `. |
| 10155 | ` sexo=datos.sexo, ` | Asigna o pasa ` datos.sexo ` al nombre ` sexo `. |
| 10158 | ` precio=datos.precio, ` | Asigna o pasa ` datos.precio ` al nombre ` precio `. |
| 10161 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 10164 | ` fecha_nacimiento=datos.fecha_nacimiento, ` | Asigna o pasa ` datos.fecha_nacimiento ` al nombre ` fecha_nacimiento `. |
| 10167 | ` lote_id=datos.lote_id, ` | Asigna o pasa ` datos.lote_id ` al nombre ` lote_id `. |
| 10170 | ` publicado=datos.publicado, ` | Asigna o pasa ` datos.publicado ` al nombre ` publicado `. |
| 10173 | ` ) ` | Delimita la estructura de la instrucción de la línea 10143. |
| 10179 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 10182 | ` return RegistroGanadoResultado( ` | Devuelve el resultado de ` RegistroGanadoResultado ` al llamador. |
| 10185 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 10188 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 10191 | ` ) ` | Delimita la estructura de la instrucción de la línea 10182. |
| 10197 | ` return RegistroGanadoResultado( ` | Devuelve el resultado de ` RegistroGanadoResultado ` al llamador. |
| 10200 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 10203 | ` mensaje="El animal fue registrado correctamente.", ` | Asigna o pasa ` "El animal fue registrado correctamente." ` al nombre ` mensaje `. |
| 10206 | ` ganado_id=animal.pk, ` | Asigna o pasa ` animal.pk ` al nombre ` ganado_id `. |
| 10209 | ` ) ` | Delimita la estructura de la instrucción de la línea 10197. |
| 10215 | ` # ====================================== ` | Comentario o separador visual del código. |
| 10218 | ` # INGRESAR GANADO A LOTE ` | Comentario que describe ` INGRESAR GANADO A LOTE `. |
| 10221 | ` # ====================================== ` | Comentario o separador visual del código. |
| 10227 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` ingresar_ganado_a_lote `. |
| 10230 | ` def ingresar_ganado_a_lote( ` | Define la función ` ingresar_ganado_a_lote ` con los parámetros ` self, info, ganado_id, lote_id `. |
| 10233 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10230. |
| 10236 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 10239 | ` ganado_id: int, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` int `. |
| 10242 | ` lote_id: int, ` | Especifica el valor o tipo de ` lote_id ` mediante ` int `. |
| 10245 | ` ) -> MovimientoGanadoResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 10230. |
| 10251 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 10257 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 10260 | ` movimiento = ingresar_ganado_lote( ` | Asigna el resultado de ` ingresar_ganado_lote ` a ` movimiento `. |
| 10263 | ` ganado_id=ganado_id, ` | Asigna o pasa ` ganado_id ` al nombre ` ganado_id `. |
| 10266 | ` lote_id=lote_id, ` | Asigna o pasa ` lote_id ` al nombre ` lote_id `. |
| 10269 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 10272 | ` ) ` | Delimita la estructura de la instrucción de la línea 10260. |
| 10278 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 10281 | ` return MovimientoGanadoResultado( ` | Devuelve el resultado de ` MovimientoGanadoResultado ` al llamador. |
| 10284 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 10287 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 10290 | ` ) ` | Delimita la estructura de la instrucción de la línea 10281. |
| 10296 | ` return MovimientoGanadoResultado( ` | Devuelve el resultado de ` MovimientoGanadoResultado ` al llamador. |
| 10299 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 10302 | ` mensaje="Animal ingresado al lote correctamente.", ` | Asigna o pasa ` "Animal ingresado al lote correctamente." ` al nombre ` mensaje `. |
| 10305 | ` movimiento_id=movimiento.pk, ` | Asigna o pasa ` movimiento.pk ` al nombre ` movimiento_id `. |
| 10308 | ` ganado_id=ganado_id, ` | Asigna o pasa ` ganado_id ` al nombre ` ganado_id `. |
| 10311 | ` ) ` | Delimita la estructura de la instrucción de la línea 10296. |
| 10317 | ` # ====================================== ` | Comentario o separador visual del código. |
| 10320 | ` # TRASLADAR GANADO ENTRE LOTES ` | Comentario que describe ` TRASLADAR GANADO ENTRE LOTES `. |
| 10323 | ` # ====================================== ` | Comentario o separador visual del código. |
| 10329 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` trasladar_ganado_de_lote `. |
| 10332 | ` def trasladar_ganado_de_lote( ` | Define la función ` trasladar_ganado_de_lote ` con los parámetros ` self, info, ganado_id, lote_destino_id `. |
| 10335 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10332. |
| 10338 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 10341 | ` ganado_id: int, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` int `. |
| 10344 | ` lote_destino_id: int, ` | Especifica el valor o tipo de ` lote_destino_id ` mediante ` int `. |
| 10347 | ` ) -> MovimientoGanadoResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 10332. |
| 10353 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 10359 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 10362 | ` movimiento = trasladar_ganado_lote( ` | Asigna el resultado de ` trasladar_ganado_lote ` a ` movimiento `. |
| 10365 | ` ganado_id=ganado_id, ` | Asigna o pasa ` ganado_id ` al nombre ` ganado_id `. |
| 10368 | ` lote_destino_id=lote_destino_id, ` | Asigna o pasa ` lote_destino_id ` al nombre ` lote_destino_id `. |
| 10371 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 10374 | ` ) ` | Delimita la estructura de la instrucción de la línea 10362. |
| 10380 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 10383 | ` return MovimientoGanadoResultado( ` | Devuelve el resultado de ` MovimientoGanadoResultado ` al llamador. |
| 10386 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 10389 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 10392 | ` ) ` | Delimita la estructura de la instrucción de la línea 10383. |
| 10398 | ` return MovimientoGanadoResultado( ` | Devuelve el resultado de ` MovimientoGanadoResultado ` al llamador. |
| 10401 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 10404 | ` mensaje="Animal trasladado correctamente.", ` | Asigna o pasa ` "Animal trasladado correctamente." ` al nombre ` mensaje `. |
| 10407 | ` movimiento_id=movimiento.pk, ` | Asigna o pasa ` movimiento.pk ` al nombre ` movimiento_id `. |
| 10410 | ` ganado_id=ganado_id, ` | Asigna o pasa ` ganado_id ` al nombre ` ganado_id `. |
| 10413 | ` ) ` | Delimita la estructura de la instrucción de la línea 10398. |
| 10419 | ` # ====================================== ` | Comentario o separador visual del código. |
| 10422 | ` # RETIRAR GANADO DE LOTE ` | Comentario que describe ` RETIRAR GANADO DE LOTE `. |
| 10425 | ` # ====================================== ` | Comentario o separador visual del código. |
| 10431 | ` @strawberry.mutation ` | Aplica ` strawberry.mutation ` como decorador a ` retirar_ganado_de_lote `. |
| 10434 | ` def retirar_ganado_de_lote( ` | Define la función ` retirar_ganado_de_lote ` con los parámetros ` self, info, ganado_id, motivo `. |
| 10437 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10434. |
| 10440 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 10443 | ` ganado_id: int, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` int `. |
| 10446 | ` motivo: str, ` | Especifica el valor o tipo de ` motivo ` mediante ` str `. |
| 10449 | ` ) -> MovimientoGanadoResultado: ` | Aporta un valor o parte de la instrucción iniciada en la línea 10434. |
| 10455 | ` usuario = verificar_administrador(info) ` | Asigna ` verificar_administrador(info) ` a ` usuario `. |
| 10461 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 10464 | ` movimiento = retirar_ganado_lote( ` | Asigna el resultado de ` retirar_ganado_lote ` a ` movimiento `. |
| 10467 | ` ganado_id=ganado_id, ` | Asigna o pasa ` ganado_id ` al nombre ` ganado_id `. |
| 10470 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 10473 | ` motivo=motivo, ` | Asigna o pasa ` motivo ` al nombre ` motivo `. |
| 10476 | ` ) ` | Delimita la estructura de la instrucción de la línea 10464. |
| 10482 | ` except ValidationError as error: ` | Atiende ` ValidationError ` y la guarda como ` error `. |
| 10485 | ` return MovimientoGanadoResultado( ` | Devuelve el resultado de ` MovimientoGanadoResultado ` al llamador. |
| 10488 | ` exito=False, ` | Asigna o pasa ` False ` al nombre ` exito `. |
| 10491 | ` mensaje=" ".join(error.messages), ` | Asigna o pasa ` " ".join(error.messages) ` al nombre ` mensaje `. |
| 10494 | ` ) ` | Delimita la estructura de la instrucción de la línea 10485. |
| 10500 | ` return MovimientoGanadoResultado( ` | Devuelve el resultado de ` MovimientoGanadoResultado ` al llamador. |
| 10503 | ` exito=True, ` | Asigna o pasa ` True ` al nombre ` exito `. |
| 10506 | ` mensaje="Animal retirado del lote correctamente.", ` | Asigna o pasa ` "Animal retirado del lote correctamente." ` al nombre ` mensaje `. |
| 10509 | ` movimiento_id=movimiento.pk, ` | Asigna o pasa ` movimiento.pk ` al nombre ` movimiento_id `. |
| 10512 | ` ganado_id=ganado_id, ` | Asigna o pasa ` ganado_id ` al nombre ` ganado_id `. |
| 10515 | ` ) ` | Delimita la estructura de la instrucción de la línea 10500. |
| 10524 | ` # ========================================== ` | Comentario o separador visual del código. |
| 10527 | ` # ESQUEMA PRINCIPAL DE BOVIMEC ` | Comentario que describe ` ESQUEMA PRINCIPAL DE BOVIMEC `. |
| 10530 | ` # ========================================== ` | Comentario o separador visual del código. |
| 10536 | ` schema = strawberry.Schema( ` | Asigna el resultado de ` strawberry.Schema ` a ` schema `. |
| 10539 | ` query=Query, ` | Asigna o pasa ` Query ` al nombre ` query `. |
| 10542 | ` mutation=Mutation, ` | Asigna o pasa ` Mutation ` al nombre ` mutation `. |
| 10545 | ` ) ` | Delimita la estructura de la instrucción de la línea 10536. |
