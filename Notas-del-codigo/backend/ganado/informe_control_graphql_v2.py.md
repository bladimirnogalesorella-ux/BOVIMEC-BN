# backend/ganado/informe_control_graphql_v2.py

Tipos, consultas o mutaciones de la API GraphQL de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/informe_control_graphql_v2.py)

173 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from datetime import date, datetime ` | Importa ` date, datetime ` desde ` datetime `. |
| 2 | ` from zoneinfo import ZoneInfo ` | Importa ` ZoneInfo ` desde ` zoneinfo `. |
| 4 | ` import strawberry ` | Importa ` strawberry `. |
| 5 | ` from django.db.models import BigIntegerField, Case, Exists, F, OuterRef, Subquery, When ` | Importa ` BigIntegerField, Case, Exists, F, OuterRef, Subquery, When ` desde ` django.db.models `. |
| 6 | ` from django.db.models.functions import TruncDate ` | Importa ` TruncDate ` desde ` django.db.models.functions `. |
| 7 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 8 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 9 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 11 | ` from alimentacion.models import ConsumoAlimento ` | Importa ` ConsumoAlimento ` desde ` alimentacion.models `. |
| 12 | ` from autenticacion.permissions import verificar_administrador ` | Importa ` verificar_administrador ` desde ` autenticacion.permissions `. |
| 13 | ` from comercial.cobros_lote_graphql_v2 import detalles_confirmados_del_lote ` | Importa ` detalles_confirmados_del_lote ` desde ` comercial.cobros_lote_graphql_v2 `. |
| 14 | ` from finanzas.models import CompraCabezasLote, DetalleCompraGanado ` | Importa ` CompraCabezasLote, DetalleCompraGanado ` desde ` finanzas.models `. |
| 15 | ` from ganado.models import ( ` | Importa ` BajaGanado, ConversionAlimenticiaLote, Lote, MovimientoCabezasLote, MovimientoLote, Pesaje, PesajeGrupalLote, TratamientoGanado, Trata… ` desde ` ganado.models `. |
| 16 | ` BajaGanado, ConversionAlimenticiaLote, Lote, MovimientoCabezasLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` MovimientoLote, Pesaje, PesajeGrupalLote, TratamientoGanado, TratamientoLote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 21 | ` ZONA_BOLIVIA = ZoneInfo("America/La_Paz") ` | Asigna ` ZoneInfo('America/La_Paz') ` a ` ZONA_BOLIVIA `. |
| 24 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` RegistroInformeControlV2 `. |
| 25 | ` class RegistroInformeControlV2: ` | Define la clase ` RegistroInformeControlV2 `. |
| 26 | ` id: strawberry.ID ` | Declara el tipo ` strawberry.ID ` para ` id `. |
| 27 | ` fecha: date ` | Declara el tipo ` date ` para ` fecha `. |
| 28 | ` tipo: str ` | Declara el tipo ` str ` para ` tipo `. |
| 29 | ` detalle: str ` | Declara el tipo ` str ` para ` detalle `. |
| 30 | ` valor: str ` | Declara el tipo ` str ` para ` valor `. |
| 31 | ` cantidad: int ` | Declara el tipo ` int ` para ` cantidad `. |
| 32 | ` observacion: str ` | Declara el tipo ` str ` para ` observacion `. |
| 35 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` InformeControlLoteV2 `. |
| 36 | ` class InformeControlLoteV2: ` | Define la clase ` InformeControlLoteV2 `. |
| 37 | ` lote_nombre: str ` | Declara el tipo ` str ` para ` lote_nombre `. |
| 38 | ` lote_codigo: str ` | Declara el tipo ` str ` para ` lote_codigo `. |
| 39 | ` archivado_en: datetime \| None ` | Declara el tipo ` datetime \| None ` para ` archivado_en `. |
| 40 | ` cantidad_inicial: int ` | Declara el tipo ` int ` para ` cantidad_inicial `. |
| 41 | ` machos_iniciales: int ` | Declara el tipo ` int ` para ` machos_iniciales `. |
| 42 | ` hembras_iniciales: int ` | Declara el tipo ` int ` para ` hembras_iniciales `. |
| 43 | ` hasta: date ` | Declara el tipo ` date ` para ` hasta `. |
| 44 | ` registros: list[RegistroInformeControlV2] ` | Declara el tipo ` list[RegistroInformeControlV2] ` para ` registros `. |
| 47 | ` def _registros_del_lote_en_fecha(registros, lote_id, campo_fecha): ` | Define la función ` _registros_del_lote_en_fecha ` con los parámetros ` registros, lote_id, campo_fecha `. |
| 48 | ` movimientos = MovimientoLote.objects.filter( ` | Asigna el resultado de ` MovimientoLote.objects.filter(ganado_id=OuterRef('ganado_id')).annotate ` a ` movimientos `. |
| 49 | ` ganado_id=OuterRef("ganado_id"), ` | Asigna o pasa ` OuterRef("ganado_id") ` al nombre ` ganado_id `. |
| 50 | ` ).annotate(dia=TruncDate("fecha_movimiento", tzinfo=ZONA_BOLIVIA)) ` | Añade un cálculo a cada resultado. |
| 51 | ` anteriores = movimientos.filter(dia__lte=OuterRef(campo_fecha)).order_by( ` | Asigna el resultado de ` movimientos.filter(dia__lte=OuterRef(campo_fecha)).order_by ` a ` anteriores `. |
| 52 | ` "-fecha_movimiento", "-pk", ` | Aporta un valor o parte de la instrucción iniciada en la línea 51. |
| 53 | ` ) ` | Delimita la estructura de la instrucción de la línea 51. |
| 54 | ` posteriores = movimientos.filter(dia__gt=OuterRef(campo_fecha)).order_by( ` | Asigna el resultado de ` movimientos.filter(dia__gt=OuterRef(campo_fecha)).order_by ` a ` posteriores `. |
| 55 | ` "fecha_movimiento", "pk", ` | Aporta un valor o parte de la instrucción iniciada en la línea 54. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 54. |
| 57 | ` # Cuando el traslado y el registro comparten fecha, se usa el lote al cierre del día. ` | Comentario que describe ` Cuando el traslado y el registro comparten fecha, se usa el lote al cierre del día. `. |
| 58 | ` return registros.annotate(lote_en_fecha=Case( ` | Devuelve el resultado de ` registros.annotate(lote_en_fecha=Case(When(Exists(anteriores), then=Subquery(anteriores.values('lote_destino_id')[:1])), When(Exists(p… ` al llamador. |
| 59 | ` When(Exists(anteriores), then=Subquery(anteriores.values("lote_destino_id")[:1])), ` | Invoca ` When ` con los argumentos indicados. |
| 60 | ` When(Exists(posteriores), then=Subquery(posteriores.values("lote_origen_id")[:1])), ` | Invoca ` When ` con los argumentos indicados. |
| 61 | ` default=F("ganado__lote_actual_id"), ` | Asigna o pasa ` F("ganado__lote_actual_id") ` al nombre ` default `. |
| 62 | ` output_field=BigIntegerField(), ` | Asigna o pasa ` BigIntegerField() ` al nombre ` output_field `. |
| 63 | ` )).filter(lote_en_fecha=lote_id).select_related("ganado") ` | Filtra los resultados con los criterios indicados. |
| 66 | ` @strawberry.type ` | Aplica ` strawberry.type ` como decorador a ` ConsultasInformeControlLoteV2 `. |
| 67 | ` class ConsultasInformeControlLoteV2: ` | Define la clase ` ConsultasInformeControlLoteV2 `. |
| 68 | ` @strawberry.field ` | Aplica ` strawberry.field ` como decorador a ` informe_control_lote_v2 `. |
| 69 | ` def informe_control_lote_v2( ` | Define la función ` informe_control_lote_v2 ` con los parámetros ` self, info, lote_id, fecha_inicio, fecha_fin `. |
| 70 | ` self, ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` info: Info, ` | Especifica el valor o tipo de ` info ` mediante ` Info `. |
| 72 | ` lote_id: strawberry.ID, ` | Especifica el valor o tipo de ` lote_id ` mediante ` strawberry.ID `. |
| 73 | ` fecha_inicio: date \| None = None, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date \| None = None `. |
| 74 | ` fecha_fin: date \| None = None, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date \| None = None `. |
| 75 | ` ) -> InformeControlLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 76 | ` verificar_administrador(info) ` | Invoca ` verificar_administrador ` con los argumentos indicados. |
| 77 | ` if not str(lote_id).isdecimal() or int(lote_id) <= 0: ` | Ejecuta esta rama si se cumple ` not str(lote_id).isdecimal() or int(lote_id) <= 0 `. |
| 78 | ` raise GraphQLError("Identificador de lote inválido.") ` | Lanza la excepción ` GraphQLError('Identificador de lote inválido.') `. |
| 79 | ` lote = Lote.objects.filter(pk=int(lote_id)).first() ` | Asigna ` Lote.objects.filter(pk=int(lote_id)).first() ` a ` lote `. |
| 80 | ` if lote is None: ` | Ejecuta esta rama si se cumple ` lote is None `. |
| 81 | ` raise GraphQLError("El lote no existe.") ` | Lanza la excepción ` GraphQLError('El lote no existe.') `. |
| 83 | ` hoy = timezone.localdate(timezone=ZONA_BOLIVIA) ` | Asigna ` timezone.localdate(timezone=ZONA_BOLIVIA) ` a ` hoy `. |
| 84 | ` hasta = min(fecha_fin or hoy, hoy) ` | Asigna ` min(fecha_fin or hoy, hoy) ` a ` hasta `. |
| 85 | ` if fecha_inicio is not None and fecha_inicio > hasta: ` | Ejecuta esta rama si se cumple ` fecha_inicio is not None and fecha_inicio > hasta `. |
| 86 | ` raise GraphQLError("Selecciona un intervalo de fechas válido.") ` | Lanza la excepción ` GraphQLError('Selecciona un intervalo de fechas válido.') `. |
| 88 | ` registros = [] ` | Asigna ` [] ` a ` registros `. |
| 90 | ` def en_periodo(modelo, campo="fecha", **filtros): ` | Define la función ` en_periodo ` con los parámetros ` modelo, campo `. |
| 91 | ` filtros[f"{campo}__lte"] = hasta ` | Asigna ` hasta ` a ` filtros[f'{campo}__lte'] `. |
| 92 | ` if fecha_inicio is not None: ` | Ejecuta esta rama si se cumple ` fecha_inicio is not None `. |
| 93 | ` filtros[f"{campo}__gte"] = fecha_inicio ` | Asigna ` fecha_inicio ` a ` filtros[f'{campo}__gte'] `. |
| 94 | ` return modelo.objects.filter(**filtros) ` | Devuelve ` modelo.objects.filter(**filtros) ` al llamador. |
| 96 | ` def fecha_incluida(fecha): ` | Define la función ` fecha_incluida ` con los parámetros ` fecha `. |
| 97 | ` return fecha <= hasta and (fecha_inicio is None or fecha >= fecha_inicio) ` | Devuelve ` fecha <= hasta and (fecha_inicio is None or fecha >= fecha_inicio) ` al llamador. |
| 99 | ` def agregar(fila, tipo, dia, detalle, valor, cantidad=1, observacion=None): ` | Define la función ` agregar ` con los parámetros ` fila, tipo, dia, detalle, valor, cantidad, observacion `. |
| 100 | ` registros.append(RegistroInformeControlV2( ` | Añade el elemento indicado al final de la colección. |
| 101 | ` id=f"{fila._meta.model_name}-{fila.pk}", ` | Asigna o pasa ` f"{fila._meta.model_name}-{fila.pk}" ` al nombre ` id `. |
| 102 | ` fecha=dia, ` | Asigna o pasa ` dia ` al nombre ` fecha `. |
| 103 | ` tipo=tipo, ` | Asigna o pasa ` tipo ` al nombre ` tipo `. |
| 104 | ` detalle=detalle, ` | Asigna o pasa ` detalle ` al nombre ` detalle `. |
| 105 | ` valor=str(valor), ` | Asigna o pasa ` str(valor) ` al nombre ` valor `. |
| 106 | ` cantidad=cantidad, ` | Asigna o pasa ` cantidad ` al nombre ` cantidad `. |
| 107 | ` observacion=fila.observacion if observacion is None else observacion, ` | Asigna o pasa ` fila.observacion if observacion is None else observacion ` al nombre ` observacion `. |
| 108 | ` )) ` | Delimita la estructura de la instrucción de la línea 100. |
| 110 | ` for fila in en_periodo(PesajeGrupalLote, "fecha_pesaje", lote=lote): ` | Recorre ` en_periodo(PesajeGrupalLote, 'fecha_pesaje', lote=lote) ` y asigna cada elemento a ` fila `. |
| 111 | ` agregar( ` | Invoca ` agregar ` con los argumentos indicados. |
| 112 | ` fila, "PESAJE_GRUPAL", fila.fecha_pesaje, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 113 | ` f"{fila.cantidad_bovinos} bovinos pesados", fila.peso_promedio_kg, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 114 | ` fila.cantidad_bovinos, ` | Aporta un valor o parte de la instrucción iniciada en la línea 111. |
| 115 | ` ) ` | Delimita la estructura de la instrucción de la línea 111. |
| 116 | ` for fila in _registros_del_lote_en_fecha( ` | Recorre el resultado de ` _registros_del_lote_en_fecha ` y asigna cada elemento a ` fila `. |
| 117 | ` en_periodo(Pesaje, "fecha_pesaje"), lote.pk, "fecha_pesaje", ` | Invoca ` en_periodo ` con los argumentos indicados. |
| 118 | ` ): ` | Delimita la estructura de la instrucción de la línea 116. |
| 119 | ` agregar(fila, "PESAJE_INDIVIDUAL", fila.fecha_pesaje, fila.ganado.codigo, fila.peso) ` | Invoca ` agregar ` con los argumentos indicados. |
| 120 | ` for fila in en_periodo(ConsumoAlimento, lote=lote).select_related("alimento"): ` | Recorre ` en_periodo(ConsumoAlimento, lote=lote).select_related('alimento') ` y asigna cada elemento a ` fila `. |
| 121 | ` agregar(fila, "ALIMENTACION", fila.fecha, fila.alimento.nombre, fila.cantidad_kg) ` | Invoca ` agregar ` con los argumentos indicados. |
| 122 | ` for fila in en_periodo(MovimientoCabezasLote, lote=lote, tipo=MovimientoCabezasLote.Tipo.BAJA): ` | Recorre ` en_periodo(MovimientoCabezasLote, lote=lote, tipo=MovimientoCabezasLote.Tipo.BAJA) ` y asigna cada elemento a ` fila `. |
| 123 | ` agregar(fila, "MORTALIDAD", fila.fecha, fila.causa, fila.cantidad) ` | Invoca ` agregar ` con los argumentos indicados. |
| 124 | ` for fila in en_periodo(BajaGanado, lote=lote).select_related("ganado"): ` | Recorre ` en_periodo(BajaGanado, lote=lote).select_related('ganado') ` y asigna cada elemento a ` fila `. |
| 125 | ` agregar(fila, "MORTALIDAD", fila.fecha, f"{fila.ganado.codigo} · {fila.causa}", 1) ` | Invoca ` agregar ` con los argumentos indicados. |
| 126 | ` for fila in en_periodo(TratamientoLote, lote=lote): ` | Recorre ` en_periodo(TratamientoLote, lote=lote) ` y asigna cada elemento a ` fila `. |
| 127 | ` detalle = ( ` | Asigna ` f'{fila.medicamento} · {fila.get_tipo_display()} · {fila.dosis} {fila.unidad} · {fila.via} · {fila.duracion_dias} días' ` a ` detalle `. |
| 128 | ` f"{fila.medicamento} · {fila.get_tipo_display()} · " ` | Invoca ` fila.get_tipo_display ` con los argumentos indicados. |
| 129 | ` f"{fila.dosis} {fila.unidad} · {fila.via} · {fila.duracion_dias} días" ` | Aporta un valor o parte de la instrucción iniciada en la línea 127. |
| 130 | ` ) ` | Delimita la estructura de la instrucción de la línea 127. |
| 131 | ` agregar(fila, "TRATAMIENTO", fila.fecha, detalle, 1) ` | Invoca ` agregar ` con los argumentos indicados. |
| 132 | ` for fila in en_periodo(TratamientoGanado, lote=lote).select_related("ganado"): ` | Recorre ` en_periodo(TratamientoGanado, lote=lote).select_related('ganado') ` y asigna cada elemento a ` fila `. |
| 133 | ` detalle = f"{fila.ganado.codigo} · {fila.producto} · {fila.dosis} {fila.get_unidad_display()}" ` | Asigna ` f'{fila.ganado.codigo} · {fila.producto} · {fila.dosis} {fila.get_unidad_display()}' ` a ` detalle `. |
| 134 | ` agregar(fila, "TRATAMIENTO", fila.fecha, detalle, 1) ` | Invoca ` agregar ` con los argumentos indicados. |
| 135 | ` for fila in en_periodo(ConversionAlimenticiaLote, "fecha_fin", lote=lote): ` | Recorre ` en_periodo(ConversionAlimenticiaLote, 'fecha_fin', lote=lote) ` y asigna cada elemento a ` fila `. |
| 136 | ` detalle = ( ` | Asigna ` f'{fila.fecha_inicio:%d/%m/%Y} al {fila.fecha_fin:%d/%m/%Y} · {fila.cantidad_bovinos} bovinos · {fila.peso_inicial_kg} → {fila.peso_fi… ` a ` detalle `. |
| 137 | ` f"{fila.fecha_inicio:%d/%m/%Y} al {fila.fecha_fin:%d/%m/%Y} · " ` | Aporta un valor o parte de la instrucción iniciada en la línea 136. |
| 138 | ` f"{fila.cantidad_bovinos} bovinos · {fila.peso_inicial_kg} → " ` | Aporta un valor o parte de la instrucción iniciada en la línea 136. |
| 139 | ` f"{fila.peso_final_kg} kg por bovino · {fila.alimento_consumido_kg} kg consumidos" ` | Aporta un valor o parte de la instrucción iniciada en la línea 136. |
| 140 | ` ) ` | Delimita la estructura de la instrucción de la línea 136. |
| 141 | ` agregar(fila, "CONVERSION", fila.fecha_fin, detalle, fila.indice_conversion) ` | Invoca ` agregar ` con los argumentos indicados. |
| 143 | ` ventas_colectivas = MovimientoCabezasLote.objects.filter( ` | Asigna el resultado de ` MovimientoCabezasLote.objects.filter(lote=lote, tipo=MovimientoCabezasLote.Tipo.VENTA, venta__estado='CONFIRMADA').select_related ` a ` ventas_colectivas `. |
| 144 | ` lote=lote, tipo=MovimientoCabezasLote.Tipo.VENTA, venta__estado="CONFIRMADA", ` | Asigna o pasa ` lote, tipo=MovimientoCabezasLote.Tipo.VENTA, venta__estado="CONFIRMADA" ` al nombre ` lote `. |
| 145 | ` ).select_related("venta") ` | Incluye relaciones en la misma consulta. |
| 146 | ` for fila in ventas_colectivas: ` | Recorre ` ventas_colectivas ` y asigna cada elemento a ` fila `. |
| 147 | ` venta = fila.venta ` | Asigna ` fila.venta ` a ` venta `. |
| 148 | ` fecha = timezone.localdate(venta.fecha, ZONA_BOLIVIA) ` | Asigna ` timezone.localdate(venta.fecha, ZONA_BOLIVIA) ` a ` fecha `. |
| 149 | ` if fecha_incluida(fecha): ` | Ejecuta esta rama si se cumple ` fecha_incluida(fecha) `. |
| 150 | ` detalle = f"Venta {venta.numero_venta} · {fila.cantidad} bovinos" ` | Asigna ` f'Venta {venta.numero_venta} · {fila.cantidad} bovinos' ` a ` detalle `. |
| 151 | ` agregar( ` | Invoca ` agregar ` con los argumentos indicados. |
| 152 | ` fila, "VENTA", fecha, detalle, venta.total, fila.cantidad, ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 153 | ` observacion=venta.observacion, ` | Asigna o pasa ` venta.observacion ` al nombre ` observacion `. |
| 154 | ` ) ` | Delimita la estructura de la instrucción de la línea 151. |
| 155 | ` for fila in detalles_confirmados_del_lote(lote.pk): ` | Recorre ` detalles_confirmados_del_lote(lote.pk) ` y asigna cada elemento a ` fila `. |
| 156 | ` venta = fila.venta ` | Asigna ` fila.venta ` a ` venta `. |
| 157 | ` fecha = timezone.localdate(venta.fecha, ZONA_BOLIVIA) ` | Asigna ` timezone.localdate(venta.fecha, ZONA_BOLIVIA) ` a ` fecha `. |
| 158 | ` if fecha_incluida(fecha): ` | Ejecuta esta rama si se cumple ` fecha_incluida(fecha) `. |
| 159 | ` detalle = f"Venta {venta.numero_venta} · Bovino {fila.ganado.codigo}" ` | Asigna ` f'Venta {venta.numero_venta} · Bovino {fila.ganado.codigo}' ` a ` detalle `. |
| 160 | ` agregar( ` | Invoca ` agregar ` con los argumentos indicados. |
| 161 | ` fila, "VENTA", fecha, detalle, fila.precio_venta, observacion=venta.observacion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 160. |
| 162 | ` ) ` | Delimita la estructura de la instrucción de la línea 160. |
| 164 | ` compras_colectivas = en_periodo( ` | Asigna el resultado de ` en_periodo(CompraCabezasLote, 'fecha_compra', lote=lote).select_related ` a ` compras_colectivas `. |
| 165 | ` CompraCabezasLote, "fecha_compra", lote=lote, ` | Aporta un valor o parte de la instrucción iniciada en la línea 164. |
| 166 | ` ).select_related("proveedor") ` | Incluye relaciones en la misma consulta. |
| 167 | ` for fila in compras_colectivas: ` | Recorre ` compras_colectivas ` y asigna cada elemento a ` fila `. |
| 168 | ` detalle = f"{fila.get_tipo_display()} · {fila.cantidad} bovinos" ` | Asigna ` f'{fila.get_tipo_display()} · {fila.cantidad} bovinos' ` a ` detalle `. |
| 169 | ` if fila.proveedor is not None: ` | Ejecuta esta rama si se cumple ` fila.proveedor is not None `. |
| 170 | ` detalle += f" · {fila.proveedor.nombre}" ` | Actualiza ` detalle ` usando su valor anterior y ` f' · {fila.proveedor.nombre}' `. |
| 171 | ` agregar(fila, "COMPRA", fila.fecha_compra, detalle, fila.total, fila.cantidad) ` | Invoca ` agregar ` con los argumentos indicados. |
| 173 | ` compras_individuales = _registros_del_lote_en_fecha( ` | Asigna el resultado de ` _registros_del_lote_en_fecha(en_periodo(DetalleCompraGanado, 'compra__fecha_compra'), lote.pk, 'compra__fecha_compra').select_related ` a ` compras_individuales `. |
| 174 | ` en_periodo(DetalleCompraGanado, "compra__fecha_compra"), ` | Invoca ` en_periodo ` con los argumentos indicados. |
| 175 | ` lote.pk, "compra__fecha_compra", ` | Aporta un valor o parte de la instrucción iniciada en la línea 173. |
| 176 | ` ).select_related("compra__proveedor") ` | Incluye relaciones en la misma consulta. |
| 177 | ` for fila in compras_individuales: ` | Recorre ` compras_individuales ` y asigna cada elemento a ` fila `. |
| 178 | ` compra = fila.compra ` | Asigna ` fila.compra ` a ` compra `. |
| 179 | ` detalle = f"Compra #{compra.pk} · Bovino {fila.ganado.codigo} · {compra.proveedor.nombre}" ` | Asigna ` f'Compra #{compra.pk} · Bovino {fila.ganado.codigo} · {compra.proveedor.nombre}' ` a ` detalle `. |
| 180 | ` agregar( ` | Invoca ` agregar ` con los argumentos indicados. |
| 181 | ` fila, "COMPRA", compra.fecha_compra, detalle, fila.precio_compra, ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 182 | ` observacion=compra.observaciones, ` | Asigna o pasa ` compra.observaciones ` al nombre ` observacion `. |
| 183 | ` ) ` | Delimita la estructura de la instrucción de la línea 180. |
| 185 | ` registros.sort(key=lambda fila: (fila.fecha, fila.tipo, fila.id), reverse=True) ` | Ordena la colección de acuerdo con el criterio indicado. |
| 186 | ` return InformeControlLoteV2( ` | Devuelve el resultado de ` InformeControlLoteV2 ` al llamador. |
| 187 | ` lote_nombre=lote.nombre, ` | Asigna o pasa ` lote.nombre ` al nombre ` lote_nombre `. |
| 188 | ` lote_codigo=lote.codigo, ` | Asigna o pasa ` lote.codigo ` al nombre ` lote_codigo `. |
| 189 | ` archivado_en=lote.archivado_en, ` | Asigna o pasa ` lote.archivado_en ` al nombre ` archivado_en `. |
| 190 | ` cantidad_inicial=lote.cantidad_inicial, ` | Asigna o pasa ` lote.cantidad_inicial ` al nombre ` cantidad_inicial `. |
| 191 | ` machos_iniciales=lote.machos_iniciales, ` | Asigna o pasa ` lote.machos_iniciales ` al nombre ` machos_iniciales `. |
| 192 | ` hembras_iniciales=lote.hembras_iniciales, ` | Asigna o pasa ` lote.hembras_iniciales ` al nombre ` hembras_iniciales `. |
| 193 | ` hasta=hasta, ` | Asigna o pasa ` hasta ` al nombre ` hasta `. |
| 194 | ` registros=registros, ` | Asigna o pasa ` registros ` al nombre ` registros `. |
| 195 | ` ) ` | Delimita la estructura de la instrucción de la línea 186. |
