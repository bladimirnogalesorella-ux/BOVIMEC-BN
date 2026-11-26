# backend/finanzas/costos_lote_v2.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../backend/finanzas/costos_lote_v2.py)

121 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from collections import defaultdict ` | Importa ` defaultdict ` desde ` collections `. |
| 3 | ` from dataclasses import dataclass ` | Importa ` dataclass ` desde ` dataclasses `. |
| 4 | ` from datetime import date ` | Importa ` date ` desde ` datetime `. |
| 5 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 7 | ` from django.db.models import Q ` | Importa ` Q ` desde ` django.db.models `. |
| 8 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 10 | ` from finanzas.models import DistribucionGasto ` | Importa ` DistribucionGasto ` desde ` finanzas.models `. |
| 11 | ` from ganado.models import MovimientoLote ` | Importa ` MovimientoLote ` desde ` ganado.models `. |
| 14 | ` CERO = Decimal("0.00") ` | Asigna ` Decimal('0.00') ` a ` CERO `. |
| 17 | ` @dataclass(frozen=True) ` | Aplica ` dataclass(frozen=True) ` como decorador a ` CostosLoteV2 `. |
| 18 | ` class CostosLoteV2: ` | Define la clase ` CostosLoteV2 `. |
| 19 | ` directos: Decimal = CERO ` | Asigna ` CERO ` a ` directos `. |
| 20 | ` por_animal: Decimal = CERO ` | Asigna ` CERO ` a ` por_animal `. |
| 22 | ` @property ` | Aplica ` property ` como decorador a ` total `. |
| 23 | ` def total(self) -> Decimal: ` | Define la función ` total ` con los parámetros ` self `. |
| 24 | ` return self.directos + self.por_animal ` | Devuelve ` self.directos + self.por_animal ` al llamador. |
| 27 | ` def calcular_costos_lote( ` | Define la función ` calcular_costos_lote ` con los parámetros ` lote_id, fecha_inicio, fecha_fin `. |
| 28 | ` lote_id: int, ` | Especifica el valor o tipo de ` lote_id ` mediante ` int `. |
| 29 | ` fecha_inicio: date, ` | Especifica el valor o tipo de ` fecha_inicio ` mediante ` date `. |
| 30 | ` fecha_fin: date, ` | Especifica el valor o tipo de ` fecha_fin ` mediante ` date `. |
| 31 | ` ) -> CostosLoteV2: ` | Aporta un valor o parte de la instrucción iniciada en la línea 27. |
| 33 | ` if fecha_inicio > fecha_fin: ` | Ejecuta esta rama si se cumple ` fecha_inicio > fecha_fin `. |
| 34 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 35 | ` "La fecha inicial supera la fecha final." ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 38 | ` # Consultar las distribuciones originales. ` | Comentario que describe ` Consultar las distribuciones originales. `. |
| 39 | ` # No sumar GastoOperativo.monto porque podría ` | Comentario que describe ` No sumar GastoOperativo.monto porque podría `. |
| 40 | ` # estar repartido entre varios destinos. ` | Comentario que describe ` estar repartido entre varios destinos. `. |
| 42 | ` distribuciones = list( ` | Asigna el resultado de ` list ` a ` distribuciones `. |
| 43 | ` DistribucionGasto.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 44 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 45 | ` gasto__fecha_gasto__range=( ` | Asigna o pasa ` ( ` al nombre ` gasto__fecha_gasto__range `. |
| 46 | ` fecha_inicio, ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 47 | ` fecha_fin, ` | Aporta un valor o parte de la instrucción iniciada en la línea 42. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 49 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 50 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 51 | ` Q(lote_id=lote_id) ` | Invoca ` Q ` con los argumentos indicados. |
| 52 | ` \| Q( ` | Invoca ` Q ` con los argumentos indicados. |
| 53 | ` lote__isnull=True, ` | Asigna o pasa ` True ` al nombre ` lote__isnull `. |
| 54 | ` ganado__isnull=False, ` | Asigna o pasa ` False ` al nombre ` ganado__isnull `. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 56 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 57 | ` .select_related("gasto") ` | Incluye relaciones en la misma consulta. |
| 58 | ` .order_by("id") ` | Ordena la consulta por los campos indicados. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 42. |
| 61 | ` directos = CERO ` | Asigna ` CERO ` a ` directos `. |
| 62 | ` por_animal = CERO ` | Asigna ` CERO ` a ` por_animal `. |
| 64 | ` ids_animales = { ` | Asigna ` {distribucion.ganado_id for distribucion in distribuciones if distribucion.lote_id is None and distribucion.ganado_id is not None} ` a ` ids_animales `. |
| 65 | ` distribucion.ganado_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 66 | ` for distribucion in distribuciones ` | Recorre los elementos según ` distribucion in distribuciones `. |
| 67 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 68 | ` distribucion.lote_id is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 69 | ` and distribucion.ganado_id is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 64. |
| 70 | ` ) ` | Delimita la estructura de la instrucción de la línea 64. |
| 71 | ` } ` | Delimita la estructura de la instrucción de la línea 64. |
| 73 | ` # Historial completo hasta el fin del período. ` | Comentario que describe ` Historial completo hasta el fin del período. `. |
| 74 | ` # Esto evita atribuir un gasto al lote actual ` | Comentario que describe ` Esto evita atribuir un gasto al lote actual `. |
| 75 | ` # cuando el animal estaba antes en otro. ` | Comentario que describe ` cuando el animal estaba antes en otro. `. |
| 77 | ` movimientos = ( ` | Asigna el resultado de ` MovimientoLote.objects.filter(ganado_id__in=ids_animales, fecha_movimiento__date__lte=fecha_fin).order_by ` a ` movimientos `. |
| 78 | ` MovimientoLote.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 79 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 80 | ` ganado_id__in=ids_animales, ` | Asigna o pasa ` ids_animales ` al nombre ` ganado_id__in `. |
| 81 | ` fecha_movimiento__date__lte=fecha_fin, ` | Asigna o pasa ` fecha_fin ` al nombre ` fecha_movimiento__date__lte `. |
| 82 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 83 | ` .order_by( ` | Ordena la consulta por los campos indicados. |
| 84 | ` "ganado_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 85 | ` "fecha_movimiento", ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 86 | ` "id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 77. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 88 | ` ) ` | Delimita la estructura de la instrucción de la línea 77. |
| 90 | ` historial = defaultdict(list) ` | Asigna ` defaultdict(list) ` a ` historial `. |
| 92 | ` for movimiento in movimientos: ` | Recorre ` movimientos ` y asigna cada elemento a ` movimiento `. |
| 94 | ` fecha_movimiento = timezone.localtime( ` | Asigna el resultado de ` timezone.localtime(movimiento.fecha_movimiento).date ` a ` fecha_movimiento `. |
| 95 | ` movimiento.fecha_movimiento ` | Aporta un valor o parte de la instrucción iniciada en la línea 94. |
| 96 | ` ).date() ` | Invoca ` .date ` con los argumentos indicados. |
| 98 | ` # El destino representa el lote al que ` | Comentario que describe ` El destino representa el lote al que `. |
| 99 | ` # pertenece después del movimiento. ` | Comentario que describe ` pertenece después del movimiento. `. |
| 100 | ` # En una SALIDA el destino es None. ` | Comentario que describe ` En una SALIDA el destino es None. `. |
| 102 | ` historial[movimiento.ganado_id].append( ` | Añade el elemento indicado al final de la colección. |
| 103 | ` ( ` | Delimita la estructura de la instrucción de la línea 102. |
| 104 | ` fecha_movimiento, ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 105 | ` movimiento.lote_destino_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 102. |
| 106 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 107 | ` ) ` | Delimita la estructura de la instrucción de la línea 102. |
| 109 | ` def lote_del_animal_en_fecha( ` | Define la función ` lote_del_animal_en_fecha ` con los parámetros ` ganado_id, fecha_gasto `. |
| 110 | ` ganado_id: int, ` | Especifica el valor o tipo de ` ganado_id ` mediante ` int `. |
| 111 | ` fecha_gasto: date, ` | Especifica el valor o tipo de ` fecha_gasto ` mediante ` date `. |
| 112 | ` ): ` | Delimita la estructura de la instrucción de la línea 109. |
| 113 | ` ultimo_lote = None ` | Asigna ` None ` a ` ultimo_lote `. |
| 115 | ` for fecha_mov, destino_id in historial.get( ` | Recorre el resultado de ` historial.get ` y asigna cada elemento a ` (fecha_mov, destino_id) `. |
| 116 | ` ganado_id, [] ` | Aporta un valor o parte de la instrucción iniciada en la línea 115. |
| 117 | ` ): ` | Delimita la estructura de la instrucción de la línea 115. |
| 118 | ` if fecha_mov > fecha_gasto: ` | Ejecuta esta rama si se cumple ` fecha_mov > fecha_gasto `. |
| 119 | ` break ` | Termina el bucle actual. |
| 121 | ` ultimo_lote = destino_id ` | Asigna ` destino_id ` a ` ultimo_lote `. |
| 123 | ` return ultimo_lote ` | Devuelve ` ultimo_lote ` al llamador. |
| 125 | ` # Clasificar cada distribución una sola vez. ` | Comentario que describe ` Clasificar cada distribución una sola vez. `. |
| 127 | ` for distribucion in distribuciones: ` | Recorre ` distribuciones ` y asigna cada elemento a ` distribucion `. |
| 129 | ` monto = distribucion.monto_asignado ` | Asigna ` distribucion.monto_asignado ` a ` monto `. |
| 131 | ` # 1. Destino explícito: lote. ` | Comentario que describe ` 1. Destino explícito: lote. `. |
| 132 | ` if distribucion.lote_id is not None: ` | Ejecuta esta rama si se cumple ` distribucion.lote_id is not None `. |
| 134 | ` if distribucion.lote_id == lote_id: ` | Ejecuta esta rama si se cumple ` distribucion.lote_id == lote_id `. |
| 135 | ` directos += monto ` | Actualiza ` directos ` usando su valor anterior y ` monto `. |
| 137 | ` continue ` | Salta a la siguiente iteración. |
| 139 | ` # 2. Destino: animal específico. ` | Comentario que describe ` 2. Destino: animal específico. `. |
| 140 | ` if distribucion.ganado_id is None: ` | Ejecuta esta rama si se cumple ` distribucion.ganado_id is None `. |
| 141 | ` continue ` | Salta a la siguiente iteración. |
| 143 | ` fecha_gasto = ( ` | Asigna ` distribucion.gasto.fecha_gasto ` a ` fecha_gasto `. |
| 144 | ` distribucion.gasto.fecha_gasto ` | Aporta un valor o parte de la instrucción iniciada en la línea 143. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 143. |
| 147 | ` lote_historico = lote_del_animal_en_fecha( ` | Asigna el resultado de ` lote_del_animal_en_fecha ` a ` lote_historico `. |
| 148 | ` distribucion.ganado_id, ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 149 | ` fecha_gasto, ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 150 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 152 | ` if lote_historico == lote_id: ` | Ejecuta esta rama si se cumple ` lote_historico == lote_id `. |
| 153 | ` por_animal += monto ` | Actualiza ` por_animal ` usando su valor anterior y ` monto `. |
| 155 | ` return CostosLoteV2( ` | Devuelve el resultado de ` CostosLoteV2 ` al llamador. |
| 156 | ` directos=directos, ` | Asigna o pasa ` directos ` al nombre ` directos `. |
| 157 | ` por_animal=por_animal, ` | Asigna o pasa ` por_animal ` al nombre ` por_animal `. |
| 158 | ` ) ` | Delimita la estructura de la instrucción de la línea 155. |
