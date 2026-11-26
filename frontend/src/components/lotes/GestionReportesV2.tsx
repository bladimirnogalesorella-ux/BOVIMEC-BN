



import { useState } from "react";



import {



  Activity,



  BriefcaseMedical,



  Calculator,



  Download,



  FileSpreadsheet,



  FileText,



  LoaderCircle,



  PiggyBank,



  Receipt,



  Scale,



  ShoppingCart,



  Wheat,



} from "lucide-react";



import { listarGastosOperativos } from "../../services/gastosService";







import { prepararBalanceMensualV2 } from "./BalanceMensualReporteV2";
import { agregarNavegacionImpresion } from "./navegacionImpresion";

type Props = { loteId: number; archivado?: boolean };







type Tipo =



  | "mensual"
  | "general"



  | "ventas"



  | "gastos"



  | "ingresos"



  | "pesos"



  | "mortalidad"



  | "conversion"



  | "tratamientos"



  | "alimentacion";







type Formato = "pdf" | "excel";







type Tabla = {



  titulo: string;



  columnas: string[];



  filas: string[][];



  nota?: string;



};







type GqlRespuesta<T> = {



  data?: T;



  errors?: { message: string }[];



};







const API = "";



const FECHA_INICIAL = "2000-01-01";







// ============================================



// REPORTES DE GESTIÓN



// ============================================







const REPORTES = [



  {
    id: "mensual",
    titulo: "Balance mensual",
    descripcion: "Últimos 12 meses de ingresos, compras y resultados",
    icono: FileSpreadsheet,
    fondo: "bg-indigo-50",
    color: "text-indigo-700",
  },
  {



    id: "general",



    titulo: "Resumen General",



    descripcion: "Balance, finanzas y estadísticas del lote",



    icono: FileText,



    fondo: "bg-slate-100",



    color: "text-slate-700",



  },



  {



    id: "ventas",



    titulo: "Ventas",



    descripcion: "Historial completo de ventas del lote",



    icono: ShoppingCart,



    fondo: "bg-violet-50",



    color: "text-violet-700",



  },



  {



    id: "gastos",



    titulo: "Gastos",



    descripcion: "Registro de gastos e insumos por categoría",



    icono: Receipt,



    fondo: "bg-orange-50",



    color: "text-orange-700",



  },



  {



    id: "ingresos",



    titulo: "Ingresos",



    descripcion: "Cobros e ingresos adicionales registrados",



    icono: PiggyBank,



    fondo: "bg-emerald-50",



    color: "text-emerald-700",



  },



  {



    id: "pesos",



    titulo: "Pesos",



    descripcion: "Historial individual y pesajes grupales del lote",



    icono: Scale,



    fondo: "bg-blue-50",



    color: "text-blue-700",



  },



  {



    id: "mortalidad",



    titulo: "Mortalidad",



    descripcion: "Registro de bajas por fecha y motivo",



    icono: Activity,



    fondo: "bg-red-50",



    color: "text-red-700",



  },



  {



    id: "conversion",



    titulo: "Conversión",



    descripcion: "Conversión alimenticia por período",



    icono: Calculator,



    fondo: "bg-amber-50",



    color: "text-amber-700",



  },



  {



    id: "tratamientos",



    titulo: "Tratamientos",



    descripcion: "Medicamentos y tratamientos aplicados",



    icono: BriefcaseMedical,



    fondo: "bg-violet-50",



    color: "text-violet-700",



  },



  {



    id: "alimentacion",



    titulo: "Alimentación",



    descripcion: "Consumos registrados de alimentos",



    icono: Wheat,



    fondo: "bg-teal-50",



    color: "text-teal-700",



  },



] as const;







// ============================================



// FECHA Y SEGURIDAD



// ============================================







function hoyBolivia(): string {



  const partes = new Intl.DateTimeFormat("en-US", {



    timeZone: "America/La_Paz",



    year: "numeric",



    month: "2-digit",



    day: "2-digit",



  }).formatToParts(new Date());







  const parte = (nombre: string) =>



    partes.find((x) => x.type === nombre)?.value ?? "";







  return `${parte("year")}-${parte("month")}-${parte("day")}`;



}







function cookie(nombre: string): string {



  const encontrada = document.cookie



    .split(";")



    .map((s) => s.trim())



    .find((s) => s.startsWith(`${nombre}=`));







  return encontrada



    ? decodeURIComponent(



        encontrada.slice(nombre.length + 1)



      )



    : "";



}







async function gql<T>(



  consulta: string,



  variables: Record<string, unknown> = {}



): Promise<T> {



  const csrf = await fetch(



    `${API}/api/auth/csrf/`,



    { credentials: "include" }



  );







  if (!csrf.ok) {



    throw new Error(



      "No se pudo preparar la sesión administrativa."



    );



  }







  const datosCsrf = (await csrf.json()) as {



    csrfToken?: string;



    csrf_token?: string;



  };







  const token =



    cookie("csrftoken") ||



    datosCsrf.csrfToken ||



    datosCsrf.csrf_token ||



    "";







  if (!token) {



    throw new Error("No se encontró el token CSRF.");



  }







  const respuesta = await fetch(



    `${API}/graphql/`,



    {



      method: "POST",



      credentials: "include",



      headers: {



        "Content-Type": "application/json",



        "X-CSRFToken": token,



      },



      body: JSON.stringify({



        query: consulta,



        variables,



      }),



    }



  );







  if (!respuesta.ok) {



    throw new Error(



      `Error HTTP ${respuesta.status} al consultar el reporte.`



    );



  }







  const resultado =



    (await respuesta.json()) as GqlRespuesta<T>;







  if (resultado.errors?.length) {



    throw new Error(



      resultado.errors



        .map((x) => x.message)



        .join("; ")



    );



  }







  if (!resultado.data) {



    throw new Error("GraphQL no devolvió datos.");



  }







  return resultado.data;



}







// ============================================



// TIPOS ECONÓMICOS



// ============================================







type Balance = {



  ventasPeriodo: string;



  cobrosPeriodo: string;



  gastosPeriodo: string;



  gastosDirectosPeriodo: string;



  gastosAnimalesPeriodo: string;



  flujoOperativoParcial: string;



  costoCompraVendidos: string;



  animalesSinCostoCompra: number;



  margenEstimadoPeriodo: string | null;



  saldoPendienteActual: string;



  animalesVendidosPeriodo: number;



};







type Venta = {



  numeroVenta: string;



  fechaVenta: string;



  ganadoCodigo: string;



  ganadoNombre: string | null;



  precioVenta: string;



  cobrado: string;



  pendiente: string;



};







type Cobro = {



  fecha: string;



  numeroVenta: string;



  ganadoCodigo: string;



  monto: string;



  medio: string;



  observacion: string | null;



};







type Extra = {



  categoria: string;



  fecha: string;



  concepto: string;



  total: string;



  observacion: string;



};







type Consumo = {



  fecha: string;



  alimentoNombre: string;



  cantidadKg: string;



  observacion: string | null;



};







// ============================================



// CONSULTAS EXISTENTES



// ============================================







const QUERY_BALANCE = `



  query($loteId: ID!, $desde: Date!, $hasta: Date!) {



    balanceEconomicoLoteV2(



      loteId: $loteId



      fechaInicio: $desde



      fechaFin: $hasta



    ) {



      ventasPeriodo



      cobrosPeriodo



      gastosPeriodo



      gastosDirectosPeriodo



      gastosAnimalesPeriodo



      flujoOperativoParcial



      costoCompraVendidos



      animalesSinCostoCompra



      margenEstimadoPeriodo



      saldoPendienteActual



      animalesVendidosPeriodo



    }



  }



`;







const QUERY_VENTAS = `



  query($loteId: ID!, $desde: Date!, $hasta: Date!) {



    resumenIngresosLoteV2(



      loteId: $loteId



      fechaInicio: $desde



      fechaFin: $hasta



    ) {



      ventas {



        numeroVenta



        fechaVenta



        ganadoCodigo



        ganadoNombre



        precioVenta



        cobrado



        pendiente



      }



      cobros {



        fecha



        numeroVenta



        ganadoCodigo



        monto



        medio



        observacion



      }



    }



  }



`;







const QUERY_EXTRAS = `



  query($loteId: ID!, $desde: Date!, $hasta: Date!) {



    ingresosAdicionalesLoteV2(



      loteId: $loteId



      fechaInicio: $desde



      fechaFin: $hasta



    ) {



      categoria



      fecha



      concepto



      total



      observacion



    }



  }



`;







type PesajeIndividualInforme = {



  id: string;



  fechaPesaje: string;



  ganadoCodigo: string;



  ganadoNombre: string | null;



  peso: string;



  observacion: string | null;



};







type PesajeGrupalInforme = {



  id: string;



  fechaPesaje: string;



  cantidadBovinos: number;



  pesoPromedioKg: string;



  observacion: string | null;



};







const QUERY_PESOS = `



  query($loteId: ID!) {



    pesajesLoteV2(loteId: $loteId) {



      id



      fechaPesaje



      ganadoCodigo



      ganadoNombre



      peso



      observacion



    }



    pesajesGrupalesLoteV2(loteId: $loteId) {



      id



      fechaPesaje



      cantidadBovinos



      pesoPromedioKg



      observacion



    }



  }



`;







type VentaPorCabezasReporte = {



  id: string;



  numeroVenta: string;



  fecha: string;



  estado: string;



};







type BalancePorCabezasReporte = {



  ventaId: string;



  cantidadVendida: number;



  totalVenta: string;



  cobrado: string;



  pendienteCobro: string;



};







type DatosPorCabezasReporte = {



  ventasAdministrativas: VentaPorCabezasReporte[];



  balancesVentasCabezasLoteV2: BalancePorCabezasReporte[];



};







const QUERY_CABEZAS_REPORTES = `



  query ReportesPorCabezas($loteId: ID!) {



    balancesVentasCabezasLoteV2(loteId: $loteId) {



      ventaId



      cantidadVendida



      totalVenta



      cobrado



      pendienteCobro



    }







    ventasAdministrativas {



      id



      numeroVenta



      fecha



      estado



    }



  }



`;







function fechaLocalDeVenta(valor: string): string {



  const instante = new Date(valor);







  if (!Number.isFinite(instante.getTime())) {



    throw new Error(



      "Fecha de venta inválida en el servidor."



    );



  }







  const partes = new Intl.DateTimeFormat("en-US", {



    timeZone: "America/La_Paz",



    year: "numeric",



    month: "2-digit",



    day: "2-digit",



  }).formatToParts(instante);







  const dato = (tipo: string) =>



    partes.find((p) => p.type === tipo)?.value ?? "";







  return `${dato("year")}-${dato("month")}-${dato("day")}`;



}







type VentaCabezasConciliada = {



  venta: VentaPorCabezasReporte;



  balance: BalancePorCabezasReporte;



  fecha: string;



};







function conciliarVentasPorCabezas(



  datos: DatosPorCabezasReporte,



  desde: string,



  hasta: string



): VentaCabezasConciliada[] {



  if (



    !Array.isArray(datos.ventasAdministrativas) ||



    !Array.isArray(datos.balancesVentasCabezasLoteV2)



  ) {



    throw new Error(



      "El historial de ventas por cabezas no es válido."



    );



  }







  const ventas = new Map(



    datos.ventasAdministrativas.map(



      (venta) => [venta.id, venta]



    )



  );







  return datos.balancesVentasCabezasLoteV2.flatMap(



    (balance) => {



      const venta = ventas.get(balance.ventaId);







      if (



        !venta ||



        venta.estado !== "CONFIRMADA"



      ) {



        return [];



      }







      const fecha = fechaLocalDeVenta(venta.fecha);







      if (fecha < desde || fecha > hasta) {



        return [];



      }







      if (



        !Number.isSafeInteger(balance.cantidadVendida) ||



        balance.cantidadVendida <= 0 ||



        [



          balance.totalVenta,



          balance.cobrado,



          balance.pendienteCobro,



        ].some(



          (monto) =>



            !Number.isFinite(Number(monto)) ||



            Number(monto) < 0



        )



      ) {



        throw new Error(



          `Valores inválidos en la venta ${venta.numeroVenta}.`



        );



      }







      return [{ venta, balance, fecha }];



    }



  );



}







// Historial real de cobros por cabezas.



type CobroRealCabezasReporte = {



  id: string;



  fecha: string;



  monto: string;



  medio: string;



  observacion: string;



};







type HistorialCobrosCabezasReporte = {



  ventaId: string;



  numeroVenta: string;



  cobros: CobroRealCabezasReporte[];



};







const QUERY_HISTORIAL_COBROS_CABEZAS = `



  query HistorialCobrosCabezas($ventaId: ID!) {



    historialVentaCabezasV2(ventaId: $ventaId) {



      ventaId



      numeroVenta



      cobros {



        id



        fecha



        monto



        medio



        observacion



      }



    }



  }



`;







const QUERY_ALIMENTACION = `



  query($loteId: ID!) {



    consumosLoteV2(loteId: $loteId) {



      fecha



      alimentoNombre



      cantidadKg



      observacion



    }



  }



`;







// ============================================



// DETECTAR CONSULTAS DE CONTROL EN GRAPHQL



// ============================================







type TipoGraphQL = {



  kind: string;



  name: string | null;



  ofType?: TipoGraphQL | null;



};







type CampoGraphQL = {



  name: string;



  type: TipoGraphQL;



  args: {



    name: string;



    type: TipoGraphQL;



  }[];



};







const REFERENCIA_TIPO = `



  kind



  name



  ofType {



    kind



    name



    ofType {



      kind



      name



      ofType {



        kind



        name



      }



    }



  }



`;







const CONSULTA_ESQUEMA = `



  query {



    __schema {



      queryType {



        fields {



          name



          args {



            name



            type {



              ${REFERENCIA_TIPO}



            }



          }



          type {



            ${REFERENCIA_TIPO}



          }



        }



      }



    }



  }



`;







const CONSULTA_TIPO = `



  query($nombre: String!) {



    __type(name: $nombre) {



      fields {



        name



        args {



          name



          type {



            ${REFERENCIA_TIPO}



          }



        }



        type {



          ${REFERENCIA_TIPO}



        }



      }



    }



  }



`;







function tipoBase(tipo: TipoGraphQL): TipoGraphQL {



  let actual = tipo;







  while (actual.ofType) {



    actual = actual.ofType;



  }







  return actual;



}







function tipoObligatorio(tipo: TipoGraphQL): boolean {



  return tipo.kind === "NON_NULL";



}







function esCampoSimple(tipo: TipoGraphQL): boolean {



  return ["SCALAR", "ENUM"].includes(



    tipoBase(tipo).kind



  );



}







async function consultarCamposTipo(



  nombre: string



): Promise<CampoGraphQL[]> {



  const datos = await gql<{



    __type: {



      fields: CampoGraphQL[] | null;



    } | null;



  }>(



    CONSULTA_TIPO,



    { nombre }



  );







  if (!datos.__type?.fields) {



    throw new Error(



      `No fue posible consultar los campos de ${nombre}.`



    );



  }







  return datos.__type.fields;



}







async function seleccionTipo(



  nombre: string,



  profundidad: number



): Promise<string> {



  const campos = await consultarCamposTipo(nombre);







  const sinArgumentos = campos.filter(



    (campo) =>



      !campo.name.startsWith("__") &&



      !campo.args.some((arg) =>



        tipoObligatorio(arg.type)



      )



  );







  const simples = sinArgumentos



    .filter((campo) =>



      esCampoSimple(campo.type)



    )



    .slice(0, 24)



    .map((campo) => campo.name);







  const partes = [...simples];







  if (profundidad > 0) {



    const anidados = sinArgumentos



      .filter(



        (campo) =>



          tipoBase(campo.type).kind === "OBJECT" &&



          /registros|historial|bajas|mortalidad|tratamientos|conversiones|detalles|items|resultados/i.test(



            campo.name



          )



      )



      .slice(0, 2);







    for (const campo of anidados) {



      const tipo = tipoBase(campo.type).name;







      if (!tipo) continue;







      const seleccion = await seleccionTipo(



        tipo,



        profundidad - 1



      );







      if (seleccion !== "{ __typename }") {



        partes.push(



          `${campo.name} ${seleccion}`



        );



      }



    }



  }







  return partes.length



    ? `{ ${partes.join(" ")} }`



    : "{ __typename }";



}







function argumentoConsulta(



  campo: CampoGraphQL,



  loteId: number



): string | null {



  const opciones: string[] = [];



  let tieneLote = false;







  for (const argumento of campo.args) {



    const nombre = argumento.name;







    if (



      /^(loteId|idLote|lote_id|id_lote)$/i.test(nombre)



    ) {



      const clase = tipoBase(



        argumento.type



      ).name;







      if (



        !clase ||



        !["ID", "Int"].includes(clase)



      ) {



        return null;



      }







      opciones.push(`${nombre}: ${loteId}`);



      tieneLote = true;



    } else if (



      /^(fechaInicio|desde|inicio|fechaDesde|fecha_inicial)$/i.test(



        nombre



      )



    ) {



      opciones.push(



        `${nombre}: "${FECHA_INICIAL}"`



      );



    } else if (



      /^(fechaFin|hasta|fin|fechaHasta|fecha_final)$/i.test(



        nombre



      )



    ) {



      opciones.push(



        `${nombre}: "${hoyBolivia()}"`



      );



    } else if (



      tipoObligatorio(argumento.type)



    ) {



      // Evitamos consultas que exigen una fecha



      // individual u otro filtro obligatorio.



      return null;



    }



  }







  return tieneLote



    ? opciones.join(", ")



    : null;



}







function textoDato(valor: unknown): string {



  if (



    valor === null ||



    valor === undefined



  ) {



    return "";



  }







  if (



    typeof valor === "string" ||



    typeof valor === "number" ||



    typeof valor === "boolean"



  ) {



    return String(valor);



  }







  return JSON.stringify(valor);



}







function esObjeto(



  valor: unknown



): valor is Record<string, unknown> {



  return (



    typeof valor === "object" &&



    valor !== null &&



    !Array.isArray(valor)



  );



}







// ============================================



// CONVERTIR HISTORIAL REAL A TABLA



// ============================================







function convertirRegistros(



  valor: unknown,



  titulo: string



): Tabla {



  let registros: unknown[];







  if (Array.isArray(valor)) {



    registros = valor;



  } else if (esObjeto(valor)) {



    const lista = Object.entries(valor).find(



      ([nombre, dato]) =>



        Array.isArray(dato) &&



        /registros|historial|bajas|mortalidades|tratamientos|conversiones|items|resultados/i.test(



          nombre



        )



    );







    if (!lista) {



      throw new Error(



        `La consulta de ${titulo} no expone un historial para exportar.`



      );



    }







    registros = lista[1] as unknown[];



  } else {



    throw new Error(



      `La consulta de ${titulo} no devolvió una lista de registros.`



    );



  }







  const objetos = registros.filter(esObjeto);







  if (objetos.length !== registros.length) {



    throw new Error(



      `Los registros de ${titulo} no tienen el formato esperado.`



    );



  }







  const columnas = Array.from(



    new Set(



      objetos.flatMap((item) =>



        Object.keys(item).filter(



          (clave) =>



            !clave.startsWith("__") &&



            !esObjeto(item[clave]) &&



            !Array.isArray(item[clave])



        )



      )



    )



  );







  if (



    registros.length > 0 &&



    columnas.length === 0



  ) {



    throw new Error(



      `El historial de ${titulo} no contiene campos exportables.`



    );



  }







  return {



    titulo: `${titulo} del lote`,



    columnas: columnas.length



      ? columnas.map((clave) =>



          clave.replace(



            /([a-z])([A-Z])/g,



            "$1 $2"



          )



        )



      : ["Registros"],



    filas: objetos.map((objeto) =>



      columnas.map((clave) =>



        textoDato(objeto[clave])



      )



    ),



    nota:



      "Solo se incluyen datos devueltos por el sistema para este lote.",



  };



}







// ============================================



// REPORTES DE MORTALIDAD, CONVERSIÓN Y TRATAMIENTOS



// ============================================







async function reporteDinamico(



  tipo:



    | "mortalidad"



    | "conversion"



    | "tratamientos",



  loteId: number



): Promise<Tabla> {



  const nombres: Record<



    typeof tipo,



    string



  > = {



    mortalidad: "Mortalidad",



    conversion: "Conversión",



    tratamientos: "Tratamientos",



  };







  // Consultar los historiales correctos del lote.



  const campoCorrecto =



    tipo === "mortalidad"



      ? "bajasMortalidadLoteV2"



      : tipo === "conversion"



        ? "conversionesLoteV2"



        : "tratamientosLoteV2";







  const datos = await gql<{



    __schema: {



      queryType: {



        fields: CampoGraphQL[];



      };



    };



  }>(CONSULTA_ESQUEMA);







  const candidatos =



    datos.__schema.queryType.fields



      .filter(



        (campo) =>



          campo.name === campoCorrecto &&



          argumentoConsulta(



            campo,



            loteId



          ) !== null &&



          tipoBase(campo.type).kind ===



            "OBJECT"



      )



      .sort((a, b) => {



        const puntuacion = (



          campo: CampoGraphQL



        ) =>



          (/(historial|registros|lista)/i.test(



            campo.name



          )



            ? 4



            : 0) +



          (/lote/i.test(campo.name)



            ? 2



            : 0) +



          (campo.type.kind === "LIST" ||



          campo.type.ofType?.kind === "LIST"



            ? 3



            : 0);







        return puntuacion(b) - puntuacion(a);



      });







  if (!candidatos.length) {



    throw new Error(



      `El backend no expone una consulta de historial de ${nombres[tipo]} filtrada por lote. No se puede exportar todavía.`



    );



  }







  const errores: string[] = [];







  for (const campo of candidatos) {



    try {



      const tipoRetorno = tipoBase(



        campo.type



      ).name;







      if (!tipoRetorno) continue;







      const seleccion = await seleccionTipo(



        tipoRetorno,



        1



      );







      const argumentos = argumentoConsulta(



        campo,



        loteId



      );







      if (argumentos === null) continue;







      const consulta = `



        query {



          registrosInforme: ${campo.name}(



            ${argumentos}



          ) ${seleccion}



        }



      `;







      const resultado = await gql<{



        registrosInforme: unknown;



      }>(consulta);







      return convertirRegistros(



        resultado.registrosInforme,



        nombres[tipo]



      );



    } catch (error) {



      errores.push(



        error instanceof Error



          ? error.message



          : "Consulta incompatible."



      );



    }



  }







  throw new Error(



    `No se pudo exportar ${nombres[tipo]}: ${



      errores[0] ??



      "No hay consultas compatibles."



    }`



  );



}







// ============================================



// GENERAR OTROS REPORTES EXISTENTES



// ============================================











// ============================================



// MORTALIDAD: BAJAS INDIVIDUALES Y POR CABEZAS



// ============================================







type MovimientoMortalidadCabezasV2 = {



  id: string;



  tipo: string;



  cantidad: number;



  fecha: string;



  causa: string;



  observacion: string;



};







const QUERY_MOVIMIENTOS_MORTALIDAD_CABEZAS = `



  query MortalidadPorCabezas($loteId: ID!) {



    movimientosCabezasLoteV2(loteId: $loteId) {



      id



      tipo



      cantidad



      fecha



      causa



      observacion



    }



  }



`;







async function prepararMortalidadConCabezas(



  loteId: number



): Promise<Tabla> {



  const [individuales, grupales] = await Promise.all([



    reporteDinamico("mortalidad", loteId),







    gql<{



      movimientosCabezasLoteV2:



        MovimientoMortalidadCabezasV2[];



    }>(



      QUERY_MOVIMIENTOS_MORTALIDAD_CABEZAS,



      { loteId: String(loteId) }



    ),



  ]);







  if (



    !Array.isArray(



      grupales.movimientosCabezasLoteV2



    )



  ) {



    throw new Error(



      "No se obtuvo el historial de movimientos por cabezas."



    );



  }







  // Identificar las columnas del historial individual.



  const nombres = individuales.columnas.map(



    (nombre) =>



      nombre



        .toLowerCase()



        .normalize("NFD")



        .replace(/[\u0300-\u036f]/g, "")



        .replace(/[^a-z0-9]/g, "")



  );







  const dato = (



    fila: string[],



    ...campos: string[]



  ): string => {



    const posicion = nombres.findIndex(



      (nombre) => campos.includes(nombre)



    );







    return posicion === -1



      ? ""



      : fila[posicion] ?? "";



  };







  const hasta = hoyBolivia();







  // ==========================================



  // BAJAS DE BOVINOS CON FICHA INDIVIDUAL



  // ==========================================







  const filasIndividuales = individuales.filas



    .map((fila) => {



      const fecha = dato(



        fila,



        "fecha",



        "fechabaja"



      );







      if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {



        throw new Error(



          "Una baja individual no tiene fecha válida."



        );



      }







      const identificador = dato(fila, "id");







      const codigo = dato(



        fila,



        "ganadocodigo",



        "codigoganado",



        "codigo"



      );







      return [



        fecha,



        "Baja individual",



        "1",



        codigo ||



          (identificador



            ? `Baja #${identificador}`



            : "Sin referencia"),



        dato(fila, "causa", "motivo") ||



          "No disponible",



        dato(



          fila,



          "observacion",



          "observaciones"



        ),



      ];



    })



    .filter(



      (fila) =>



        fila[0] >= FECHA_INICIAL &&



        fila[0] <= hasta



    );







  // ==========================================



  // BAJAS REGISTRADAS POR CANTIDAD DE CABEZAS



  // ==========================================







  const idsVistos = new Set<string>();







  const filasCabezas =



    grupales.movimientosCabezasLoteV2



      .filter(



        (movimiento) =>



          movimiento.tipo === "BAJA"



      )



      .map((movimiento) => {



        if (



          !/^\d{4}-\d{2}-\d{2}$/.test(



            movimiento.fecha



          ) ||



          !Number.isSafeInteger(



            movimiento.cantidad



          ) ||



          movimiento.cantidad <= 0 ||



          idsVistos.has(movimiento.id)



        ) {



          throw new Error(



            "Movimiento de baja inválido o duplicado."



          );



        }







        idsVistos.add(movimiento.id);







        return [



          movimiento.fecha,



          "Baja por cabezas",



          String(movimiento.cantidad),



          `Movimiento #${movimiento.id}`,



          movimiento.causa || "Sin especificar",



          movimiento.observacion || "",



        ];



      })



      .filter(



        (fila) =>



          fila[0] >= FECHA_INICIAL &&



          fila[0] <= hasta



      );







  // Mostrar ambas modalidades por separado.



  const filas = [



    ...filasIndividuales,



    ...filasCabezas,



  ].sort(



    (a, b) => b[0].localeCompare(a[0])



  );







  return {



    titulo: "Mortalidad del lote",







    columnas: [



      "Fecha",



      "Modalidad",



      "Bovinos dados de baja",



      "Bovino / referencia",



      "Causa",



      "Observación",



    ],







    filas,







    nota:



      "Las bajas individuales y las bajas por " +



      "cabezas se presentan separadas. No se " +



      "suman automáticamente porque ambas " +



      "modalidades no comparten una clave de " +



      "conciliación. La causa y observación " +



      "de cada baja grupal provienen de los " +



      "movimientos reales registrados en el lote.",



  };



}







async function prepararReporteBase(



  tipo: Tipo,



  loteId: number



): Promise<Tabla> {



  if (tipo === "mortalidad") {



    return prepararMortalidadConCabezas(loteId);



  }







  if (



    tipo === "conversion" ||



    tipo === "tratamientos"



  ) {



    return reporteDinamico(tipo, loteId);



  }







  const variables = {



    loteId: String(loteId),



    desde: FECHA_INICIAL,



    hasta: hoyBolivia(),



  };







  if (tipo === "pesos") {



    const datos = await gql<{



      pesajesLoteV2: PesajeIndividualInforme[];



      pesajesGrupalesLoteV2: PesajeGrupalInforme[];



    }>(



      QUERY_PESOS,



      { loteId: String(loteId) }



    );







    if (



      !Array.isArray(datos.pesajesLoteV2) ||



      !Array.isArray(datos.pesajesGrupalesLoteV2)



    ) {



      throw new Error(



        "No se obtuvo el historial completo de pesos."



      );



    }







    const filas: string[][] = [



      ...datos.pesajesLoteV2



        .filter(



          (p) =>



            p.fechaPesaje >= FECHA_INICIAL &&



            p.fechaPesaje <= variables.hasta



        )



        .map((p) => [



          p.fechaPesaje,



          "Individual",



          `${p.ganadoCodigo} - ${p.ganadoNombre ?? ""}`,



          "1",



          p.peso,



          p.observacion ?? "",



        ]),







      ...datos.pesajesGrupalesLoteV2



        .filter(



          (p) =>



            p.fechaPesaje >= FECHA_INICIAL &&



            p.fechaPesaje <= variables.hasta



        )



        .map((p) => [



          p.fechaPesaje,



          "Grupal (promedio)",



          "Lote completo o grupo pesado",



          String(p.cantidadBovinos),



          p.pesoPromedioKg,



          p.observacion ?? "",



        ]),



    ];







    filas.sort((a, b) =>



      b[0].localeCompare(a[0])



    );







    return {



      titulo: "Historial de pesos del lote",



      columnas: [



        "Fecha",



        "Tipo de pesaje",



        "Bovino / grupo",



        "Cantidad bovinos",



        "Peso (kg)",



        "Observación",



      ],



      filas,



      nota:



        "En los pesajes grupales, el peso corresponde " +



        "al promedio por bovino; no es el peso total del grupo.",



    };



  }







  if (tipo === "general") {



    const [resultado, adicionales, detalle] =



      await Promise.all([



        gql<{



          balanceEconomicoLoteV2: Balance;



        }>(QUERY_BALANCE, variables),







        gql<{



          ingresosAdicionalesLoteV2: Extra[];



        }>(QUERY_EXTRAS, variables),







        gql<{



          resumenIngresosLoteV2: {



            ventas: Venta[];



            cobros: Cobro[];



          };



        }>(QUERY_VENTAS, variables),



      ]);







    const balance =



      resultado.balanceEconomicoLoteV2;







    const extras =



      adicionales.ingresosAdicionalesLoteV2.reduce(



        (total, item) =>



          total + Number(item.total),



        0



      );







    if (!Number.isFinite(extras)) {



      throw new Error(



        "Hay importes inválidos en ingresos adicionales."



      );



    }







    const ventasDetalle =



      detalle.resumenIngresosLoteV2.ventas;







    const cobrosDetalle =



      detalle.resumenIngresosLoteV2.cobros;







    const faltaDetalleVentas =



      Number(balance.ventasPeriodo) !== 0 &&



      ventasDetalle.length === 0;







    const faltaDetalleCobros =



      Number(balance.cobrosPeriodo) !== 0 &&



      cobrosDetalle.length === 0;







    const pendiente =



      faltaDetalleVentas ||



      faltaDetalleCobros;







    return {



      titulo: "Resumen general del lote",







      columnas: ["Concepto", "Valor"],







      filas: [



        [



          "Ventas según balance Bs",



          balance.ventasPeriodo,



        ],



        [



          "Cobros según balance Bs",



          balance.cobrosPeriodo,



        ],



        [



          "Ingresos adicionales Bs",



          extras.toFixed(2),



        ],



        [



          "Gastos operativos reconocidos Bs",



          balance.gastosPeriodo,



        ],



        [



          "Gastos directos Bs",



          balance.gastosDirectosPeriodo,



        ],



        [



          "Gastos asignados a animales Bs",



          balance.gastosAnimalesPeriodo,



        ],



        [



          "Costo compra bovinos vendidos Bs",



          balance.costoCompraVendidos,



        ],



        [



          "Flujo operativo parcial Bs",



          balance.flujoOperativoParcial,



        ],



        [



          "Margen estimado según balance Bs",



          balance.margenEstimadoPeriodo ??



            "No calculado",



        ],



        [



          "Saldo pendiente de cobro Bs",



          balance.saldoPendienteActual,



        ],



        [



          "Bovinos vendidos (total)",



          String(balance.animalesVendidosPeriodo),



        ],



        [



          "Bovinos sin costo de compra",



          String(balance.animalesSinCostoCompra),



        ],



        [



          "Ventas individuales con ficha",



          String(ventasDetalle.length),



        ],



        [



          "Cobros individuales con ficha",



          String(cobrosDetalle.length),



        ],



        [



          "Estado de conciliación",



          pendiente



            ? "PENDIENTE: faltan detalles de ventas o cobros"



            : "Requiere verificación de importes",



        ],



      ],







      nota:



        "Los indicadores financieros provienen del " +



        "balance del backend. El flujo operativo " +



        "parcial no equivale a utilidad neta. " +



        "El costo de compra de bovinos vendidos " +



        "no debe duplicarse como gasto operativo." +



        (pendiente



          ? " ATENCION: existen cifras en el balance " +



            "sin registros en el historial detallado."



          : ""),



    };



  }







  if (tipo === "ventas") {



    const [resultado, datosCabezas] = await Promise.all([



      gql<{



        resumenIngresosLoteV2: { ventas: Venta[] };



      }>(QUERY_VENTAS, variables),







      gql<DatosPorCabezasReporte>(



        QUERY_CABEZAS_REPORTES,



        { loteId: String(loteId) }



      ),



    ]);







    const grupos = conciliarVentasPorCabezas(



      datosCabezas,



      FECHA_INICIAL,



      variables.hasta



    );







    const numerosCabezas = new Set(



      grupos.map((g) => g.venta.numeroVenta)



    );







    const filas: string[][] = [



      ...resultado.resumenIngresosLoteV2.ventas



        .filter(



          (v) => !numerosCabezas.has(v.numeroVenta)



        )



        .map((venta) => [



          venta.fechaVenta,



          venta.numeroVenta,



          `Individual: ${venta.ganadoCodigo}`,



          venta.ganadoNombre ?? "",



          venta.precioVenta,



          venta.cobrado,



          venta.pendiente,



        ]),







      ...grupos.map(({ venta, balance, fecha }) => [



        fecha,



        venta.numeroVenta,



        "Venta por cabezas",







`${balance.cantidadVendida} ${



  balance.cantidadVendida === 1 ? "bovino" : "bovinos"



}`,







      ]),



    ];







    filas.sort(



      (a, b) => b[0].localeCompare(a[0])



    );







    return {



      titulo: "Ventas del lote",







      columnas: [



        "Fecha",



        "Venta",



        "Modalidad",



        "Bovino / cantidad",



        "Vendido Bs",



        "Cobrado Bs",



        "Pendiente Bs",



      ],







      filas,







      nota:



        "Las ventas por cabezas se presentan por " +



        "operación, sin inventar fichas individuales " +



        "ni duplicar ventas.",



    };



  }







  if (tipo === "gastos") {



    const gastos =



      await listarGastosOperativos();







    const filas: string[][] = [];







    for (const gasto of gastos) {



      if (



        gasto.fechaGasto < FECHA_INICIAL ||



        gasto.fechaGasto > variables.hasta



      ) {



        continue;



      }







      for (



        const detalle of gasto.distribuciones



      ) {



        if (



          String(detalle.loteId) ===



          String(loteId)



        ) {



          filas.push([



            gasto.fechaGasto,



            gasto.categoriaNombre,



            gasto.concepto,



            detalle.montoAsignado,



            gasto.descripcion || "",



          ]);



        }



      }



    }







    return {



      titulo: "Gastos del lote",



      columnas: [



        "Fecha",



        "Categoría",



        "Concepto",



        "Monto Bs",



        "Descripción",



      ],



      filas,



    };



  }







  if (tipo === "ingresos") {



    const [resultado, adicionales, datosCabezas] =



      await Promise.all([



        gql<{



          resumenIngresosLoteV2: { cobros: Cobro[] };



        }>(QUERY_VENTAS, variables),







        gql<{



          ingresosAdicionalesLoteV2: Extra[];



        }>(QUERY_EXTRAS, variables),







        gql<DatosPorCabezasReporte>(



          QUERY_CABEZAS_REPORTES,



          { loteId: String(loteId) }



        ),



      ]);







    // Buscar las ventas del lote.



    // Los cobros se filtran por la fecha real del pago.



    const grupos = conciliarVentasPorCabezas(



      datosCabezas,



      "1900-01-01",



      "9999-12-31"



    );







    // Consultar los pagos originales de cada venta.



    const historiales = await Promise.all(



      grupos.map(async ({ venta, balance }) => {



        const respuesta = await gql<{



          historialVentaCabezasV2:



            HistorialCobrosCabezasReporte;



        }>(



          QUERY_HISTORIAL_COBROS_CABEZAS,



          { ventaId: balance.ventaId }



        );







        const historial =



          respuesta.historialVentaCabezasV2;







        if (



          !historial ||



          String(historial.ventaId) !==



            String(balance.ventaId) ||



          historial.numeroVenta !==



            venta.numeroVenta ||



          !Array.isArray(historial.cobros)



        ) {



          throw new Error(



            `Historial incompleto de la venta ${venta.numeroVenta}.`



          );



        }







        // Verificar contra el balance.



        const totalReal = historial.cobros.reduce(



          (suma, cobro) =>



            suma + Number(cobro.monto),



          0



        );







        if (



          !Number.isFinite(totalReal) ||



          Math.round(totalReal * 100) !==



            Math.round(



              Number(balance.cobrado) * 100



            )



        ) {



          throw new Error(



            `Los cobros de ${venta.numeroVenta} no ` +



            "coinciden con el balance. Revisa la conciliación."



          );



        }







        return { venta, balance, historial };



      })



    );







    // Evitar duplicar ventas de cabezas en



    // los cobros individuales.



    const numerosCabezas = new Set(



      grupos.map(



        ({ venta }) => venta.numeroVenta



      )



    );







    const filasIndividuales =



      resultado.resumenIngresosLoteV2.cobros



        .filter(



          (cobro) =>



            !numerosCabezas.has(



              cobro.numeroVenta



            )



        )



        .map((cobro) => [



          cobro.fecha,



          "Cobro individual",



          `Venta ${cobro.numeroVenta} · ${cobro.ganadoCodigo}`,



          cobro.monto,



          cobro.medio,



          cobro.observacion ?? "",



        ]);







    // Cobros reales de ventas por cabezas.



    const filasCabezas = historiales.flatMap(



      ({ venta, balance, historial }) =>



        historial.cobros



          .filter(



            (cobro) =>



              cobro.fecha >= variables.desde &&



              cobro.fecha <= variables.hasta



          )



          .map((cobro) => [



            cobro.fecha,



            "Cobro por cabezas",



            `Venta ${venta.numeroVenta} · ${balance.cantidadVendida} ${



              balance.cantidadVendida === 1



                ? "bovino"



                : "bovinos"



            }`,



            cobro.monto,



            cobro.medio === "EFECTIVO"



              ? "Efectivo"



              : cobro.medio,



            cobro.observacion ?? "",



          ])



    );







    // Ingresos adicionales del lote.



    const filasExtras =



      adicionales.ingresosAdicionalesLoteV2.map(



        (extra) => [



          extra.fecha,



          extra.categoria,



          extra.concepto,



          extra.total,



          "",



          extra.observacion,



        ]



      );







    const filas = [



      ...filasIndividuales,



      ...filasCabezas,



      ...filasExtras,



    ];







    filas.sort(



      (a, b) => b[0].localeCompare(a[0])



    );







    return {



      titulo: "Ingresos del lote",







      columnas: [



        "Fecha",



        "Tipo",



        "Concepto",



        "Importe Bs",



        "Medio",



        "Observación",



      ],







      filas,







      nota:



        "Los cobros por cabezas provienen de " +



        "movimientos reales y se filtran por " +



        "la fecha de cada pago, sin duplicar " +



        "saldos acumulados.",



    };



  }







  const alimentacion = await gql<{



    consumosLoteV2: Consumo[];



  }>(



    QUERY_ALIMENTACION,



    {



      loteId: String(loteId),



    }



  );







  return {



    titulo: "Alimentación del lote",



    columnas: [



      "Fecha",



      "Alimento",



      "Consumo kg",



      "Observación",



    ],



    filas: alimentacion.consumosLoteV2



      .filter(



        (consumo) =>



          consumo.fecha >= FECHA_INICIAL &&



          consumo.fecha <= variables.hasta



      )



      .map((consumo) => [



        consumo.fecha,



        consumo.alimentoNombre,



        consumo.cantidadKg,



        consumo.observacion ?? "",



      ]),



  };



}







// ============================================



// EXPORTAR CSV PARA EXCEL



// ============================================







function celdaCsv(texto: string): string {



  const seguro = /^\s*[=+\-@]/.test(texto)



    ? `'${texto}`



    : texto;







  return `"${seguro.replace(/"/g, '""')}"`;



}







function exportarCsv(



  tabla: Tabla,



  loteId: number,



  tipo: Tipo



): void {



  const contenido =



    "\uFEFF" +



    [tabla.columnas, ...tabla.filas]



      .map((fila) =>



        fila.map(celdaCsv).join(";")



      )



      .join("\r\n");







  const url = URL.createObjectURL(



    new Blob([contenido], {



      type: "text/csv;charset=utf-8",



    })



  );







  const enlace =



    document.createElement("a");







  enlace.href = url;



  enlace.download =



    `${tipo}-lote-${loteId}.csv`;







  document.body.appendChild(enlace);



  enlace.click();



  enlace.remove();







  URL.revokeObjectURL(url);



}







// ============================================



// EXPORTACIÓN MEDIANTE IMPRESIÓN A PDF



// ============================================







function htmlSeguro(valor: string): string {



  return valor



    .replace(/&/g, "&amp;")



    .replace(/</g, "&lt;")



    .replace(/>/g, "&gt;")



    .replace(/"/g, "&quot;")



    .replace(/'/g, "&#39;");



}







function mostrarInforme(



  ventana: Window,



  tabla: Tabla,



  loteId: number,
  origen: string



): void {



  const filas = tabla.filas.length



    ? tabla.filas



    : [



        [



          "Sin registros",



          ...tabla.columnas



            .slice(1)



            .map(() => ""),



        ],



      ];







  const pagina = `



    <!doctype html>



    <html lang="es">



      <head>



        <meta charset="utf-8"/>



        <title>${htmlSeguro(tabla.titulo)}</title>



        <style>



          body {



            font-family: Arial, sans-serif;



            color: #1c2c50;



            padding: 24px;



          }



          h1 { font-size: 22px; }



          p { font-size: 12px; }



          table {



            width: 100%;



            border-collapse: collapse;



            font-size: 10px;



          }



          th, td {



            border: 1px solid #cbd5e1;



            padding: 7px;



            text-align: left;



            word-break: break-word;



          }



          th {



            background: #1c2c50;



            color: #fff;



          }



          tr:nth-child(even) {



            background: #f5f6f8;



          }



          @page {



            size: A4 landscape;



            margin: 15mm;



          }



        </style>



      </head>



      <body>



        <h1>${htmlSeguro(tabla.titulo)}</h1>



        <p>



          BoviMec-V2 · Lote ${loteId}



          · Emitido ${hoyBolivia()}



        </p>



        <table>



          <thead>



            <tr>



              ${tabla.columnas



                .map(



                  (columna) =>



                    `<th>${htmlSeguro(columna)}</th>`



                )



                .join("")}



            </tr>



          </thead>



          <tbody>



            ${filas



              .map(



                (fila) => `



                <tr>



                  ${fila



                    .map(



                      (celda) =>



                        `<td>${htmlSeguro(celda)}</td>`



                    )



                    .join("")}



                </tr>



              `



              )



              .join("")}



          </tbody>



        </table>



        ${



          tabla.nota



            ? `<p>${htmlSeguro(tabla.nota)}</p>`



            : ""



        }



      </body>



    </html>



  `;







  ventana.document.open();
  ventana.document.write(pagina);
  agregarNavegacionImpresion(ventana, origen, "Volver a reportes");
  ventana.document.close();
  ventana.focus();



}







// ============================================



// COMPONENTE PRINCIPAL



// ============================================











type ConciliacionResumenV2 = {



  resumenCabezasLoteV2: {



    cantidadInicial: number;



    bajas: number;



    ventasConfirmadas: number;



    cabezasActuales: number;



    modoCompatible: boolean;



  };



  balanceEconomicoLoteV2: {



    flujoOperativoParcial: string;



    costoCompraVendidos: string;



    margenEstimadoPeriodo: string | null;



  };



};







const QUERY_CONCILIACION_RESUMEN_V2 = `



  query ConciliacionResumenV2(



    $loteId: ID!



    $inicio: Date!



    $fin: Date!



  ) {



    resumenCabezasLoteV2(loteId: $loteId) {



      cantidadInicial



      bajas



      ventasConfirmadas



      cabezasActuales



      modoCompatible



    }







    balanceEconomicoLoteV2(



      loteId: $loteId



      fechaInicio: $inicio



      fechaFin: $fin



    ) {



      flujoOperativoParcial



      costoCompraVendidos



      margenEstimadoPeriodo



    }



  }



`;







async function prepararReporte(



  tipo: Tipo,



  loteId: number



): Promise<Tabla> {
  if (tipo === "mensual") {
    return prepararBalanceMensualV2(
      loteId,
      gql,
      hoyBolivia
    );
  }




  const base = await prepararReporteBase(tipo, loteId);







  // Aclarar la naturaleza de las compras en Gastos.



  if (tipo === "gastos") {



    return {



      ...base,



      nota:



        "Las compras de ganado registradas como " +



        "gasto de origen corresponden a adquisiciones " +



        "de inventario. No deben duplicarse como " +



        "gastos operativos al calcular el margen.",



    };



  }







  // Conservar todos los demás reportes originales.



  if (tipo !== "general") {



    return base;



  }







  const datos = await gql<ConciliacionResumenV2>(



    QUERY_CONCILIACION_RESUMEN_V2,



    {



      loteId: String(loteId),



      inicio: FECHA_INICIAL,



      fin: hoyBolivia(),



    }



  );









  // BOVIMEC_VALORACION_RESUMEN_FIX

  const respuestaValoracion = await gql<{

    valoracionCabezasLoteV2: {

      comprasRegistradas: number;

      cabezasCompradas: number;

      compraTotal: string;

      precioUnitarioUniforme: string | null;

      costoBajasEstimado: string | null;

      valorInventarioEstimado: string | null;

      conciliado: boolean;

      observacion: string;

    };

  }>(

    `

      query ValoracionParaReporte($loteId: ID!) {

        valoracionCabezasLoteV2(loteId: $loteId) {

          comprasRegistradas

          cabezasCompradas

          compraTotal

          precioUnitarioUniforme

          costoBajasEstimado

          valorInventarioEstimado

          conciliado

          observacion

        }

      }

    `,

    { loteId: String(loteId) }

  );



  const valoracion =

    respuestaValoracion.valoracionCabezasLoteV2;



  if (!valoracion) {

    throw new Error(

      "El backend no devolvió la valoración del lote."

    );

  }



  const cabezas = datos.resumenCabezasLoteV2;



  const balance = datos.balanceEconomicoLoteV2;







  if (!cabezas || !balance) {



    throw new Error(



      "No se pudo conciliar el resumen financiero."



    );



  }







  const cantidades = [



    cabezas.cantidadInicial,



    cabezas.bajas,



    cabezas.ventasConfirmadas,



    cabezas.cabezasActuales,



  ];







  if (



    cabezas.modoCompatible &&



    !cantidades.every(



      (cantidad) =>



        Number.isSafeInteger(cantidad) &&



        cantidad >= 0



    )



  ) {



    throw new Error(



      "El balance contiene cantidades de ganado inválidas."



    );



  }







  const conciliado =



    cabezas.cantidadInicial ===



    cabezas.ventasConfirmadas +



      cabezas.bajas +



      cabezas.cabezasActuales;







  // Quitar indicadores antiguos que podrían



  // duplicar o recalcular incorrectamente el flujo.



  const filas = base.filas



    .filter(



      ([concepto]) =>



        !/^(flujo (registrado|operativo parcial)|costo.*compra.*vendid|margen estimado|estado de conciliaci[oó]n)/i.test(



          concepto



        )



    )



    .map((fila) =>



      /^gastos bs$/i.test(fila[0])



        ? [



            "Gastos operativos según balance Bs",



            fila[1],



          ]



        : fila



    );







  // Indicadores económicos reales de Django.



  filas.push(



    [



      "Flujo operativo parcial según balance Bs",



      balance.flujoOperativoParcial,



    ],



    [



      "Costo de compra de vendidos Bs",



      balance.costoCompraVendidos,



    ],



    [



      "Margen estimado según balance Bs",



      balance.margenEstimadoPeriodo ??



        "No calculable",



    ]



  );







  // Agregar cantidades solamente cuando el lote



  // utiliza la modalidad compatible de cabezas.



  if (cabezas.modoCompatible) {



    filas.push(



      [



        "Cabezas iniciales",



        String(cabezas.cantidadInicial),



      ],



      [



        "Cabezas vendidas",



        String(cabezas.ventasConfirmadas),



      ],



      [



        "Cabezas dadas de baja",



        String(cabezas.bajas),



      ],



      [



        "Cabezas restantes",



        String(cabezas.cabezasActuales),



      ],



      [



        "Conciliación de cabezas",



        conciliado



          ? "COINCIDE"



          : "PENDIENTE DE REVISIÓN",



      ]



    );



  }









  // Compras e inventario al costo histórico.

  if (valoracion.comprasRegistradas > 0) {

    filas.push(

      [

        "Compras colectivas registradas",

        String(valoracion.comprasRegistradas),

      ],

      [

        "Cabezas compradas",

        String(valoracion.cabezasCompradas),

      ],

      [

        "Inversión en compra de ganado Bs",

        valoracion.compraTotal,

      ],

      [

        "Precio de compra uniforme Bs",

        valoracion.precioUnitarioUniforme ??

          "No calculable",

      ],

      [

        "Costo estimado de bajas Bs",

        valoracion.costoBajasEstimado ??

          "No calculable",

      ],

      [

        "Valor inventario restante al costo Bs",

        valoracion.valorInventarioEstimado ??

          "No calculable",

      ],

      [

        "Conciliación del costo de compra",

        valoracion.conciliado

          ? "COINCIDE"

          : "PENDIENTE",

      ],

      [

        "Observación de valoración",

        valoracion.observacion,

      ]

    );

  } else {

    filas.push(

      [

        "Compras colectivas registradas",

        "0",

      ],

      [

        "Valoración del inventario",

        "No calculable: sin compras colectivas",

      ]

    );

  }



  return {



    ...base,



    filas,



    nota:



      "Las compras de ganado pueden aparecer como " +



      "gasto de origen, pero sus costos no deben " +



      "descontarse por duplicado. El flujo parcial " +



      "y el margen estimado provienen del backend; " +



      "no equivalen a utilidad neta. La conciliación " +



      "de cabezas corresponde a movimientos del lote " +



      "y no valida las fichas individuales.",



  };



}







export default function GestionReportesV2({



  loteId,
  archivado = false,



}: Props) {



  const [generando, setGenerando] =



    useState<string | null>(null);







  const [error, setError] =



    useState("");







  const [mensaje, setMensaje] =



    useState("");







  async function exportar(



    tipo: Tipo,



    formato: Formato



  ): Promise<void> {



    if (generando) return;







    setError("");



    setMensaje("");







    if (



      !Number.isSafeInteger(loteId) ||



      loteId < 1



    ) {



      setError("El lote no es válido.");



      return;



    }







    const origen = window.location.href;
    const ventana =



      formato === "pdf"



        ? window.open("", "_blank")



        : null;







    if (



      formato === "pdf" &&



      !ventana



    ) {



      setError(



        "Permite ventanas emergentes para ver el informe."



      );



      return;



    }







    setGenerando(`${tipo}-${formato}`);







    try {



      const tabla = await prepararReporte(



        tipo,



        loteId



      );







      if (



        formato === "pdf" &&



        ventana



      ) {



        mostrarInforme(



          ventana,



          archivado ? { ...tabla, titulo: `${tabla.titulo} · Lote no disponible` } : tabla,



          loteId,
          origen



        );







        setMensaje(



          "Informe abierto. Puedes imprimirlo o guardarlo como PDF desde esa pestaña."



        );



      } else {



        exportarCsv(



          tabla,



          loteId,



          tipo



        );







        setMensaje(



          "Archivo CSV descargado para abrirlo en Excel."



        );



      }



    } catch (fallo) {



      ventana?.close();







      setError(



        fallo instanceof Error



          ? fallo.message



          : "Error al generar el reporte."



      );



    } finally {



      setGenerando(null);



    }



  }







  return (



    <div className="space-y-4 pb-8">







      {/* ENCABEZADO AZUL */}



      <header className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-[#1c2c50] to-[#3c5c86] px-6 py-7 text-white">



        <div className="rounded-2xl bg-white/15 p-4">



          <Download size={26} />



        </div>







        <div>



          <h2 className="text-xl font-bold">



            Exportar reportes



          </h2>







          <p className="mt-1 text-sm text-slate-200">



            Elige el reporte y el formato que necesitas



          </p>



        </div>



      </header>







      {error && (



        <p



          role="alert"



          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"



        >



          {error}



        </p>



      )}







      {mensaje && (



        <p



          role="status"



          className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800"



        >



          {mensaje}



        </p>



      )}







      {/* LISTADO EXCLUSIVO DE REPORTES */}



      <div className="space-y-3">



        {REPORTES.map((reporte) => {



          const Icono = reporte.icono;



          const id = reporte.id;







          return (



            <article



              key={id}



              className="flex items-center gap-3 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5"



            >



              <div



                className={`shrink-0 rounded-2xl p-3 ${reporte.fondo} ${reporte.color}`}



              >



                <Icono size={24} />



              </div>







              <div className="min-w-0 flex-1">



                <h3 className="font-bold text-slate-900">



                  {reporte.titulo}



                </h3>







                <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">



                  {reporte.descripcion}



                </p>



              </div>







              <div className="flex shrink-0 gap-2">







                {/* VISTA DEL INFORME */}



                <button



                  type="button"



                  disabled={Boolean(generando)}



                  onClick={() =>



                    void exportar(id, "pdf")



                  }



                  className="flex min-w-14 flex-col items-center gap-1 rounded-xl border border-orange-200 bg-orange-50 px-2 py-3 text-xs font-medium text-orange-700 disabled:opacity-40"



                  title="Abrir el informe para revisarlo"



                >



                  {generando === `${id}-pdf` ? (



                    <LoaderCircle



                      size={19}



                      className="animate-spin"



                    />



                  ) : (



                    <FileText size={19} />



                  )}



                  Ver informe



                </button>







                {/* BOTÓN EXCEL */}



                <button



                  type="button"



                  disabled={Boolean(generando)}



                  onClick={() =>



                    void exportar(id, "excel")



                  }



                  className="flex min-w-14 flex-col items-center gap-1 rounded-xl border border-teal-200 bg-teal-50 px-2 py-3 text-xs font-medium text-teal-700 disabled:opacity-40"



                  title="Descargar archivo CSV para Excel"



                >



                  {generando === `${id}-excel` ? (



                    <LoaderCircle



                      size={19}



                      className="animate-spin"



                    />



                  ) : (



                    <FileSpreadsheet size={19} />



                  )}



                  Excel



                </button>



              </div>



            </article>



          );



        })}



      </div>







      <p className="px-2 text-xs text-slate-500">



        Los informes contienen únicamente datos



        registrados en el lote. Puedes revisar el informe antes de imprimirlo



        o guardarlo como PDF. Excel descarga un CSV compatible.



      </p>



    </div>



  );



}
