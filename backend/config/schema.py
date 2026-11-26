from finanzas.gastos_lote_graphql_v2 import (


    ConsultasGastosLoteV2,


    MutacionesGastosLoteV2,


)


























from ganado.conversion_graphql_v2 import ConsultasConversionV2








from ganado.tratamientos_graphql_v2 import (


    ConsultasTratamientosV2,


    MutacionesTratamientosV2,


)











from finanzas.graphql import (


    ConsultasFinanzas,


    MutacionesFinanzas,


)


from alimentacion.graphql_v2 import (


    ConsultasAlimentacionV2,


    MutacionesAlimentacionV2,


)





from ganado.mortalidad_graphql_v2 import (


    ConsultasMortalidadV2,


    MutacionesMortalidadV2,


)


from ganado.graphql_pesos_v2 import (


    ConsultasPesosV2,


    MutacionesPesosV2,


)


from ganado.graphql_masivo import MutacionesGanadoMasivo


from datetime import date, datetime


from typing import List


from django.core.exceptions import ValidationError as DjangoValidationError





from logistica.estado_transporte_services import (


    cambiar_estado_transporte as servicio_cambiar_estado_transporte,


)


from finanzas.graphql_gastos import (


    ConsultasGastos,


    MutacionesGastos,


)


import strawberry


from logistica.asignacion_services import (


    listar_ganado_asignado as servicio_listar_ganado_asignado,


    asignar_ganado_transporte as servicio_asignar_ganado_transporte,


)


from logistica.services import (


    listar_rutas as servicio_listar_rutas,


    registrar_ruta as servicio_registrar_ruta,


    actualizar_ruta as servicio_actualizar_ruta,


)


from logistica.models import Ruta, Transporte


from logistica.transporte_services import (


    listar_transportes as servicio_listar_transportes,


    registrar_transporte as servicio_registrar_transporte,


)


from logistica.costos_services import (


    listar_costos_transporte as servicio_listar_costos_transporte,


    registrar_costo_transporte as servicio_registrar_costo_transporte,


    calcular_total_costos as servicio_calcular_total_costos,


)





from logistica.costos_services import (


    editar_costo_transporte as servicio_editar_costo_transporte,


    eliminar_costo_transporte as servicio_eliminar_costo_transporte,


)

















from datetime import date as FechaIngreso


from decimal import Decimal as DecimalIngreso


from django.core.exceptions import ValidationError as ErrorIngreso


from django.utils import timezone as zonaIngreso





from finanzas.models import (


    IngresoAdicionalLote as ModeloIngresoAdicional,


)


from ganado.models import Lote as ModeloLoteIngreso





from django.core.exceptions import ValidationError


from django.db.models import Count


from strawberry.types import Info





from autenticacion.permissions import verificar_administrador


from comercial.models import SolicitudCompra, Venta


from comercial.services import registrar_solicitud_publica


from finanzas.graphql_reportes import ConsultasReportesGastos


from comercial.models import DetalleSolicitud


from comercial.services import (


    registrar_solicitud_administrativa,


    actualizar_estado_solicitud,


)





from comercial.models import Reserva, DetalleReserva


from comercial.reservas_services import (


    registrar_reserva,


    cancelar_reserva,


)





from comercial.aprobacion_services import (


    aprobar_solicitud_compra as servicio_aprobar_solicitud,


)














from ganado.cabezas_lote_graphql_v2 import (


    ConsultasCabezasLoteV2,


    MutacionesCabezasLoteV2,


    confirmar_venta_cabezas,


    cancelar_venta_cabezas,


)





from ganado.models import MovimientoCabezasLote





from ganado.cabezas_lote_graphql_v2 import (





    MutacionesCabezasLoteV2,


    confirmar_venta_cabezas,


    cancelar_venta_cabezas,


)


from comercial.models import DetalleVenta





from comercial.ventas_lotes_services import (


    registrar_venta_lote_pendiente as servicio_registrar_venta_lote,


)





from comercial.ventas_services import (


    registrar_venta_reservada as servicio_registrar_venta_reservada,


    registrar_venta_pendiente as servicio_registrar_venta,


    confirmar_venta as servicio_confirmar_venta,


    cancelar_venta_pendiente as servicio_cancelar_venta,


)


from comercial.historial_venta_cabezas_graphql_v2 import (


    ConsultasHistorialVentaCabezasV2,


)


from compradores.models import Comprador


from compradores.services import (


    registrar_comprador_administrativo,


    editar_comprador,


)








from ganado.models import (


    Ganado,


    Lote,


    Raza,


    MovimientoLote,


)





from ganado.services import (


    registrar_ganado,


    ingresar_ganado_lote,


    trasladar_ganado_lote,


    retirar_ganado_lote,


    registrar_lote,


    editar_lote,
    archivar_lote,


)








# ==========================================


# TIPOS GRAPHQL


# ==========================================





@strawberry.type


class GanadoType:


    id: strawberry.ID


    codigo: str


    nombre_identificador: str


    raza: str


    sexo: str


    precio: str








@strawberry.type


class GanadoAdministrativoType:


    id: strawberry.ID


    codigo: str


    nombre_identificador: str


    raza: str


    sexo: str


    fecha_nacimiento: date | None


    precio: str


    estado: str


    publicado: bool


    lote_actual: str | None


    fecha_registro: datetime








@strawberry.type


class EstadisticasDashboard:


    ganado_registrado: int


    solicitudes_pendientes: int


    ventas_realizadas: int


    lotes_registrados: int








@strawberry.type


class RazaAdministrativaType:


    id: strawberry.ID


    nombre: str


    descripcion: str








@strawberry.type


class LoteActivoType:


    id: strawberry.ID


    codigo: str


    nombre: str


    descripcion: str








# ==========================================


# COMPRADORES ADMINISTRATIVOS





@strawberry.type


class CompradorAdministrativoType:


    id: strawberry.ID


    nombres: str


    apellidos: str


    ci_nit: str | None


    telefono: str


    email: str


    direccion: str


    estado: str


    fecha_registro: datetime








# ==========================================


# GESTION ADMINISTRATIVA DE LOTES


# ==========================================








@strawberry.type


class LoteAdministrativoType:
    archivado_en: datetime | None = None


    id: strawberry.ID


    codigo: str


    nombre: str


    descripcion: str


    estado: str


    total_animales: int


    fecha_creacion: datetime





    cantidad_inicial: int = 0
    machos_iniciales: int = 0
    hembras_iniciales: int = 0


    fecha_inicio: date | None = None











@strawberry.type


class DetalleLoteAdministrativoType:


    lote: LoteAdministrativoType


    animales: List[GanadoAdministrativoType]








# ==========================================


# MOVIMIENTOS DEL GANADO


# ==========================================





@strawberry.type


class AnimalSolicitadoType:


    id: strawberry.ID


    codigo: str


    nombre_identificador: str


    raza: str


    sexo: str


    precio: str


    estado: str








@strawberry.type


class SolicitudAdministrativaType:


    id: strawberry.ID


    comprador: CompradorAdministrativoType


    fecha: datetime


    estado: str


    observacion: str


    total_animales: int








@strawberry.type


class DetalleSolicitudAdministrativaType:


    solicitud: SolicitudAdministrativaType


    animales: List[AnimalSolicitadoType]








# ==========================================


# RESERVAS ADMINISTRATIVAS


# ==========================================





@strawberry.type


class ReservaAdministrativaType:


    id: strawberry.ID


    comprador: CompradorAdministrativoType


    fecha_reserva: datetime


    fecha_vencimiento: datetime


    estado: str


    observacion: str


    total_animales: int








@strawberry.type


class DetalleReservaAdministrativaType:


    reserva: ReservaAdministrativaType


    animales: List[GanadoAdministrativoType]








# ==========================================


# BOVIMEC - VENTAS ADMINISTRATIVAS


# ==========================================





@strawberry.type


class VentaAdministrativaType:


    id: strawberry.ID


    numero_venta: str


    comprador: CompradorAdministrativoType


    fecha: datetime


    total: str


    estado: str


    observacion: str


    total_animales: int








@strawberry.type


class AnimalVendidoType:


    id: strawberry.ID


    codigo: str


    nombre_identificador: str


    raza: str


    precio_venta: str


    estado: str








@strawberry.type


class DetalleVentaAdministrativaType:


    venta: VentaAdministrativaType


    animales: List[AnimalVendidoType]








@strawberry.type


class MovimientoLoteType:


    id: strawberry.ID


    tipo_movimiento: str


    lote_origen: str | None


    lote_destino: str | None


    fecha_movimiento: datetime


    motivo: str


    usuario: str








@strawberry.type


class DetalleGanadoAdministrativoType:


    animal: GanadoAdministrativoType


    movimientos: List[MovimientoLoteType]








# ==========================================


# FUNCIONES AUXILIARES


# ==========================================





def convertir_ganado_publico(


    animal: Ganado,


) -> GanadoType:





    return GanadoType(


        id=str(animal.pk),


        codigo=animal.codigo,


        nombre_identificador=animal.nombre_identificador,


        raza=animal.raza.nombre,


        sexo=animal.sexo,


        precio=str(animal.precio),


    )








def convertir_ganado_administrativo(


    animal: Ganado,


) -> GanadoAdministrativoType:





    return GanadoAdministrativoType(


        id=str(animal.pk),


        codigo=animal.codigo,


        nombre_identificador=animal.nombre_identificador,


        raza=animal.raza.nombre,


        sexo=animal.sexo,


        fecha_nacimiento=animal.fecha_nacimiento,


        precio=str(animal.precio),


        estado=animal.estado,


        publicado=animal.publicado,


        lote_actual=(


            str(animal.lote_actual)


            if animal.lote_actual_id is not None


            else None


        ),


        fecha_registro=animal.fecha_registro,


    )








def convertir_comprador_administrativo(


    comprador: Comprador,


) -> CompradorAdministrativoType:





    return CompradorAdministrativoType(


        id=str(comprador.pk),


        nombres=comprador.nombres,


        apellidos=comprador.apellidos,


        ci_nit=comprador.ci_nit,


        telefono=comprador.telefono,


        email=comprador.email or "",


        direccion=comprador.direccion or "",


        estado=comprador.estado,


        fecha_registro=comprador.fecha_registro,


    )








def convertir_solicitud_administrativa(


    solicitud: SolicitudCompra,


) -> SolicitudAdministrativaType:





    return SolicitudAdministrativaType(


        id=str(solicitud.pk),


        comprador=convertir_comprador_administrativo(


            solicitud.comprador


        ),


        fecha=solicitud.fecha,


        estado=solicitud.estado,


        observacion=solicitud.observacion or "",


        total_animales=solicitud.detalles.count(),


    )








def convertir_animal_solicitado(


    detalle: DetalleSolicitud,


) -> AnimalSolicitadoType:





    animal = detalle.ganado





    return AnimalSolicitadoType(


        id=str(animal.pk),


        codigo=animal.codigo,


        nombre_identificador=animal.nombre_identificador,


        raza=animal.raza.nombre,


        sexo=animal.sexo,


        precio=str(animal.precio),


        estado=animal.estado,


    )








def convertir_reserva_administrativa(


    reserva: Reserva,


) -> ReservaAdministrativaType:





    return ReservaAdministrativaType(


        id=str(reserva.pk),


        comprador=convertir_comprador_administrativo(


            reserva.comprador_efectivo


        ),


        fecha_reserva=reserva.fecha_reserva,


        fecha_vencimiento=reserva.fecha_vencimiento,


        estado=reserva.estado,


        observacion=reserva.observacion or "",


        total_animales=reserva.detalles.count(),


    )








def convertir_venta_administrativa(


    venta: Venta,


) -> VentaAdministrativaType:





    movimiento_cabezas = (


        MovimientoCabezasLote.objects


        .filter(


            venta_id=venta.pk,


            tipo="VENTA",


        )


        .first()


    )





    return VentaAdministrativaType(


        id=str(venta.pk),


        numero_venta=venta.numero_venta,


        comprador=convertir_comprador_administrativo(


            venta.comprador_efectivo


        ),


        fecha=venta.fecha,


        total=str(venta.total),


        estado=venta.estado,


        observacion=venta.observacion or "",


        total_animales=(


            movimiento_cabezas.cantidad


            if movimiento_cabezas is not None


            else venta.detalles.count()


        ),


    )








def convertir_animal_vendido(


    detalle: DetalleVenta,


) -> AnimalVendidoType:





    animal = detalle.ganado





    return AnimalVendidoType(


        id=str(animal.pk),


        codigo=animal.codigo,


        nombre_identificador=animal.nombre_identificador,


        raza=animal.raza.nombre,


        precio_venta=str(detalle.precio_venta),


        estado=animal.estado,


    )








def convertir_movimiento(


    movimiento: MovimientoLote,


) -> MovimientoLoteType:





    return MovimientoLoteType(


        id=str(movimiento.pk),


        tipo_movimiento=movimiento.tipo_movimiento,


        lote_origen=(


            str(movimiento.lote_origen)


            if movimiento.lote_origen_id is not None


            else None


        ),


        lote_destino=(


            str(movimiento.lote_destino)


            if movimiento.lote_destino_id is not None


            else None


        ),


        fecha_movimiento=movimiento.fecha_movimiento,


        motivo=movimiento.motivo,


        usuario=(


            movimiento.usuario.get_username()


            if movimiento.usuario_id is not None


            else "Sin usuario"


        ),


    )





# ==========================================


# TIPOS GRAPHQL DE LOGISTICA


# ==========================================





@strawberry.type


class RutaLogisticaType:


    id: strawberry.ID


    origen: str


    destino: str


    distancia_km: str


    estado: str








@strawberry.type


class RutaLogisticaResultado:


    exito: bool


    mensaje: str


    ruta: RutaLogisticaType | None








def convertir_ruta_logistica(ruta):


    return RutaLogisticaType(


        id=strawberry.ID(str(ruta.pk)),


        origen=ruta.origen,


        destino=ruta.destino,


        distancia_km=str(ruta.distancia_km),


        estado=ruta.estado,


    )


# ==========================================


# TIPOS GRAPHQL DE TRANSPORTES


# ==========================================





@strawberry.type


class TransporteLogisticaType:


    id: strawberry.ID


    ruta: RutaLogisticaType


    fecha: str


    conductor: str


    transportista: str


    estado: str








@strawberry.type


class TransporteLogisticaResultado:


    exito: bool


    mensaje: str


    transporte: TransporteLogisticaType | None








def convertir_transporte_logistica(transporte):


    return TransporteLogisticaType(


        id=strawberry.ID(str(transporte.pk)),


        ruta=convertir_ruta_logistica(transporte.ruta),


        fecha=transporte.fecha.isoformat(),


        conductor=transporte.conductor,


        transportista=transporte.transportista,


        estado=transporte.estado,


    )


# ==========================================


# TIPOS GRAPHQL DE ASIGNACION DE GANADO


# ==========================================





@strawberry.type


class GanadoAsignadoTransporteType:


    id: strawberry.ID


    transporte_id: strawberry.ID


    ganado_id: strawberry.ID








@strawberry.type


class AsignacionGanadoResultado:


    exito: bool


    mensaje: str


    asignacion: GanadoAsignadoTransporteType | None








def convertir_asignacion_ganado(asignacion):


    return GanadoAsignadoTransporteType(


        id=strawberry.ID(str(asignacion.pk)),


        transporte_id=strawberry.ID(str(asignacion.transporte_id)),


        ganado_id=strawberry.ID(str(asignacion.ganado_id)),


    )








# ==========================================


# CONSULTAS GRAPHQL


# ==========================================





# ==========================================


# LOGISTICA - COSTOS DE TRANSPORTE


# ==========================================





@strawberry.type


class CostoTransporteType:


    id: strawberry.ID


    transporte_id: strawberry.ID


    tipo_costo: str


    descripcion: str


    monto: str








@strawberry.type


class CostoTransporteResultado:


    exito: bool


    mensaje: str


    costo: CostoTransporteType | None








def convertir_costo_transporte(costo):


    return CostoTransporteType(


        id=strawberry.ID(str(costo.pk)),


        transporte_id=strawberry.ID(str(costo.transporte_id)),


        tipo_costo=costo.tipo_costo,


        descripcion=costo.descripcion or "",


        monto=str(costo.monto),


    )


from ganado.reportes_graphql_v2 import ConsultasReportesV2
from ganado.informe_control_graphql_v2 import ConsultasInformeControlLoteV2


from comercial.cobros_lote_graphql_v2 import (


    ConsultasCobrosLoteV2,


    MutacionesCobrosLoteV2,


)


from comercial.cobros_entregas_cabezas_graphql_v2 import (


    ConsultasCobrosEntregasCabezasV2,


    MutacionesCobrosEntregasCabezasV2,


)


from finanzas.balance_lote_graphql_v2 import ConsultasBalanceLoteV2
from finanzas.compras_cabezas_mensuales_graphql_v2 import ConsultasComprasCabezasMensualesV2

from finanzas.valoracion_cabezas_graphql_v2 import ConsultasValoracionCabezasV2





from comercial.ventas_lote_graphql_v2 import ConsultasVentasLoteV2





# ==================================================


# BOVIMEC-V2 | GRAPHQL DE INGRESOS ADICIONALES


# ==================================================





@strawberry.type


class IngresoAdicionalLoteTipoV2:


    id: strawberry.ID


    categoria: str


    concepto: str


    cantidad: str


    unidad: str


    precio_unitario: str


    total: str


    fecha: FechaIngreso


    observacion: str








@strawberry.input


class NuevoIngresoAdicionalLoteV2Input:


    lote_id: strawberry.ID


    categoria: str


    concepto: str


    cantidad: str


    unidad: str


    precio_unitario: str


    fecha: FechaIngreso


    observacion: str = ""








@strawberry.type


class ResultadoIngresoAdicionalLoteV2:


    exito: bool


    mensaje: str


    ingreso_id: strawberry.ID | None = None








def _verificar_admin_ingresos(info: strawberry.Info):


    contexto = info.context





    if isinstance(contexto, dict):


        peticion = contexto.get("request")


    else:


        peticion = getattr(


            contexto,


            "request",


            contexto,


        )





    usuario = getattr(peticion, "user", None)





    if (


        usuario is None


        or not getattr(


            usuario, "is_authenticated", False


        )


        or not getattr(usuario, "is_active", False)


        or not (


            getattr(usuario, "is_staff", False)


            or getattr(


                usuario, "is_superuser", False


            )


        )


    ):


        raise PermissionError(


            "Se requiere sesión administrativa."


        )








def _convertir_ingreso_tipo(


    ingreso: ModeloIngresoAdicional,


) -> IngresoAdicionalLoteTipoV2:


    return IngresoAdicionalLoteTipoV2(


        id=str(ingreso.pk),


        categoria=ingreso.categoria,


        concepto=ingreso.concepto,


        cantidad=str(ingreso.cantidad),


        unidad=ingreso.unidad,


        precio_unitario=str(


            ingreso.precio_unitario


        ),


        total=str(ingreso.total),


        fecha=ingreso.fecha,


        observacion=ingreso.observacion or "",


    )





# ==================================================


# BOVIMEC-V2 | PESAJE GRUPAL GRAPHQL


# ==================================================





from datetime import date as FechaPesajeGrupal





from decimal import (


    Decimal as DecimalPesajeGrupal,


    InvalidOperation as ErrorDecimalPesaje,


)





from django.core.exceptions import (


    ValidationError as ErrorValidacionPesaje,


)





from django.db import transaction as TransaccionPesaje


from django.utils import timezone as ZonaPesaje





from ganado.models import (


    Lote as LotePesajeGrupal,


    PesajeGrupalLote,


)








@strawberry.type


class PesajeGrupalLoteV2Tipo:


    id: strawberry.ID


    cantidad_bovinos: int


    peso_promedio_kg: str


    fecha_pesaje: FechaPesajeGrupal


    observacion: str








@strawberry.type


class RegistrarPesajeGrupalLoteV2Resultado:


    exito: bool


    mensaje: str


    pesaje_id: strawberry.ID | None = None








def convertir_pesaje_grupal_lote_v2(


    registro: PesajeGrupalLote,


) -> PesajeGrupalLoteV2Tipo:


    return PesajeGrupalLoteV2Tipo(


        id=str(registro.pk),


        cantidad_bovinos=registro.cantidad_bovinos,


        peso_promedio_kg=str(registro.peso_promedio_kg),


        fecha_pesaje=registro.fecha_pesaje,


        observacion=registro.observacion,


    )





# ==============================================


# TRATAMIENTOS V2 - TIPOS GRAPHQL


# ==============================================





from datetime import (


    date as FechaTratamientoV2,


    time as HoraTratamientoV2,


)





from decimal import (


    Decimal as DecimalTratamientoV2,


)





from django.core.exceptions import (


    ValidationError as ErrorTratamientoV2,


)





from ganado.models import (


    Lote,


    TratamientoLote,


)





import re








@strawberry.type


class TratamientoLoteV2Tipo:


    id: strawberry.ID


    fecha: FechaTratamientoV2


    tipo: str


    medicamento: str


    dosis: str


    unidad: str


    via: str


    duracion_dias: int


    hora: str


    observacion: str








@strawberry.type


class ResultadoTratamientoLoteV2:


    exito: bool


    mensaje: str


    tratamiento_id: strawberry.ID | None = None





# ============================================


# CONVERSION ALIMENTICIA V2 - GRAPHQL


# ============================================





from datetime import date as FechaConversionV2


from decimal import (


    Decimal as DecimalConversionV2,


    InvalidOperation as DecimalInvalidoConversionV2,


)





from django.core.exceptions import (


    ValidationError as ErrorConversionV2,


)





from django.db import (


    transaction as TransaccionConversionV2,


    IntegrityError as ErrorIntegridadConversionV2,


)





from django.utils import timezone as ZonaConversionV2





from ganado.models import ConversionAlimenticiaLote





import re








@strawberry.type


class ConversionLoteV2Tipo:


    id: strawberry.ID


    fecha_inicio: FechaConversionV2


    fecha_fin: FechaConversionV2


    cantidad_bovinos: int


    peso_inicial_kg: str


    peso_final_kg: str


    alimento_consumido_kg: str


    conversion_alimenticia: str


    observacion: str








@strawberry.type


class ResultadoConversionLoteV2:


    exito: bool


    mensaje: str


    registro_id: strawberry.ID | None = None








def convertir_conversion_lote_v2(


    registro: ConversionAlimenticiaLote,


) -> ConversionLoteV2Tipo:





    return ConversionLoteV2Tipo(


        id=strawberry.ID(str(registro.pk)),


        fecha_inicio=registro.fecha_inicio,


        fecha_fin=registro.fecha_fin,


        cantidad_bovinos=registro.cantidad_bovinos,


        peso_inicial_kg=str(registro.peso_inicial_kg),


        peso_final_kg=str(registro.peso_final_kg),


        alimento_consumido_kg=str(


            registro.alimento_consumido_kg


        ),


        conversion_alimenticia=str(registro.indice_conversion),


        observacion=registro.observacion,


    )





# ============================================


# BOVIMEC-V2


# ESTADO DEL GANADO POR LOTE


# ============================================





@strawberry.type


class EstadoGanadoLoteV2Tipo:


    cantidad_inicial: int | None


    fichas_actuales: int


    fichas_disponibles: int


    fichas_reservadas: int


    ingresos_registrados: int


    traslados_entrada: int


    traslados_salida: int


    salidas_registradas: int


    bajas_registradas: int


    inventario_conciliado: bool





@strawberry.type


class Query(


    ConsultasComprasCabezasMensualesV2,
  ConsultasHistorialVentaCabezasV2,


    ConsultasCobrosEntregasCabezasV2,


    ConsultasVentasLoteV2,


    ConsultasBalanceLoteV2,

    ConsultasValoracionCabezasV2,


    ConsultasCobrosLoteV2,


    ConsultasGastosLoteV2,


    ConsultasReportesV2,
    ConsultasInformeControlLoteV2,


    ConsultasCabezasLoteV2,


    ConsultasFinanzas,


    ConsultasGastos,


    ConsultasReportesGastos,


    ConsultasPesosV2,


    ConsultasAlimentacionV2,


    ConsultasMortalidadV2,


    ConsultasTratamientosV2,


    ConsultasConversionV2,


):





    # ============================================


    # ESTADO REAL DE FICHAS Y MOVIMIENTOS


    # ============================================





    @strawberry.field


    def estado_ganado_lote_v2(


        self,


        info: strawberry.Info,


        lote_id: strawberry.ID,


    ) -> EstadoGanadoLoteV2Tipo:





        verificar_administrador(info)





        from ganado.models import (


            Lote,


            Ganado,


            MovimientoLote,


            BajaGanado,


        )





        if not str(lote_id).isdigit():


            raise ValueError(


                "Identificador de lote inválido."


            )





        lote = Lote.objects.get(


            pk=int(str(lote_id))


        )





        # Bovinos identificados actualmente.


        # No incluye los vendidos retirados


        # del lote ni los trasladados fuera.


        fichas = Ganado.objects.filter(


            lote_actual_id=lote.pk


        ).exclude(


            estado__in=[


                "VENDIDO",


                "BAJA",


                "FALLECIDO",


            ]


        )





        # Historial de movimientos.


        # Son eventos registrados, NO cabezas


        # adicionales al inventario inicial.


        movimientos = MovimientoLote.objects





        ingresos = movimientos.filter(


            lote_destino_id=lote.pk,


            tipo_movimiento="INGRESO",


        ).count()





        traslados_entrada = movimientos.filter(


            lote_destino_id=lote.pk,


            tipo_movimiento="TRASLADO",


        ).count()





        traslados_salida = movimientos.filter(


            lote_origen_id=lote.pk,


            tipo_movimiento="TRASLADO",


        ).count()





        salidas = movimientos.filter(


            lote_origen_id=lote.pk,


            tipo_movimiento="SALIDA",


        ).count()





        bajas = BajaGanado.objects.filter(


            lote_id=lote.pk


        ).count()





        cantidad_inicial = lote.cantidad_inicial





        return EstadoGanadoLoteV2Tipo(


            cantidad_inicial=cantidad_inicial,


            fichas_actuales=fichas.count(),


            fichas_disponibles=fichas.filter(


                estado="DISPONIBLE"


            ).count(),


            fichas_reservadas=fichas.filter(


                estado="RESERVADO"


            ).count(),


            ingresos_registrados=ingresos,


            traslados_entrada=traslados_entrada,


            traslados_salida=traslados_salida,


            salidas_registradas=salidas,


            bajas_registradas=bajas,


            inventario_conciliado=False,


        )





    # ======================================


    # CONSULTAR CONVERSIONES DEL LOTE


    # ======================================





    @strawberry.field


    def conversiones_lote_v2(


        self,


        info: strawberry.Info,


        lote_id: strawberry.ID,


    ) -> list[ConversionLoteV2Tipo]:





        verificar_administrador(info)





        if not str(lote_id).isdigit():


            raise ValueError(


                "El ID del lote no es válido."


            )





        registros = (


            ConversionAlimenticiaLote.objects


            .filter(lote_id=int(str(lote_id)))


        )





        return [


            convertir_conversion_lote_v2(registro)


            for registro in registros


        ]





    # ==========================================


    # CONSULTAR TRATAMIENTOS POR LOTE


    # ==========================================





    @strawberry.field


    def tratamientos_lote_v2(


        self,


        info: strawberry.Info,


        lote_id: strawberry.ID,


    ) -> list[TratamientoLoteV2Tipo]:





        verificar_administrador(info)





        if not str(lote_id).isdigit():


            raise ValueError(


                "ID de lote inválido"


            )





        registros = (


            TratamientoLote.objects


            .filter(lote_id=int(str(lote_id)))


        )





        return [


            TratamientoLoteV2Tipo(


                id=strawberry.ID(str(t.pk)),


                fecha=t.fecha,


                tipo=t.tipo,


                medicamento=t.medicamento,


                dosis=str(t.dosis),


                unidad=t.unidad,


                via=t.via,


                duracion_dias=t.duracion_dias,


                hora=t.hora.strftime("%H:%M"),


                observacion=t.observacion,


            )


            for t in registros


        ]





    @strawberry.field


    def pesajes_grupales_lote_v2(


        self,


        info: strawberry.Info,


        lote_id: strawberry.ID,


    ) -> list[PesajeGrupalLoteV2Tipo]:





        verificar_administrador(info)





        if not str(lote_id).isdigit():


            raise ValueError(


                "El ID del lote no es válido."


            )





        registros = (


            PesajeGrupalLote.objects


            .filter(lote_id=int(str(lote_id)))


        )





        return [


            convertir_pesaje_grupal_lote_v2(registro)


            for registro in registros


        ]





    @strawberry.field


    def ingresos_adicionales_lote_v2(


        self,


        info: strawberry.Info,


        lote_id: strawberry.ID,


        fecha_inicio: FechaIngreso,


        fecha_fin: FechaIngreso,


    ) -> list[IngresoAdicionalLoteTipoV2]:





        _verificar_admin_ingresos(info)





        if fecha_inicio > fecha_fin:


            raise ValueError(


                "El rango de fechas no es válido."


            )





        if not str(lote_id).isdigit():


            raise ValueError(


                "El ID del lote no es válido."


            )





        if not ModeloLoteIngreso.objects.filter(


            pk=int(str(lote_id))


        ).exists():


            raise ValueError(


                "El lote no existe."


            )





        ingresos = (


            ModeloIngresoAdicional.objects


            .filter(


                lote_id=int(str(lote_id)),


                fecha__gte=fecha_inicio,


                fecha__lte=fecha_fin,


            )


            .order_by("-fecha", "-id")


        )





        return [


            _convertir_ingreso_tipo(ingreso)


            for ingreso in ingresos


        ]





    # TOTAL DE GASTOS CALCULADO, NO ALMACENADO


    @strawberry.field


    def total_costos_transporte(


        self, info: Info, transporte_id: strawberry.ID


    ) -> str:


        verificar_administrador(info)


        return str(servicio_calcular_total_costos(transporte_id))








    # LISTAR COSTOS DE UN TRANSPORTE


    @strawberry.field


    def costos_transporte(


        self, info: Info, transporte_id: strawberry.ID


    ) -> List[CostoTransporteType]:


        verificar_administrador(info)


        return [


            convertir_costo_transporte(costo)


            for costo in servicio_listar_costos_transporte(transporte_id)


        ]





    # ======================================


    # LOGISTICA - CONSULTAR RUTAS


    # ======================================





    @strawberry.field


    def rutas(self, info: Info) -> List[RutaLogisticaType]:


        verificar_administrador(info)


        return [


            convertir_ruta_logistica(ruta)


            for ruta in servicio_listar_rutas()


        ]





    # ======================================


    # LOGISTICA - CONSULTAR TRANSPORTES


    # ======================================





    @strawberry.field


    def transportes(self, info: Info) -> List[TransporteLogisticaType]:


        verificar_administrador(info)


        return [


            convertir_transporte_logistica(transporte)


            for transporte in servicio_listar_transportes()


        ]





    # ======================================


    # LOGISTICA - GANADO ASIGNADO


    # ======================================





    @strawberry.field


    def ganado_asignado_transporte(


        self,


        info: Info,


        transporte_id: strawberry.ID,


    ) -> List[GanadoAsignadoTransporteType]:


        verificar_administrador(info)


        return [


            convertir_asignacion_ganado(asignacion)


            for asignacion in servicio_listar_ganado_asignado(transporte_id)


        ]





    # ======================================


    # ESTADO DEL SISTEMA


    # ======================================





    @strawberry.field


    def estado_sistema(self) -> str:


        return "BoviMec API GraphQL funcionando correctamente"





    # ======================================


    # CATALOGO PUBLICO


    # ======================================





    @strawberry.field


    def ganado_disponible(


        self,


    ) -> List[GanadoType]:





        animales = (


            Ganado.objects


            .filter(


                estado="DISPONIBLE",


                publicado=True,


            )


            .select_related("raza")


            .order_by("codigo")


        )





        return [


            convertir_ganado_publico(animal)


            for animal in animales


        ]





    @strawberry.field


    def detalle_ganado(


        self,


        codigo: str,


    ) -> GanadoType | None:





        animal = (


            Ganado.objects


            .filter(


                codigo=codigo,


                estado="DISPONIBLE",


                publicado=True,


            )


            .select_related("raza")


            .first()


        )





        if animal is None:


            return None





        return convertir_ganado_publico(animal)





    # ======================================


    # ADMINISTRADOR ACTUAL


    # ======================================





    @strawberry.field


    def administrador_actual(


        self,


        info: Info,


    ) -> str:





        usuario = verificar_administrador(info)





        return usuario.get_username()





    # ======================================


    # ESTADISTICAS DEL DASHBOARD


    # ======================================





    @strawberry.field


    def estadisticas_dashboard(


        self,


        info: Info,


    ) -> EstadisticasDashboard:





        verificar_administrador(info)





        return EstadisticasDashboard(


            ganado_registrado=Ganado.objects.count(),


            solicitudes_pendientes=(


                SolicitudCompra.objects


                .filter(estado="PENDIENTE")


                .count()


            ),


            ventas_realizadas=(


                Venta.objects


                .filter(estado="CONFIRMADA")


                .count()


            ),


            lotes_registrados=Lote.objects.count(),


        )





    # ======================================


    # LISTADO ADMINISTRATIVO DE GANADO


    # ======================================





    @strawberry.field


    def ganado_administrativo(


        self,


        info: Info,


    ) -> List[GanadoAdministrativoType]:





        verificar_administrador(info)





        animales = (


            Ganado.objects


            .select_related("raza", "lote_actual")


            .order_by("codigo")


        )





        return [


            convertir_ganado_administrativo(animal)


            for animal in animales


        ]





    # ======================================


    # RAZAS ACTIVAS


    # ======================================





    # ======================================


    # COMPRADORES ADMINISTRATIVOS


    # ======================================





    @strawberry.field


    def compradores_administrativos(


        self,


        info: Info,


    ) -> List[CompradorAdministrativoType]:





        verificar_administrador(info)





        compradores = Comprador.objects.order_by(


            "nombres",


            "apellidos",


            "id",


        )





        return [


            convertir_comprador_administrativo(comprador)


            for comprador in compradores


        ]





    @strawberry.field


    def detalle_comprador_administrativo(


        self,


        info: Info,


        comprador_id: int,


    ) -> CompradorAdministrativoType | None:





        verificar_administrador(info)





        comprador = Comprador.objects.filter(


            pk=comprador_id


        ).first()





        if comprador is None:


            return None





        return convertir_comprador_administrativo(


            comprador


        )





    # ======================================


    # RAZAS ACTIVAS


    # ======================================





    # ======================================


    # SOLICITUDES ADMINISTRATIVAS


    # ======================================





    @strawberry.field


    def solicitudes_administrativas(


        self,


        info: Info,


    ) -> List[SolicitudAdministrativaType]:





        verificar_administrador(info)





        solicitudes = (


            SolicitudCompra.objects


            .select_related("comprador")


            .prefetch_related("detalles")


            .order_by("-fecha", "-id")


        )





        return [


            convertir_solicitud_administrativa(s)


            for s in solicitudes


        ]





    @strawberry.field


    def detalle_solicitud_administrativa(


        self,


        info: Info,


        solicitud_id: int,


    ) -> DetalleSolicitudAdministrativaType | None:





        verificar_administrador(info)





        solicitud = (


            SolicitudCompra.objects


            .select_related("comprador")


            .filter(pk=solicitud_id)


            .first()


        )





        if solicitud is None:


            return None





        detalles = (


            DetalleSolicitud.objects


            .filter(solicitud_id=solicitud.pk)


            .select_related("ganado", "ganado__raza")


            .order_by("ganado__codigo")


        )





        return DetalleSolicitudAdministrativaType(


            solicitud=convertir_solicitud_administrativa(


                solicitud


            ),


            animales=[


                convertir_animal_solicitado(d)


                for d in detalles


            ],


        )





    # ======================================


    # LISTAR RESERVAS


    # ======================================





    @strawberry.field


    def reservas_administrativas(


        self,


        info: Info,


    ) -> List[ReservaAdministrativaType]:





        verificar_administrador(info)





        reservas = (


            Reserva.objects


            .select_related("comprador")


            .prefetch_related("detalles")


            .order_by("-fecha_reserva", "-id")


        )





        return [


            convertir_reserva_administrativa(reserva)


            for reserva in reservas


        ]





    # ======================================


    # DETALLE DE RESERVA


    # ======================================





    @strawberry.field


    def detalle_reserva_administrativa(


        self,


        info: Info,


        reserva_id: int,


    ) -> DetalleReservaAdministrativaType | None:





        verificar_administrador(info)





        reserva = (


            Reserva.objects


            .select_related("comprador")


            .filter(pk=reserva_id)


            .first()


        )





        if reserva is None:


            return None





        detalles = (


            DetalleReserva.objects


            .filter(reserva_id=reserva.pk)


            .select_related(


                "ganado",


                "ganado__raza",


                "ganado__lote_actual",


            )


            .order_by("ganado__codigo")


        )





        return DetalleReservaAdministrativaType(


            reserva=convertir_reserva_administrativa(


                reserva


            ),


            animales=[


                convertir_ganado_administrativo(


                    detalle.ganado


                )


                for detalle in detalles


            ],


        )





    # ======================================


    # LISTAR VENTAS


    # ======================================





    @strawberry.field


    def ventas_administrativas(


        self,


        info: Info,


    ) -> List[VentaAdministrativaType]:





        verificar_administrador(info)





        ventas = (


            Venta.objects


            .select_related("comprador")


            .prefetch_related("detalles")


            .order_by("-fecha", "-id")


        )





        return [


            convertir_venta_administrativa(venta)


            for venta in ventas


        ]





    # ======================================


    # DETALLE DE VENTA


    # ======================================





    @strawberry.field


    def detalle_venta_administrativa(


        self,


        info: Info,


        venta_id: int,


    ) -> DetalleVentaAdministrativaType | None:





        verificar_administrador(info)





        venta = (


            Venta.objects


            .select_related("comprador")


            .filter(pk=venta_id)


            .first()


        )





        if venta is None:


            return None





        detalles = (


            DetalleVenta.objects


            .filter(venta_id=venta.pk)


            .select_related(


                "ganado",


                "ganado__raza",


            )


            .order_by("ganado__codigo")


        )





        return DetalleVentaAdministrativaType(


            venta=convertir_venta_administrativa(


                venta


            ),


            animales=[


                convertir_animal_vendido(detalle)


                for detalle in detalles


            ],


        )





    @strawberry.field


    def razas_administrativas(


        self,


        info: Info,


    ) -> List[RazaAdministrativaType]:





        verificar_administrador(info)





        razas = (


            Raza.objects


            .filter(activo=True)


            .order_by("nombre")


        )





        return [


            RazaAdministrativaType(


                id=str(raza.pk),


                nombre=raza.nombre,


                descripcion=raza.descripcion or "",


            )


            for raza in razas


        ]





    # ======================================


    # LOTES ACTIVOS PARA FORMULARIOS


    # ======================================





    @strawberry.field


    def lotes_activos(


        self,


        info: Info,


    ) -> List[LoteActivoType]:





        verificar_administrador(info)





        lotes = (


            Lote.objects


            .filter(estado="ACTIVO")


            .order_by("codigo")


        )





        return [


            LoteActivoType(


                id=str(lote.pk),


                codigo=lote.codigo,


                nombre=lote.nombre,


                descripcion=lote.descripcion or "",


            )


            for lote in lotes


        ]





    # ======================================


    # LISTADO ADMINISTRATIVO DE LOTES


    # ======================================





    @strawberry.field


    def lotes_administrativos(


        self,


        info: Info,


    ) -> List[LoteAdministrativoType]:





        verificar_administrador(info)





        lotes = (


            Lote.objects


            .annotate(


                total_animales=Count("animales")


            )


            .order_by("codigo")


        )





        return [


            LoteAdministrativoType(


                id=str(lote.pk),


                codigo=lote.codigo,


                nombre=lote.nombre,


                descripcion=lote.descripcion or "",


                estado=lote.estado,
                archivado_en=lote.archivado_en,


                total_animales=lote.total_animales,


                fecha_creacion=lote.fecha_creacion,


                cantidad_inicial=lote.cantidad_inicial,
                machos_iniciales=lote.machos_iniciales,
                hembras_iniciales=lote.hembras_iniciales,


                fecha_inicio=lote.fecha_inicio,


            )


            for lote in lotes


        ]





    # ======================================


    # DETALLE DE UN LOTE Y SUS ANIMALES


    # ======================================





    @strawberry.field


    def detalle_lote_administrativo(


        self,





        info: Info,


        lote_id: int,


    ) -> DetalleLoteAdministrativoType | None:





        verificar_administrador(info)





        lote = (


            Lote.objects


            .filter(pk=lote_id)


            .annotate(


                total_animales=Count("animales")


            )


            .first()


        )





        if lote is None:


            return None





        animales = (


            Ganado.objects


            .filter(lote_actual_id=lote.pk)


            .select_related(


                "raza",


                "lote_actual",


            )


            .order_by("codigo")


        )





        lote_detalle = LoteAdministrativoType(


            cantidad_inicial=lote.cantidad_inicial,
            machos_iniciales=lote.machos_iniciales,
            hembras_iniciales=lote.hembras_iniciales,


            fecha_inicio=lote.fecha_inicio,


            id=str(lote.pk),


            codigo=lote.codigo,


            nombre=lote.nombre,


            descripcion=lote.descripcion or "",


            estado=lote.estado,
            archivado_en=lote.archivado_en,


            total_animales=lote.total_animales,


            fecha_creacion=lote.fecha_creacion,


        )





        return DetalleLoteAdministrativoType(


            lote=lote_detalle,


            animales=[


                convertir_ganado_administrativo(animal)


                for animal in animales


            ],


        )





    # ======================================


    # DETALLE DEL GANADO Y SU HISTORIAL


    # ======================================





    @strawberry.field


    def detalle_ganado_administrativo(


        self,


        info: Info,


        ganado_id: int,


    ) -> DetalleGanadoAdministrativoType | None:





        verificar_administrador(info)





        animal = (


            Ganado.objects


            .select_related(


                "raza",


                "lote_actual",


            )


            .filter(pk=ganado_id)


            .first()


        )





        if animal is None:


            return None





        movimientos = (


            MovimientoLote.objects


            .filter(ganado_id=animal.pk)


            .select_related(


                "lote_origen",


                "lote_destino",


                "usuario",


            )


            .order_by(


                "-fecha_movimiento",


                "-id",


            )


        )





        return DetalleGanadoAdministrativoType(


            animal=convertir_ganado_administrativo(animal),


            movimientos=[


                convertir_movimiento(movimiento)


                for movimiento in movimientos


            ],


        )








# ==========================================


# DATOS DE ENTRADA GRAPHQL


# ==========================================





@strawberry.input


class SolicitudCompraInput:


    nombres: str


    apellidos: str


    telefono: str


    ganado_ids: list[int]


    email: str = ""


    direccion: str = ""


    observacion: str = ""








@strawberry.input


class RegistroSolicitudAdministrativaInput:


    comprador_id: int


    ganado_ids: List[int]


    observacion: str = ""








@strawberry.input


class ActualizarEstadoSolicitudInput:


    solicitud_id: int


    estado: str


    observacion: str | None = None








@strawberry.input


class RegistroReservaAdministrativaInput:


    comprador_id: int


    ganado_ids: List[int]


    fecha_vencimiento: datetime


    observacion: str = ""








@strawberry.input


class CancelarReservaAdministrativaInput:


    reserva_id: int


    motivo: str = ""








# ==========================================


# APROBACION DE SOLICITUDES


# ==========================================





@strawberry.input


class AprobarSolicitudCompraInput:


    solicitud_id: int


    fecha_vencimiento: datetime


    observacion: str = ""








# ==========================================


# ENTRADAS PARA VENTAS


# ==========================================





@strawberry.input


class DetalleVentaInput:


    ganado_id: int


    precio_venta: str








@strawberry.input


class RegistrarVentaInput:


    comprador_id: int


    detalles: List[DetalleVentaInput]


    observacion: str = ""








@strawberry.input


class RegistrarVentaReservadaInput:


    reserva_id: int


    detalles: List[DetalleVentaInput]


    observacion: str = ""








@strawberry.input


class RegistrarVentaLoteInput:


    lote_id: int


    comprador_id: int


    ganado_ids: List[int] | None = None


    precio_total_negociado: str | None = None


    observacion: str = ""








@strawberry.input


class CancelarVentaInput:


    venta_id: int


    motivo: str = ""








@strawberry.input


class RegistroGanadoInput:


    codigo: str


    nombre_identificador: str


    raza_id: int


    sexo: str


    precio: str


    fecha_nacimiento: date | None = None


    lote_id: int | None = None


    publicado: bool = False








@strawberry.input


class RegistroCompradorInput:


    nombres: str


    apellidos: str


    telefono: str


    ci_nit: str | None = None


    email: str = ""


    direccion: str = ""


    estado: str = "ACTIVO"








@strawberry.input


class EditarCompradorInput:


    comprador_id: int


    nombres: str


    apellidos: str


    telefono: str


    ci_nit: str | None = None


    email: str = ""


    direccion: str = ""


    estado: str = "ACTIVO"











@strawberry.input


class RegistroLoteInput:


    codigo: str


    nombre: str


    descripcion: str = ""


    estado: str = "ACTIVO"


    cantidad_inicial: int = 0
    machos_iniciales: int = 0
    hembras_iniciales: int = 0


    fecha_inicio: date | None = None








@strawberry.input


class EditarLoteInput:


    lote_id: int


    nombre: str


    descripcion: str


    estado: str
    machos_iniciales: int | None = None
    hembras_iniciales: int | None = None








# ==========================================


# RESULTADOS GRAPHQL


# ==========================================





@strawberry.type


class SolicitudCompraResultado:


    exito: bool


    mensaje: str


    solicitud_id: int | None = None








@strawberry.type


class GestionSolicitudResultado:


    exito: bool


    mensaje: str


    solicitud_id: int | None = None








@strawberry.type


class GestionReservaResultado:


    exito: bool


    mensaje: str


    reserva_id: int | None = None








# ==========================================


# RESULTADO DE GESTION DE VENTAS


# ==========================================





@strawberry.type


class GestionVentaResultado:


    exito: bool


    mensaje: str


    venta_id: int | None = None








@strawberry.type


class RegistroGanadoResultado:


    exito: bool


    mensaje: str


    ganado_id: int | None = None








@strawberry.type


class RegistroLoteResultado:


    exito: bool


    mensaje: str


    lote_id: int | None = None








@strawberry.type


class EditarLoteResultado:


    exito: bool


    mensaje: str


    lote_id: int | None = None








@strawberry.type


class CompradorResultado:


    exito: bool


    mensaje: str


    comprador_id: int | None = None








@strawberry.type


class MovimientoGanadoResultado:


    exito: bool


    mensaje: str


    movimiento_id: int | None = None


    ganado_id: int | None = None








# ==========================================


# MUTACIONES GRAPHQL


# ==========================================


# ==========================================


# RESULTADO CAMBIO ESTADO TRANSPORTE


# ==========================================





from datetime import date as FechaPesoGrupal





@strawberry.type


class ResultadoGuardarPesoGrupalV2:


    exito: bool


    mensaje: str


    pesaje_id: strawberry.ID | None = None





@strawberry.type


class CambioEstadoTransporteResultado:


    exito: bool


    mensaje: str


    transporte_id: strawberry.ID | None


    estado: str | None


@strawberry.type


class Mutation(


    MutacionesCobrosEntregasCabezasV2,


    MutacionesGastosLoteV2,


    MutacionesFinanzas,


    MutacionesGastos,


    MutacionesGanadoMasivo,


    MutacionesPesosV2,


    MutacionesAlimentacionV2,


    MutacionesMortalidadV2,


    MutacionesTratamientosV2,


        MutacionesCabezasLoteV2,


    MutacionesCobrosLoteV2,


):





    # ======================================


    # REGISTRAR CONVERSION ALIMENTICIA


    # ======================================





    @strawberry.mutation


    def registrar_conversion_lote_v2(


        self,


        info: strawberry.Info,


        lote_id: strawberry.ID,


        fecha_inicio: FechaConversionV2,


        fecha_fin: FechaConversionV2,


        cantidad_bovinos: int,


        peso_inicial_kg: str,


        peso_final_kg: str,


        alimento_consumido_kg: str,


        observacion: str = "",


    ) -> ResultadoConversionLoteV2:





        verificar_administrador(info)





        try:


            from ganado.models import Lote





            if not str(lote_id).isdigit():


                raise ValueError(


                    "Identificador de lote inválido."


                )





            lote = Lote.objects.filter(


                pk=int(str(lote_id))


            ).first()

            if lote is None:


                raise ValueError(


                    "El lote no existe."


                )

            lote.validar_disponible()





            if cantidad_bovinos <= 0:


                raise ValueError(


                    "La cantidad de bovinos debe "


                    "ser mayor a cero."


                )





            if fecha_inicio >= fecha_fin:


                raise ValueError(


                    "La fecha final debe ser "


                    "posterior a la inicial."


                )





            if fecha_fin > ZonaConversionV2.localdate():


                raise ValueError(


                    "No puedes registrar un período futuro."


                )





            def convertir_decimal(valor):


                limpio = valor.strip().replace(",", ".")





                if not re.fullmatch(


                    r"\d{1,9}(?:\.\d{1,2})?",


                    limpio,


                ):


                    raise ValueError(


                        "Los valores deben ser positivos "


                        "y tener máximo dos decimales."


                    )





                resultado = DecimalConversionV2(limpio)





                if resultado <= 0:


                    raise ValueError(


                        "Todos los valores deben ser "


                        "mayores a cero."


                    )





                return resultado





            inicial = convertir_decimal(peso_inicial_kg)


            final = convertir_decimal(peso_final_kg)


            alimento = convertir_decimal(


                alimento_consumido_kg


            )





            if final <= inicial:


                raise ValueError(


                    "El peso final debe superar "


                    "el peso inicial."


                )





            registro = ConversionAlimenticiaLote(


                lote_id=int(str(lote_id)),


                fecha_inicio=fecha_inicio,


                fecha_fin=fecha_fin,


                cantidad_bovinos=cantidad_bovinos,


                peso_inicial_kg=inicial,


                peso_final_kg=final,


                alimento_consumido_kg=alimento,


                observacion=observacion.strip()[:1000],


            )





            registro.full_clean()





            with TransaccionConversionV2.atomic():


                registro.save()





            return ResultadoConversionLoteV2(


                exito=True,


                mensaje=(


                    "Conversión alimenticia "


                    "registrada correctamente."


                ),


                registro_id=strawberry.ID(


                    str(registro.pk)


                ),


            )





        except (


            ValueError,


            DecimalInvalidoConversionV2,


            ErrorConversionV2,


            ErrorIntegridadConversionV2,


        ) as error:





            return ResultadoConversionLoteV2(


                exito=False,


                mensaje=str(error),


            )





    # ==========================================


    # REGISTRAR TRATAMIENTO POR LOTE


    # ==========================================





    @strawberry.mutation


    def registrar_tratamiento_lote_v2(


        self,


        info: strawberry.Info,


        lote_id: strawberry.ID,


        tipo: str,


        medicamento: str,


        dosis: str,


        unidad: str,


        via: str,


        duracion_dias: int,


        fecha: FechaTratamientoV2,


        hora: str,


        observacion: str = "",


    ) -> ResultadoTratamientoLoteV2:





        verificar_administrador(info)





        try:


            if not str(lote_id).isdigit():


                raise ValueError(


                    "ID de lote inválido"


                )





            lote = Lote.objects.filter(


                pk=int(str(lote_id))


            ).first()

            if lote is None:


                raise ValueError(


                    "No existe el lote indicado"


                )

            lote.validar_disponible()





            dosis_limpia = (


                dosis.strip().replace(",", ".")


            )





            if not re.fullmatch(


                r"\d{1,8}(?:\.\d{1,2})?",


                dosis_limpia,


            ):


                raise ValueError(


                    "Dosis inválida: máximo dos decimales"


                )





            if not 1 <= duracion_dias <= 365:


                raise ValueError(


                    "La duración debe estar "


                    "entre 1 y 365 días"


                )





            tratamiento = TratamientoLote(


                lote_id=int(str(lote_id)),


                tipo=tipo,


                medicamento=medicamento.strip(),


                dosis=DecimalTratamientoV2(


                    dosis_limpia


                ),


                unidad=unidad,


                via=via,


                duracion_dias=duracion_dias,


                fecha=fecha,


                hora=HoraTratamientoV2.fromisoformat(


                    hora


                ),


                observacion=observacion.strip()[:1000],


            )





            tratamiento.full_clean()


            tratamiento.save()





            return ResultadoTratamientoLoteV2(


                exito=True,


                mensaje=(


                    "Tratamiento registrado correctamente"


                ),


                tratamiento_id=strawberry.ID(


                    str(tratamiento.pk)


                ),


            )





        except (


            ValueError,


            ErrorTratamientoV2,


        ) as error:


            return ResultadoTratamientoLoteV2(


                exito=False,


                mensaje=str(error),


            )





    # =========================================


    # CONTROL - REGISTRAR PESAJE GRUPAL


    # =========================================





    @strawberry.mutation


    def registrar_pesaje_grupal_lote_v2(


        self,


        info: strawberry.Info,


        lote_id: strawberry.ID,


        cantidad_bovinos: int,


        peso_promedio_kg: str,


        fecha_pesaje: FechaPesoGrupal,


        observacion: str = "",


    ) -> ResultadoGuardarPesoGrupalV2:





        verificar_administrador(info)





        from decimal import Decimal, InvalidOperation


        from django.core.exceptions import ValidationError


        from django.utils import timezone


        from ganado.models import Lote, PesajeGrupalLote


        import re





        try:


            if not str(lote_id).isdigit():


                raise ValueError(


                    "El identificador del lote no es válido."


                )





            if cantidad_bovinos <= 0:


                raise ValueError(


                    "La cantidad de bovinos debe ser positiva."


                )





            texto_peso = peso_promedio_kg.strip()





            if not re.fullmatch(


                r"\d{1,8}(?:\.\d{1,2})?",


                texto_peso,


            ):


                raise ValueError(


                    "El peso debe tener hasta dos decimales."


                )





            peso = Decimal(texto_peso)





            if peso <= 0:


                raise ValueError(


                    "El peso debe ser mayor a cero."


                )





            if fecha_pesaje > timezone.localdate():


                raise ValueError(


                    "No puedes registrar un pesaje futuro."


                )





            lote = Lote.objects.get(


                pk=int(str(lote_id))


            )

            lote.validar_disponible()





            cantidad_inicial = getattr(


                lote,


                "cantidad_inicial",


                None,


            )





            if (


                cantidad_inicial is not None


                and int(cantidad_inicial) > 0


                and cantidad_bovinos > int(cantidad_inicial)


            ):


                raise ValueError(


                    "La muestra supera la cantidad inicial "


                    "de bovinos del lote."


                )





            registro = PesajeGrupalLote(


                lote=lote,


                cantidad_bovinos=cantidad_bovinos,


                peso_promedio_kg=peso,


                fecha_pesaje=fecha_pesaje,


                observacion=observacion.strip()[:1000],


            )





            registro.full_clean()


            registro.save()





            return ResultadoGuardarPesoGrupalV2(


                exito=True,


                mensaje="Pesaje grupal registrado correctamente.",


                pesaje_id=strawberry.ID(str(registro.pk)),


            )





        except (


            ValueError,


            InvalidOperation,


            ValidationError,


            Lote.DoesNotExist,


        ) as error:





            return ResultadoGuardarPesoGrupalV2(


                exito=False,


                mensaje=str(error),


            )





    @strawberry.mutation


    def registrar_ingreso_adicional_lote_v2(


        self,


        info: strawberry.Info,


        datos: NuevoIngresoAdicionalLoteV2Input,


    ) -> ResultadoIngresoAdicionalLoteV2:





        _verificar_admin_ingresos(info)





        try:


            if not str(datos.lote_id).isdigit():


                raise ValueError(


                    "El ID del lote no es válido."


                )





            lote = ModeloLoteIngreso.objects.get(


                pk=int(str(datos.lote_id))


            )

            lote.validar_disponible()





            categoria = datos.categoria.strip().upper()


            unidad = datos.unidad.strip().upper()


            concepto = datos.concepto.strip()





            if categoria not in (


                "SUBPRODUCTOS",


                "OTROS",


            ):


                raise ValueError(


                    "Categoría de ingreso no permitida."


                )





            if not concepto:


                raise ValueError(


                    "Ingresa un concepto."


                )





            if len(concepto) > 160:


                raise ValueError(


                    "El concepto es demasiado largo."


                )





            cantidad_texto = (


                datos.cantidad.strip()


                .replace(",", ".")


            )





            precio_texto = (


                datos.precio_unitario.strip()


                .replace(",", ".")


            )





            import re





            if not re.fullmatch(


                r"\d+(?:\.\d{1,3})?",


                cantidad_texto,


            ):


                raise ValueError(


                    "La cantidad debe tener hasta "


                    "tres decimales."


                )





            if not re.fullmatch(


                r"\d+(?:\.\d{1,2})?",


                precio_texto,


            ):


                raise ValueError(


                    "El precio debe tener hasta "


                    "dos decimales."


                )





            cantidad = DecimalIngreso(


                cantidad_texto


            )





            precio = DecimalIngreso(


                precio_texto


            )





            if cantidad <= 0 or precio <= 0:


                raise ValueError(


                    "Cantidad y precio deben ser positivos."


                )





            if datos.fecha > zonaIngreso.localdate():


                raise ValueError(


                    "La fecha del ingreso no puede ser futura."


                )





            observacion = datos.observacion.strip()





            ingreso = ModeloIngresoAdicional(


                lote=lote,


                categoria=categoria,


                concepto=concepto,


                cantidad=cantidad,


                unidad=unidad,


                precio_unitario=precio,


                fecha=datos.fecha,


                observacion=observacion,


            )





            ingreso.full_clean()


            ingreso.save()





            return ResultadoIngresoAdicionalLoteV2(


                exito=True,


                mensaje="Ingreso registrado correctamente.",


                ingreso_id=str(ingreso.pk),


            )





        except (


            ModeloLoteIngreso.DoesNotExist,


            ErrorIngreso,


            ValueError,


        ) as error:


            return ResultadoIngresoAdicionalLoteV2(


                exito=False,


                mensaje=str(error),


            )





    # Aquí continúa el código que ya tenías.


    # ==========================================


    # CAMBIAR ESTADO DE TRANSPORTE





    # ==========================================





    @strawberry.mutation


    def cambiar_estado_transporte(


        self,


        info: Info,


        transporte_id: strawberry.ID,


        nuevo_estado: str,


    ) -> CambioEstadoTransporteResultado:





        verificar_administrador(info)





        try:


            transporte = servicio_cambiar_estado_transporte(


                transporte_id=transporte_id,


                nuevo_estado=nuevo_estado,


            )





        except DjangoValidationError as error:


            return CambioEstadoTransporteResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                transporte_id=None,


                estado=None,


            )





        return CambioEstadoTransporteResultado(


            exito=True,


            mensaje="Estado del transporte actualizado correctamente.",


            transporte_id=strawberry.ID(str(transporte.pk)),


            estado=transporte.estado,


        )


    # ELIMINAR UN GASTO REGISTRADO


    @strawberry.mutation


    def eliminar_costo_transporte(


        self,


        info: Info,


        costo_id: strawberry.ID,


    ) -> CostoTransporteResultado:


        verificar_administrador(info)


        try:


            servicio_eliminar_costo_transporte(costo_id=costo_id)


        except ValidationError as error:


            return CostoTransporteResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                costo=None,


            )


        return CostoTransporteResultado(


            exito=True,


            mensaje="Costo eliminado correctamente.",


            costo=None,


        )








    # EDITAR UN GASTO REGISTRADO


    @strawberry.mutation


    def editar_costo_transporte(


        self,


        info: Info,


        costo_id: strawberry.ID,


        tipo_costo: str,


        monto: str,


        descripcion: str = "",


    ) -> CostoTransporteResultado:


        verificar_administrador(info)


        try:


            costo = servicio_editar_costo_transporte(


                costo_id=costo_id,


                tipo_costo=tipo_costo,


                monto=monto,


                descripcion=descripcion,


            )


        except ValidationError as error:


            return CostoTransporteResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                costo=None,


            )


        return CostoTransporteResultado(


            exito=True,


            mensaje="Costo actualizado correctamente.",


            costo=convertir_costo_transporte(costo),


        )








    # REGISTRAR COSTO DE UN TRANSPORTE


    @strawberry.mutation


    def registrar_costo_transporte(


        self,


        info: Info,


        transporte_id: strawberry.ID,


        tipo_costo: str,


        monto: str,


        descripcion: str = "",


    ) -> CostoTransporteResultado:


        verificar_administrador(info)


        try:


            costo = servicio_registrar_costo_transporte(


                transporte_id=transporte_id,


                tipo_costo=tipo_costo,


                monto=monto,


                descripcion=descripcion,


            )


        except ValidationError as error:


            return CostoTransporteResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                costo=None,


            )


        return CostoTransporteResultado(


            exito=True,


            mensaje="Costo registrado correctamente.",


            costo=convertir_costo_transporte(costo),


        )





        # ASIGNAR GANADO A UN TRANSPORTE





    @strawberry.mutation


    def asignar_ganado_transporte(


        self,


        info: Info,


        transporte_id: strawberry.ID,


        ganado_id: strawberry.ID,


    ) -> AsignacionGanadoResultado:





        verificar_administrador(info)





        try:


            asignacion = servicio_asignar_ganado_transporte(


                transporte_id=transporte_id,


                ganado_id=ganado_id,


            )





        except ValidationError as error:


            return AsignacionGanadoResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                asignacion=None,


            )





        return AsignacionGanadoResultado(


            exito=True,


            mensaje="Ganado asignado correctamente.",


            asignacion=convertir_asignacion_ganado(


                asignacion


            ),


        )


    # ======================================


    # LOGISTICA - REGISTRAR TRANSPORTE


    # ======================================





    @strawberry.mutation


    def registrar_transporte(


        self,


        info: Info,


        ruta_id: strawberry.ID,


        fecha: datetime,


        conductor: str,


        transportista: str,


    ) -> TransporteLogisticaResultado:





        verificar_administrador(info)





        try:


            transporte = servicio_registrar_transporte(


                ruta_id=ruta_id,


                fecha=fecha,


                conductor=conductor,


                transportista=transportista,


            )





        except ValidationError as error:


            return TransporteLogisticaResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                transporte=None,


            )





        return TransporteLogisticaResultado(


            exito=True,


            mensaje="Transporte registrado correctamente.",


            transporte=convertir_transporte_logistica(


                transporte


            ),


        )


    # ======================================


    # CREAR LOTE


    # ======================================


    # ======================================


    # LOGISTICA - REGISTRAR RUTA


    # ======================================





    @strawberry.mutation


    def registrar_ruta(


        self,


        info: Info,


        origen: str,


        destino: str,


        distancia_km: str,


    ) -> RutaLogisticaResultado:





        verificar_administrador(info)





        try:


            ruta = servicio_registrar_ruta(


                origen=origen,


                destino=destino,


                distancia_km=distancia_km,


            )





        except ValidationError as error:


            return RutaLogisticaResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                ruta=None,


            )





        return RutaLogisticaResultado(


            exito=True,


            mensaje="Ruta registrada correctamente.",


            ruta=convertir_ruta_logistica(ruta),


        )





    # ======================================


    # LOGISTICA - ACTUALIZAR RUTA


    # ======================================





    @strawberry.mutation


    def actualizar_ruta(


        self,


        info: Info,


        ruta_id: strawberry.ID,


        origen: str,


        destino: str,


        distancia_km: str,


        estado: str,


    ) -> RutaLogisticaResultado:





        verificar_administrador(info)





        try:


            ruta = servicio_actualizar_ruta(


                ruta_id=ruta_id,


                origen=origen,


                destino=destino,


                distancia_km=distancia_km,


                estado=estado,


            )





        except ValidationError as error:


            return RutaLogisticaResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                ruta=None,


            )





        return RutaLogisticaResultado(


            exito=True,


            mensaje="Ruta actualizada correctamente.",


            ruta=convertir_ruta_logistica(ruta),


        )


    # ======================================


    # CREAR COMPRADOR


    # ======================================





    # ======================================


    # REGISTRAR SOLICITUD ADMINISTRATIVA


    # ======================================





    @strawberry.mutation


    def crear_solicitud_administrativa(


        self,


        info: Info,


        datos: RegistroSolicitudAdministrativaInput,


    ) -> GestionSolicitudResultado:





        usuario = verificar_administrador(info)





        try:


            solicitud = registrar_solicitud_administrativa(


                comprador_id=datos.comprador_id,


                ganado_ids=datos.ganado_ids,


                observacion=datos.observacion,


                usuario=usuario,


            )





        except ValidationError as error:


            return GestionSolicitudResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                solicitud_id=None,


            )





        return GestionSolicitudResultado(


            exito=True,


            mensaje="Solicitud registrada correctamente.",


            solicitud_id=solicitud.pk,


        )





    # ======================================


    # ACTUALIZAR ESTADO DE SOLICITUD


    # ======================================





    @strawberry.mutation


    def actualizar_estado_solicitud(


        self,


        info: Info,


        datos: ActualizarEstadoSolicitudInput,


    ) -> GestionSolicitudResultado:





        usuario = verificar_administrador(info)





        try:


            solicitud = actualizar_estado_solicitud(


                solicitud_id=datos.solicitud_id,


                estado=datos.estado,


                observacion=datos.observacion,


                usuario=usuario,


            )





        except ValidationError as error:


            return GestionSolicitudResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                solicitud_id=None,


            )





        return GestionSolicitudResultado(


            exito=True,


            mensaje="Solicitud actualizada correctamente.",


            solicitud_id=solicitud.pk,


        )





    # ======================================


    # CREAR RESERVA ADMINISTRATIVA


    # ======================================





    @strawberry.mutation


    def crear_reserva_administrativa(


        self,


        info: Info,


        datos: RegistroReservaAdministrativaInput,


    ) -> GestionReservaResultado:





        usuario = verificar_administrador(info)





        try:


            reserva = registrar_reserva(


                comprador_id=datos.comprador_id,


                ganado_ids=datos.ganado_ids,


                fecha_vencimiento=datos.fecha_vencimiento,


                observacion=datos.observacion,


                usuario=usuario,


            )





        except ValidationError as error:


            return GestionReservaResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                reserva_id=None,


            )





        return GestionReservaResultado(


            exito=True,


            mensaje="Reserva registrada correctamente.",


            reserva_id=reserva.pk,


        )





    # ======================================


    # CANCELAR RESERVA ADMINISTRATIVA


    # ======================================





    @strawberry.mutation


    def cancelar_reserva_administrativa(


        self,


        info: Info,


        datos: CancelarReservaAdministrativaInput,


    ) -> GestionReservaResultado:





        usuario = verificar_administrador(info)





        try:


            reserva = cancelar_reserva(


                reserva_id=datos.reserva_id,


                usuario=usuario,


                motivo=datos.motivo,


            )





        except ValidationError as error:


            return GestionReservaResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                reserva_id=None,


            )





        return GestionReservaResultado(


            exito=True,


            mensaje="Reserva cancelada correctamente.",


            reserva_id=reserva.pk,


        )





    # ======================================


    # APROBAR SOLICITUD Y GENERAR RESERVA


    # ======================================





    @strawberry.mutation


    def aprobar_solicitud_compra(


        self,


        info: Info,


        datos: AprobarSolicitudCompraInput,


    ) -> GestionReservaResultado:





        usuario = verificar_administrador(info)





        try:


            reserva = servicio_aprobar_solicitud(


                solicitud_id=datos.solicitud_id,


                fecha_vencimiento=datos.fecha_vencimiento,


                usuario=usuario,


                observacion=datos.observacion,


            )





        except ValidationError as error:


            return GestionReservaResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                reserva_id=None,


            )





        return GestionReservaResultado(


            exito=True,


            mensaje=(


                "Solicitud aprobada y reserva "


                "generada correctamente."


            ),


            reserva_id=reserva.pk,


        )





    # ======================================


    # REGISTRAR VENTA PENDIENTE


    # ======================================





    @strawberry.mutation


    def registrar_venta_pendiente(


        self,


        info: Info,


        datos: RegistrarVentaInput,


    ) -> GestionVentaResultado:





        usuario = verificar_administrador(info)





        try:


            venta = servicio_registrar_venta(


                comprador_id=datos.comprador_id,


                detalles=[


                    {


                        "ganado_id": detalle.ganado_id,


                        "precio_venta": detalle.precio_venta,


                    }


                    for detalle in datos.detalles


                ],


                usuario=usuario,


                observacion=datos.observacion,


            )





        except ValidationError as error:


            return GestionVentaResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                venta_id=None,


            )





        return GestionVentaResultado(


            exito=True,


            mensaje="Venta pendiente registrada correctamente.",


            venta_id=venta.pk,


        )





    # ======================================


    # CONFIRMAR VENTA


    # ======================================





    # ======================================


    # REGISTRAR VENTA DESDE RESERVA


    # ======================================





    @strawberry.mutation


    def registrar_venta_reservada(


        self,


        info: Info,


        datos: RegistrarVentaReservadaInput,


    ) -> GestionVentaResultado:





        usuario = verificar_administrador(info)





        try:


            venta = servicio_registrar_venta_reservada(


                reserva_id=datos.reserva_id,


                detalles=[


                    {


                        "ganado_id": detalle.ganado_id,


                        "precio_venta": detalle.precio_venta,


                    }


                    for detalle in datos.detalles


                ],


                usuario=usuario,


                observacion=datos.observacion,


            )





        except ValidationError as error:


            return GestionVentaResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                venta_id=None,


            )





        return GestionVentaResultado(


            exito=True,


            mensaje="Venta reservada registrada correctamente.",


            venta_id=venta.pk,


        )





    # ======================================


    # REGISTRAR VENTA POR LOTE


    # ======================================





    @strawberry.mutation


    def registrar_venta_lote_pendiente(


        self,


        info: Info,


        datos: RegistrarVentaLoteInput,


    ) -> GestionVentaResultado:





        usuario = verificar_administrador(info)





        try:


            venta = servicio_registrar_venta_lote(


                lote_id=datos.lote_id,


                comprador_id=datos.comprador_id,


                usuario=usuario,


                ganado_ids=datos.ganado_ids,


                precio_total_negociado=(


                    datos.precio_total_negociado


                ),


                observacion=datos.observacion,


            )





        except ValidationError as error:


            return GestionVentaResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                venta_id=None,


            )





        return GestionVentaResultado(


            exito=True,


            mensaje="Venta por lote registrada correctamente.",


            venta_id=venta.pk,


        )





     # ======================================


    # CONFIRMAR VENTA ADMINISTRATIVA


    # ======================================





    @strawberry.mutation


    def confirmar_venta_administrativa(


        self,


        info: Info,


        venta_id: int,


    ) -> GestionVentaResultado:





        usuario = verificar_administrador(info)





        try:


            es_venta_cabezas = (


                MovimientoCabezasLote.objects


                .filter(


                    venta_id=venta_id,


                    tipo="VENTA",


                )


                .exists()


            )





            if es_venta_cabezas:


                venta = confirmar_venta_cabezas(


                    venta_id


                )


            else:


                venta = servicio_confirmar_venta(


                    venta_id=venta_id,


                    usuario=usuario,


                )





        except (ValidationError, ValueError) as error:


            mensaje = (


                " ".join(error.messages)


                if isinstance(error, ValidationError)


                else str(error)


            )





            return GestionVentaResultado(


                exito=False,


                mensaje=mensaje,


                venta_id=None,


            )





        return GestionVentaResultado(


            exito=True,


            mensaje="Venta confirmada correctamente.",


            venta_id=venta.pk,


        )





    # ======================================


    # CANCELAR VENTA PENDIENTE


    # ======================================





    @strawberry.mutation


    def cancelar_venta_administrativa(


        self,


        info: Info,


        datos: CancelarVentaInput,


    ) -> GestionVentaResultado:





        usuario = verificar_administrador(info)





        try:


            es_venta_cabezas = (


                MovimientoCabezasLote.objects


                .filter(


                    venta_id=datos.venta_id,


                    tipo="VENTA",


                )


                .exists()


            )





            if es_venta_cabezas:


                venta = cancelar_venta_cabezas(


                    datos.venta_id,


                    datos.motivo,


                )


            else:


                venta = servicio_cancelar_venta(


                    venta_id=datos.venta_id,


                    usuario=usuario,


                    motivo=datos.motivo,


                )





        except (ValidationError, ValueError) as error:


            mensaje = (


                " ".join(error.messages)


                if isinstance(error, ValidationError)


                else str(error)


            )





            return GestionVentaResultado(


                exito=False,


                mensaje=mensaje,


                venta_id=None,


            )





        return GestionVentaResultado(


            exito=True,


            mensaje="Venta cancelada correctamente.",


            venta_id=venta.pk,


        )


    @strawberry.mutation


    def crear_comprador(


        self,


        info: Info,


        datos: RegistroCompradorInput,


    ) -> CompradorResultado:





        usuario = verificar_administrador(info)





        try:


            comprador = registrar_comprador_administrativo(


                nombres=datos.nombres,


                apellidos=datos.apellidos,


                telefono=datos.telefono,


                usuario=usuario,


                ci_nit=datos.ci_nit,


                email=datos.email,


                direccion=datos.direccion,


                estado=datos.estado,


            )





        except ValidationError as error:


            return CompradorResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                comprador_id=None,


            )





        return CompradorResultado(


            exito=True,


            mensaje="Comprador registrado correctamente.",


            comprador_id=comprador.pk,


        )





    # ======================================


    # ACTUALIZAR COMPRADOR


    # ======================================





    @strawberry.mutation


    def actualizar_comprador(


        self,


        info: Info,


        datos: EditarCompradorInput,


    ) -> CompradorResultado:





        usuario = verificar_administrador(info)





        try:


            comprador = editar_comprador(


                comprador_id=datos.comprador_id,


                nombres=datos.nombres,


                apellidos=datos.apellidos,


                telefono=datos.telefono,


                usuario=usuario,


                ci_nit=datos.ci_nit,


                email=datos.email,


                direccion=datos.direccion,


                estado=datos.estado,


            )





        except ValidationError as error:


            return CompradorResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                comprador_id=None,


            )





        return CompradorResultado(


            exito=True,


            mensaje="Comprador actualizado correctamente.",


            comprador_id=comprador.pk,


        )





    # ======================================


    # CREAR LOTE


    # ======================================





    @strawberry.mutation


    def crear_lote(


        self,


        info: Info,


        datos: RegistroLoteInput,


    ) -> RegistroLoteResultado:





        usuario = verificar_administrador(info)





        try:


            lote = registrar_lote(


                codigo=datos.codigo,


                nombre=datos.nombre,


                descripcion=datos.descripcion,


                estado=datos.estado,


                usuario=usuario,


                cantidad_inicial=datos.cantidad_inicial,
                machos_iniciales=datos.machos_iniciales,
                hembras_iniciales=datos.hembras_iniciales,


                fecha_inicio=datos.fecha_inicio,


            )





        except ValidationError as error:


            return RegistroLoteResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                lote_id=None,


            )





        return RegistroLoteResultado(


            exito=True,


            mensaje="Lote registrado correctamente.",


            lote_id=lote.pk,


        )





    # ======================================


    # ACTUALIZAR LOTE


    # ======================================





    @strawberry.mutation
    def archivar_lote(self, info: Info, lote_id: int) -> EditarLoteResultado:
        verificar_administrador(info)
        try:
            lote = archivar_lote(lote_id)
        except ValidationError as error:
            return EditarLoteResultado(exito=False, mensaje=" ".join(error.messages), lote_id=None)
        return EditarLoteResultado(
            exito=True, mensaje="Lote eliminado de la lista operativa.", lote_id=lote.pk,
        )

    @strawberry.mutation
    def actualizar_lote(


        self,


        info: Info,


        datos: EditarLoteInput,


    ) -> EditarLoteResultado:





        usuario = verificar_administrador(info)





        try:


            lote = editar_lote(


                lote_id=datos.lote_id,


                nombre=datos.nombre,


                descripcion=datos.descripcion,


                estado=datos.estado,


                usuario=usuario,
                machos_iniciales=datos.machos_iniciales,
                hembras_iniciales=datos.hembras_iniciales,


            )





        except ValidationError as error:


            return EditarLoteResultado(


                exito=False,


                mensaje=" ".join(error.messages),


                lote_id=None,


            )





        return EditarLoteResultado(


            exito=True,


            mensaje="Lote actualizado correctamente.",


            lote_id=lote.pk,


        )





    # ======================================


    # SOLICITUD PUBLICA DE COMPRA


    # ======================================





    @strawberry.mutation


    def enviar_solicitud_compra(


        self,


        datos: SolicitudCompraInput,


    ) -> SolicitudCompraResultado:





        try:


            solicitud = registrar_solicitud_publica(


                nombres=datos.nombres,


                apellidos=datos.apellidos,


                telefono=datos.telefono,


                ganado_ids=datos.ganado_ids,


                email=datos.email,


                direccion=datos.direccion,


                observacion=datos.observacion,


            )





        except ValidationError:


            return SolicitudCompraResultado(


                exito=False,


                mensaje=(


                    "No se pudo registrar la solicitud. "


                    "Verifique los datos y la disponibilidad "


                    "de los animales."


                ),


            )





        return SolicitudCompraResultado(


            exito=True,


            mensaje="Solicitud registrada correctamente.",


            solicitud_id=solicitud.pk,


        )





    # ======================================


    # REGISTRAR GANADO


    # ======================================





    @strawberry.mutation


    def registrar_ganado(


        self,


        info: Info,


        datos: RegistroGanadoInput,


    ) -> RegistroGanadoResultado:





        usuario = verificar_administrador(info)





        try:


            animal = registrar_ganado(


                codigo=datos.codigo,


                nombre_identificador=datos.nombre_identificador,


                raza_id=datos.raza_id,


                sexo=datos.sexo,


                precio=datos.precio,


                usuario=usuario,


                fecha_nacimiento=datos.fecha_nacimiento,


                lote_id=datos.lote_id,


                publicado=datos.publicado,


            )





        except ValidationError as error:


            return RegistroGanadoResultado(


                exito=False,


                mensaje=" ".join(error.messages),


            )





        return RegistroGanadoResultado(


            exito=True,


            mensaje="El animal fue registrado correctamente.",


            ganado_id=animal.pk,


        )





    # ======================================


    # INGRESAR GANADO A LOTE


    # ======================================





    @strawberry.mutation


    def ingresar_ganado_a_lote(


        self,


        info: Info,


        ganado_id: int,


        lote_id: int,


    ) -> MovimientoGanadoResultado:





        usuario = verificar_administrador(info)





        try:


            movimiento = ingresar_ganado_lote(


                ganado_id=ganado_id,


                lote_id=lote_id,


                usuario=usuario,


            )





        except ValidationError as error:


            return MovimientoGanadoResultado(


                exito=False,


                mensaje=" ".join(error.messages),


            )





        return MovimientoGanadoResultado(


            exito=True,


            mensaje="Animal ingresado al lote correctamente.",


            movimiento_id=movimiento.pk,


            ganado_id=ganado_id,


        )





    # ======================================


    # TRASLADAR GANADO ENTRE LOTES


    # ======================================





    @strawberry.mutation


    def trasladar_ganado_de_lote(


        self,


        info: Info,


        ganado_id: int,


        lote_destino_id: int,


    ) -> MovimientoGanadoResultado:





        usuario = verificar_administrador(info)





        try:


            movimiento = trasladar_ganado_lote(


                ganado_id=ganado_id,


                lote_destino_id=lote_destino_id,


                usuario=usuario,


            )





        except ValidationError as error:


            return MovimientoGanadoResultado(


                exito=False,


                mensaje=" ".join(error.messages),


            )





        return MovimientoGanadoResultado(


            exito=True,


            mensaje="Animal trasladado correctamente.",


            movimiento_id=movimiento.pk,


            ganado_id=ganado_id,


        )





    # ======================================


    # RETIRAR GANADO DE LOTE


    # ======================================





    @strawberry.mutation


    def retirar_ganado_de_lote(


        self,


        info: Info,


        ganado_id: int,


        motivo: str,


    ) -> MovimientoGanadoResultado:





        usuario = verificar_administrador(info)





        try:


            movimiento = retirar_ganado_lote(


                ganado_id=ganado_id,


                usuario=usuario,


                motivo=motivo,


            )





        except ValidationError as error:


            return MovimientoGanadoResultado(


                exito=False,


                mensaje=" ".join(error.messages),


            )





        return MovimientoGanadoResultado(


            exito=True,


            mensaje="Animal retirado del lote correctamente.",


            movimiento_id=movimiento.pk,


            ganado_id=ganado_id,


        )








# ==========================================


# ESQUEMA PRINCIPAL DE BOVIMEC


# ==========================================





schema = strawberry.Schema(


    query=Query,


    mutation=Mutation,


)
