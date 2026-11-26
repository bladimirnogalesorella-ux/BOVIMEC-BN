
import { useEffect, useState } from "react";
import "./styles/BoviMecControlV2.css";
import "./styles/InicioGanadero.css";
import {
  Link,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  Activity,
  Beef,
  Bell,
  BookOpen,
  Calculator,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  HeartPulse,
  House,
  LayoutGrid,
  Lightbulb,
  LogOut,
  Menu,
  Package,
  Pencil,
  Plus,
  Receipt,
  RefreshCw,
  Scale,
  Settings,
  Shield,
  ShoppingCart,
  Trash2,
  UserRound,
  Wallet,
  X,
} from "lucide-react";






import ResumenConversionRealV2 from "./components/lotes/ResumenConversionRealV2";



import BalanceGeneralInicioV2 from "./components/inicio/BalanceGeneralInicioV2";
import GestionReportesV2 from "./components/lotes/GestionReportesV2";
import ComprasGanadoPage from "./pages/compras/ComprasGanadoPage";
import BalanceEconomicoLoteV2 from "./components/lotes/BalanceEconomicoLoteV2";
import IngresosLoteV2 from "./components/lotes/IngresosLoteV2";
import VentasLoteV2 from "./components/lotes/VentasLoteV2";
import GastosLoteV2 from "./components/lotes/GastosLoteV2";
import GestionBodegaV2 from "./components/lotes/GestionBodegaV2";
import ControlConversionV2 from "./components/lotes/ControlConversionV2";
import InformeControlConversionV2, { InformeSemanalConversionV2 } from "./components/lotes/InformeControlConversionV2";
import { ResumenSexoInicialLote } from "./components/lotes/SexoInicialLote";
import ControlTratamientosV2 from "./components/lotes/ControlTratamientosV2";
import ControlMortalidadV2 from "./components/lotes/ControlMortalidadV2";
import ControlAlimentacionV2 from "./components/lotes/ControlAlimentacionV2";
import ControlPesosV2 from "./components/lotes/ControlPesosV2";

import Login from "./pages/auth/Login";
import RutaProtegida from "./components/layout/RutaProtegida";
import EnlaceVolver from "./components/layout/EnlaceVolver";
import GanadoPage from "./pages/ganado/GanadoPage";
import RecursosBoviMec from "./pages/recursos/RecursosBoviMec";
import { cerrarSesion } from "./services/authService";

import FormularioLote from "./components/lotes/FormularioLote";
import FormularioEditarLote from "./components/lotes/FormularioEditarLote";
import DetalleAnimales from "./components/lotes/DetalleLote";

import {
  archivarLote,
  obtenerLotesAdministrativos,
  obtenerResumenCabezasLoteV2,
  type LoteAdministrativo,
  type ResumenCabezasLoteV2,
} from "./services/lotesService";

// ============================================
// CONSULTA CENTRAL DE LOTES
// ============================================

function useLotes() {
  const [lotes, setLotes] = useState<LoteAdministrativo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        const datos = await obtenerLotesAdministrativos(
          controlador.signal
        );

        if (!controlador.signal.aborted) {
          setLotes(datos);
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron consultar los lotes."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargar();
    return () => controlador.abort();
  }, [recarga]);

  return {
    lotes,
    cargando,
    error,
    actualizar: () => setRecarga((n) => n + 1),
  };
}

// ============================================
// MENÚ DESPLEGABLE DEL INICIO
// ============================================

const opcionesMenu = [
  {
    grupo: "APRENDER",
    opciones: [
      ["Manejo de Ganado", BookOpen, "/recursos/manejo"],
      ["Preguntas y Respuestas", CircleHelp, "/recursos/preguntas"],
      ["Recomendaciones", Lightbulb, "/recursos/recomendaciones"],
      ["Enfermedades comunes", HeartPulse, "/recursos/enfermedades"],
    ],
  },
] as const;

function MenuInicio({
  cerrar,
}: {
  cerrar: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <button
        aria-label="Cerrar menú"
        type="button"
        className="absolute inset-0 bg-black/60"
        onClick={cerrar}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-inicio-titulo"
        onKeyDown={(evento) => { if (evento.key === "Escape") cerrar(); }}
        className="relative z-10 max-h-[88vh] w-full overflow-y-auto rounded-t-[36px] bg-white px-6 pb-10 pt-4 shadow-xl"
      >
        <div className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-slate-300" />

        <div className="mx-auto max-w-xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="menu-inicio-titulo" className="text-lg font-bold">Menú</h2>
            <button type="button" autoFocus onClick={cerrar} aria-label="Cerrar menú"
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-100">
              <X size={21} />
            </button>
          </div>
          {/* COMPRAS EN EL MENÚ PRINCIPAL */}
          <div className="mb-5 border-b border-slate-200 pb-4">
            <p className="mb-3 text-xs font-semibold tracking-widest text-slate-400">
              GESTIÓN GANADERA
            </p>

            <Link
              to="/compras"
              className="flex items-center gap-4 rounded-2xl bg-yellow-50 p-3 text-left transition hover:bg-yellow-100"
            >
              <span className="rounded-xl bg-yellow-200 p-3 text-slate-900">
                <ShoppingCart size={21} />
              </span>

              <span className="flex-1 text-base font-semibold text-slate-900">
                Compras de ganado
              </span>

              <ChevronRight
                size={19}
                className="text-slate-500"
              />
            </Link>
          </div>

          {/* OPCIONES EXISTENTES */}
          {opcionesMenu.map((grupo) => (
            <div
              key={grupo.grupo}
              className="mb-5 border-b border-slate-200 pb-4"
            >
              <p className="mb-3 text-xs font-semibold tracking-widest text-slate-400">
                {grupo.grupo}
              </p>

              {grupo.opciones.map(([nombre, Icono, ruta]) => (
                <Link
                  to={ruta}
                  key={nombre}
                  className="flex w-full items-center gap-4 rounded-lg py-3 text-left hover:bg-slate-50"
                >
                  <span className="rounded-xl bg-slate-100 p-3 text-sky-600">
                    <Icono size={21} />
                  </span>

                  <span className="flex-1 text-base font-semibold text-slate-900">
                    {nombre}
                  </span>

                  <ChevronRight
                    size={19}
                    className="text-slate-400"
                  />
                </Link>
              ))}
            </div>
          ))}

        </div>
      </section>
    </div>
  );
}

// ============================================
// INICIO - BOVIMEC V2
// ============================================
// ===========================================
// TARJETA DEL LOTE - CONTEO REAL DE CABEZAS
// ===========================================

function ConteoCabezasTarjetaV2({
  lote,
}: {
  lote: LoteAdministrativo;
}) {
  const [resumen, setResumen] =
    useState<ResumenCabezasLoteV2 | null>(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    setCargando(true);
    setError("");
    setResumen(null);

    void obtenerResumenCabezasLoteV2(
      lote.id,
      controlador.signal
    )
      .then((datos) => {
        if (!controlador.signal.aborted) {
          setResumen(datos);
        }
      })
      .catch((fallo: unknown) => {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo consultar el conteo."
          );
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controlador.abort();
  }, [lote.id, recarga]);

  useEffect(() => {
    function actualizar(evento: Event) {
      const detalle = (
        evento as CustomEvent<{ loteId?: string | number }>
      ).detail;

      if (
        !detalle?.loteId ||
        String(detalle.loteId) === String(lote.id)
      ) {
        setRecarga((n) => n + 1);
      }
    }

    window.addEventListener(
      "bovimec:lote-actualizado",
      actualizar
    );

    return () => {
      window.removeEventListener(
        "bovimec:lote-actualizado",
        actualizar
      );
    };
  }, [lote.id]);

  const inicial = lote.cantidadInicial;

  if (cargando) {
    return (
      <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
        <RefreshCw size={15} className="animate-spin" />
        Consultando cabezas...
      </p>
    );
  }

  if (error || !resumen) {
    return (
      <div className="mt-3 space-y-1">
        <p className="font-semibold text-slate-700">
          {inicial} bovinos iniciados
        </p>

        <p className="text-xs text-amber-700">
          Conteo actual sin verificar.
        </p>

        <button
          type="button"
          onClick={() => setRecarga((n) => n + 1)}
          className="text-xs font-bold text-emerald-700 underline"
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (!resumen.modoCompatible) {
    return (
      <div className="mt-3 space-y-1">
        <p className="font-semibold text-slate-700">
          {resumen.cantidadInicial} bovinos iniciados
        </p>

        <p className="text-xs text-amber-700">
          Inventario pendiente de conciliación.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-3 space-y-2">

      <p className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Beef size={16} />

        {resumen.cantidadInicial} iniciados ·{" "}
        <span className="text-emerald-700">
          {resumen.cabezasActuales} vivos
        </span>
      </p>

      <p className="text-sm font-extrabold text-amber-600">
        {resumen.cabezasActuales} por vender
      </p>

      <p className="text-xs text-slate-500">
        {resumen.bajas} bajas ·{" "}
        {resumen.ventasConfirmadas} vendidos
      </p>

      {resumen.ventasPendientes > 0 && (
        <p className="text-xs text-violet-700">
          {resumen.ventasPendientes} cabezas en
          ventas pendientes de confirmar
        </p>
      )}
    </div>
  );
}
function InicioV2() {
  const { lotes, cargando, error, actualizar } = useLotes();
  const navegar = useNavigate();

  const [parametros, setParametros] = useSearchParams();
  const menuAbierto = parametros.get("menu") === "abierto";
  const verReportes = parametros.get("vista") === "reportes";
  function mostrarMenu(abierto: boolean) {
    const siguientes = new URLSearchParams(parametros);
    if (abierto) siguientes.set("menu", "abierto");
    else siguientes.delete("menu");
    setParametros(siguientes, { replace: true });
  }
  const [consejoVisible, setConsejoVisible] = useState(true);
  const [crearAbierto, setCrearAbierto] = useState(false);

  const [editarLote, setEditarLote] =
    useState<LoteAdministrativo | null>(null);
  const [loteParaEliminar, setLoteParaEliminar] = useState<LoteAdministrativo | null>(null);
  const [eliminando, setEliminando] = useState(false);
  const [errorEliminar, setErrorEliminar] = useState("");
  const [saliendo, setSaliendo] = useState(false);
  const [errorSesion, setErrorSesion] = useState("");

  const disponibles = lotes.filter((lote) => !lote.archivadoEn);
  const archivados = lotes.filter((lote) => lote.archivadoEn);
  const activos = disponibles.filter((lote) => lote.estado === "ACTIVO").length;
  const inactivos = disponibles.length - activos;

  async function salir() {
    setSaliendo(true);
    setErrorSesion("");
    try {
      await cerrarSesion();
      navegar("/login", { replace: true });
    } catch (error) {
      setErrorSesion(error instanceof Error ? error.message : "No se pudo cerrar la sesión.");
      setSaliendo(false);
    }
  }

  async function confirmarEliminarLote() {
    if (!loteParaEliminar || eliminando) return;
    setEliminando(true);
    setErrorEliminar("");
    try {
      await archivarLote(Number(loteParaEliminar.id));
      setLoteParaEliminar(null);
      actualizar();
    } catch (error) {
      setErrorEliminar(error instanceof Error ? error.message : "No se pudo eliminar el lote.");
    } finally {
      setEliminando(false);
    }
  }


  return (
    <div className="bm-inicio">
      <aside className="bm-rail">
        <Link to="/" className="bm-brand" aria-label="BoviMec, inicio">
          <span className="bm-crest" aria-hidden="true"><Shield /><Beef /></span>
          <span className="bm-brand-name">Bovi<span>Mec</span></span>
          <span className="bm-brand-caption">Gestión ganadera</span>
        </Link>

        <nav className="bm-nav" aria-label="Navegación principal">
          <Link to="/" aria-current={!verReportes ? "page" : undefined}>
            <House size={20} aria-hidden="true" /> <span>Inicio</span>
          </Link>
          <Link to="/?vista=reportes" aria-current={verReportes ? "page" : undefined}>
            <LayoutGrid size={20} aria-hidden="true" /> <span>Reportes</span>
          </Link>
          <Link to="/compras"><ShoppingCart size={20} aria-hidden="true" /> <span>Compras</span></Link>
          <Link to="/perfil"><Settings size={20} aria-hidden="true" /> <span>Perfil</span></Link>
          <button type="button" onClick={salir} disabled={saliendo}>
            <LogOut size={20} aria-hidden="true" /> <span>{saliendo ? "Saliendo…" : "Cerrar sesión"}</span>
          </button>
        </nav>
        {errorSesion && <p role="alert" className="bm-rail-error">{errorSesion}</p>}
      </aside>

      <div className="bm-dashboard">
        <header className="bm-hero">
          <div className="bm-wrap">
            <div className="bm-toolbar">
              <h1>BoviMec</h1>
              <div className="bm-toolbar-actions">
                <Link to="/perfil" className="bm-user-pill">
                  <UserRound size={18} aria-hidden="true" /> <span>Administrador</span>
                </Link>
                <Link to="/recursos/notificaciones" aria-label="Notificaciones">
                  <Bell size={19} />
                </Link>
                <button type="button" aria-label="Abrir menú" aria-haspopup="dialog" aria-expanded={menuAbierto}
                  onClick={() => mostrarMenu(true)}>
                  <Menu size={20} />
                </button>
              </div>
            </div>
            <BalanceGeneralInicioV2 />
          </div>
        </header>

        <main className="bm-wrap bm-main">
          {!verReportes && consejoVisible && (
            <aside className="bm-tip" aria-labelledby="consejo-ganadero">
              <Lightbulb size={34} className="bm-tip-icon" aria-hidden="true" />
              <div>
                <h2 id="consejo-ganadero">Consejo de la semana</h2>
                <p>Registra tus lotes y controla el peso de cada bovino para conocer su evolución.</p>
              </div>
              <button type="button" onClick={() => setConsejoVisible(false)} aria-label="Cerrar consejo">
                <X size={19} />
              </button>
            </aside>
          )}

          <div className="bm-section-heading">
            <h2>{verReportes ? <LayoutGrid size={29} aria-hidden="true" /> : <Beef size={30} aria-hidden="true" />}
              {verReportes ? "Reportes por lote" : "Mis lotes"}
            </h2>
            {!verReportes && (
              <div className="bm-counts">
                <span className="bm-status bm-status-active">{activos} {activos === 1 ? "activo" : "activos"}</span>
                <span className="bm-status">{inactivos} {inactivos === 1 ? "inactivo" : "inactivos"}</span>
              </div>
            )}
          </div>

          {cargando && (
            <p role="status" className="bm-list-feedback">
              <RefreshCw size={18} className="animate-spin" /> Cargando lotes…
            </p>
          )}
          {error && (
            <p role="alert" className="bm-list-feedback bm-list-error">
              {error} <button type="button" onClick={actualizar}>Reintentar</button>
            </p>
          )}

          {verReportes ? (
            lotes.length === 0 && !cargando && !error
              ? <p className="bm-list-feedback">Crea un lote para consultar sus informes.</p>
              : (
                <ul className="bm-report-list">
                  {lotes.map((lote) => (
                    <li key={lote.id}>
                      <Link to={"/lotes/" + lote.id + (lote.archivadoEn ? "" : "?tab=gestion&gestion=reportes")}>
                        <span>{lote.nombre} <small>{lote.codigo}</small></span>
                        {lote.archivadoEn && <span className="bm-status">Lote no disponible</span>}
                        <span className="bm-report-action">Ver informes <ChevronRight size={18} aria-hidden="true" /></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )
          ) : (
            <>
              <div className="bm-lot-board">
                <div className="bm-lot-grid">
                  {disponibles.map((lote) => (
                    <article key={lote.id} className="bm-lot-card">
                      <div className="bm-lot-top">
                        <span className={"bm-status " + (lote.estado === "ACTIVO" ? "bm-status-active" : "")}>
                          {lote.estado === "ACTIVO" ? "Activo" : "Inactivo"}
                        </span>
                        <div className="bm-lot-actions">
                          <button type="button" title="Editar lote" aria-label={"Editar lote " + lote.nombre}
                            onClick={() => setEditarLote(lote)}><Pencil size={17} /></button>
                          <button type="button" title="Eliminar lote" aria-label={"Eliminar lote " + lote.nombre}
                            onClick={() => {
                              setErrorEliminar("");
                              setLoteParaEliminar(lote);
                            }}><Trash2 size={17} /></button>
                        </div>
                      </div>
                      <div className="bm-lot-body">
                        <div className="bm-lot-photo" aria-hidden="true" />
                        <div className="bm-lot-description">
                          <h3><Link to={"/lotes/" + lote.id}>{lote.nombre}</Link></h3>
                          <p className="bm-lot-code">{lote.codigo}</p>
                          <ConteoCabezasTarjetaV2 lote={lote} />
                          <p className="bm-lot-date">
                            <CalendarDays size={15} aria-hidden="true" />
                            {lote.fechaInicio ? "Inicio " : "Creado "}
                            <time dateTime={lote.fechaInicio || lote.fechaCreacion.slice(0, 10)}>
                              {new Intl.DateTimeFormat("es-BO", { timeZone: "UTC", dateStyle: "short" })
                                .format(new Date(lote.fechaInicio || lote.fechaCreacion))}
                            </time>
                          </p>
                        </div>
                      </div>
                      <Link to={"/lotes/" + lote.id} className="bm-manage">
                        Administrar lote <ChevronRight size={18} aria-hidden="true" />
                      </Link>
                    </article>
                  ))}
                  {!cargando && !error && disponibles.length === 0 && (
                    <p className="bm-list-feedback">No hay lotes disponibles. Puedes crear uno nuevo.</p>
                  )}
                </div>

                <button type="button" className="bm-new-card" onClick={() => setCrearAbierto(true)}>
                  <span className="bm-new-icon" aria-hidden="true"><Beef size={45} /></span>
                  <span className="bm-new-label"><Plus size={22} aria-hidden="true" /> Nuevo lote</span>
                </button>
              </div>

              {archivados.length > 0 && (
                <section className="bm-archive" aria-labelledby="lotes-no-disponibles">
                  <h2 id="lotes-no-disponibles">Lotes no disponibles</h2>
                  <ul className="bm-report-list">
                    {archivados.map((lote) => (
                      <li key={lote.id}>
                        <Link to={"/lotes/" + lote.id}>
                          <span>{lote.nombre} <small>{lote.codigo}</small></span>
                          <span className="bm-report-action">Ver informe <ChevronRight size={18} aria-hidden="true" /></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}
        </main>
        <div className="bm-landscape" aria-hidden="true" />
      </div>

      {menuAbierto && (
        <MenuInicio cerrar={() => mostrarMenu(false)} />
      )}

      {crearAbierto && (
        <FormularioLote
          onCerrar={() => setCrearAbierto(false)}
          onGuardado={() => {
            setCrearAbierto(false);
            actualizar();
          }}
        />
      )}

      {editarLote && (
        <FormularioEditarLote
          lote={editarLote}
          onCerrar={() => setEditarLote(null)}
          onGuardado={() => {
            setEditarLote(null);
            actualizar();
          }}
        />
      )}
      {loteParaEliminar && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
          <section role="alertdialog" aria-modal="true" aria-labelledby="eliminar-lote-titulo"
            aria-describedby="eliminar-lote-descripcion" className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
            <h2 id="eliminar-lote-titulo" className="text-xl font-bold">Eliminar lote</h2>
            <p id="eliminar-lote-descripcion" className="mt-3 text-sm text-slate-700">
              «{loteParaEliminar.nombre}» figurará como lote no disponible. Sus registros seguirán en los informes.
            </p>
            {errorEliminar && <p role="alert" className="mt-3 text-sm text-red-700">{errorEliminar}</p>}
            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button type="button" autoFocus disabled={eliminando} onClick={() => setLoteParaEliminar(null)}
                className="rounded-xl border px-4 py-2 font-semibold disabled:opacity-50">
                Cancelar
              </button>
              <button type="button" disabled={eliminando} onClick={confirmarEliminarLote}
                className="rounded-xl bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-50">
                {eliminando ? "Eliminando…" : "Eliminar lote"}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

// ============================================
// CINCO PESTAÑAS DEL LOTE
// ============================================

const pestañas = [
  {
    id: "ventas",
    nombre: "Ventas",
    icono: ShoppingCart,
    color: "#7b61d1",
  },
  {
    id: "gastos",
    nombre: "Gastos",
    icono: Receipt,
    color: "#dc7965",
  },
  {
    id: "ingresos",
    nombre: "Ingresos",
    icono: Wallet,
    color: "#10b79e",
  },
  {
    id: "control",
    nombre: "Control",
    icono: Activity,
    color: "#edaa39",
  },
  {
    id: "gestion",
    nombre: "Gestión",
    icono: LayoutGrid,
    color: "#795ad2",
  },
] as const;

function Vacio({
  icono: Icono,
  texto,
}: {
  icono: typeof ShoppingCart;
  texto: string;
}) {
  return (
    <div className="flex min-h-[45vh] flex-col items-center justify-center gap-4 text-center text-slate-400">
      <Icono size={65} strokeWidth={1.5} />

      <p className="max-w-xs text-lg font-semibold">
        {texto}
      </p>
    </div>
  );
}

/* ============================================
   RESUMEN REAL DE VENTAS POR LOTE
   Utiliza GraphQL existente de BoviMec-V2
============================================ */

type ResumenVentaReal = {
  ventasPeriodo: string;
  cobrosPeriodo: string;
  saldoPendienteActual: string;
  animalesVendidosPeriodo: number;
  costoCompraVendidos: string;
  animalesSinCostoCompra: number;
  margenEstimadoPeriodo: string | null;
};

type ResumenVentasProps = {
  loteId: number;
  fechaInicio: string;
};

function fechaActualBolivia(): string {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const dato = (tipo: string) =>
    partes.find((item) => item.type === tipo)?.value ?? "";

  return `${dato("year")}-${dato("month")}-${dato("day")}`;
}

function formatoBs(valor: string | number): string {
  return `Bs ${Number(valor).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function obtenerCookieResumen(nombre: string): string {
  const encontrado = document.cookie
    .split("; ")
    .find((parte) => parte.startsWith(`${nombre}=`));

  return encontrado
    ? decodeURIComponent(
        encontrado.substring(nombre.length + 1)
      )
    : "";
}

const CONSULTA_RESUMEN_VENTAS_LOTE = `
  query ResumenVentasRealesLote(
    $loteId: ID!
    $inicio: Date!
    $fin: Date!
  ) {
    balanceEconomicoLoteV2(
      loteId: $loteId
      fechaInicio: $inicio
      fechaFin: $fin
    ) {
      ventasPeriodo
      cobrosPeriodo
      saldoPendienteActual
      animalesVendidosPeriodo
      costoCompraVendidos
      animalesSinCostoCompra
      margenEstimadoPeriodo
    }
  }
`;

function ResumenVentasRealesLote({
  loteId,
  fechaInicio,
}: ResumenVentasProps) {
  const [datos, setDatos] =
    useState<ResumenVentaReal | null>(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarResumen() {
      setCargando(true);
      setError("");
      setDatos(null);

      try {
        const csrfRespuesta = await fetch(
          "/api/auth/csrf/",
          {
            credentials: "include",
            signal: controlador.signal,
          }
        );

        if (!csrfRespuesta.ok) {
          throw new Error(
            "No se pudo preparar la sesión administrativa."
          );
        }

        const csrfDatos: {
          csrfToken?: string;
          csrf_token?: string;
        } = await csrfRespuesta.json();

        const token =
          obtenerCookieResumen("csrftoken") ||
          csrfDatos.csrfToken ||
          csrfDatos.csrf_token ||
          "";

        if (!token) {
          throw new Error(
            "No se encontró el token CSRF."
          );
        }

        const fechaFin = fechaActualBolivia();

        const respuesta = await fetch(
          "/graphql/",
          {
            method: "POST",
            credentials: "include",
            signal: controlador.signal,
            headers: {
              "Content-Type": "application/json",
              "X-CSRFToken": token,
            },
            body: JSON.stringify({
              query: CONSULTA_RESUMEN_VENTAS_LOTE,
              variables: {
                loteId: String(loteId),
                inicio: fechaInicio,
                fin: fechaFin,
              },
            }),
          }
        );

        if (!respuesta.ok) {
          throw new Error(
            `No se pudo consultar el lote. HTTP ${respuesta.status}`
          );
        }

        const resultado: {
          data?: {
            balanceEconomicoLoteV2:
              | ResumenVentaReal
              | null;
          };
          errors?: Array<{ message: string }>;
        } = await respuesta.json();

        if (resultado.errors?.length) {
          throw new Error(
            resultado.errors
              .map((item) => item.message)
              .join("; ")
          );
        }

        const resumen =
          resultado.data?.balanceEconomicoLoteV2;

        if (!resumen) {
          throw new Error(
            "El servidor no devolvió el resumen de ventas."
          );
        }

        if (!controlador.signal.aborted) {
          setDatos(resumen);
        }
      } catch (fallo: unknown) {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo cargar el resumen."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargarResumen();

    return () => controlador.abort();
  }, [loteId, fechaInicio, recarga]);

  const tarjetas = [
    {
      titulo: "Total ventas",
      valor: datos
        ? formatoBs(datos.ventasPeriodo)
        : "—",
      color: "text-violet-700",
    },
    {
      titulo: "Cobrado",
      valor: datos
        ? formatoBs(datos.cobrosPeriodo)
        : "—",
      color: "text-emerald-700",
    },
    {
      titulo: "Pendiente de cobro actual",
      valor: datos
        ? formatoBs(datos.saldoPendienteActual)
        : "—",
      color: "text-orange-700",
    },
    {
      titulo: "Animales vendidos",
      valor: datos
        ? String(datos.animalesVendidosPeriodo)
        : "—",
      color: "text-blue-700",
    },
  ];

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Resumen de ventas
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Acumulado desde la creación del lote.
            El pendiente corresponde al saldo actual.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setRecarga((valor) => valor + 1)
          }
          disabled={cargando}
          className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={cargando ? "animate-spin" : ""}
          />
          Actualizar
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {tarjetas.map((tarjeta) => (
          <div
            key={tarjeta.titulo}
            className="rounded-2xl bg-white p-5 shadow-sm"
          >
            <p
              className={`break-words text-xl font-extrabold ${tarjeta.color}`}
            >
              {cargando || error
                ? "—"
                : tarjeta.valor}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {tarjeta.titulo}
            </p>
          </div>
        ))}
      </div>

      {datos && !error && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="font-bold text-slate-900">
            Costos y resultado estimado
          </h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">
                Costo de compra de bovinos vendidos
              </p>
              <p className="mt-1 font-bold">
                {formatoBs(datos.costoCompraVendidos)}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">
                Margen estimado del período
              </p>

              <p className="mt-1 font-bold">
                {datos.margenEstimadoPeriodo !== null
                  ? formatoBs(datos.margenEstimadoPeriodo)
                  : "No calculable"}
              </p>
            </div>
          </div>

          {datos.animalesSinCostoCompra > 0 && (
            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
              Hay {datos.animalesSinCostoCompra} animales
              vendidos sin precio de adquisición registrado.
              El margen puede estar incompleto.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

type AnimalDistribucionV2 = {
  id: string;
  sexo: string;
  estado: string;
  loteActual: string | null;
};

type PropsDistribucionV2 = {
  loteId: number;
  loteNombre: string;
  loteCodigo: string;
  totalActual: number;
};

function DistribucionGanadoLoteV2({
  loteId,
  loteNombre,
  loteCodigo,
  totalActual,
}: PropsDistribucionV2) {
  const [animales, setAnimales] = useState<
    AnimalDistribucionV2[] | null
  >(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");
      setAnimales(null);

      try {
        const csrfRespuesta = await fetch(
          "/api/auth/csrf/",
          {
            credentials: "include",
            signal: controller.signal,
          }
        );

        if (!csrfRespuesta.ok) {
          throw new Error(
            "No se pudo preparar la sesión administrativa."
          );
        }

        const csrfDatos: {
          csrfToken?: string;
          csrf_token?: string;
        } = await csrfRespuesta.json();

        const cookie = document.cookie
          .split("; ")
          .find((item) => item.startsWith("csrftoken="));

        const token =
          (cookie
            ? decodeURIComponent(cookie.split("=")[1])
            : "") ||
          csrfDatos.csrfToken ||
          csrfDatos.csrf_token ||
          "";

        if (!token) {
          throw new Error(
            "No se encontró el token CSRF."
          );
        }

        const respuesta = await fetch(
          "/graphql/",
          {
            method: "POST",
            credentials: "include",
            signal: controller.signal,
            headers: {
              "Content-Type": "application/json",
              "X-CSRFToken": token,
            },
            body: JSON.stringify({
              query: `
                query DistribucionGanadoLoteV2 {
                  ganadoAdministrativo {
                    id
                    sexo
                    estado
                    loteActual
                  }
                }
              `,
            }),
          }
        );

        if (!respuesta.ok) {
          throw new Error(
            `Error HTTP ${respuesta.status} al consultar ganado.`
          );
        }

        const resultado: {
          data?: {
            ganadoAdministrativo: AnimalDistribucionV2[];
          };
          errors?: Array<{ message: string }>;
        } = await respuesta.json();

        if (resultado.errors?.length) {
          throw new Error(
            resultado.errors
              .map((item) => item.message)
              .join("; ")
          );
        }

        if (!Array.isArray(resultado.data?.ganadoAdministrativo)) {
          throw new Error(
            "No se recibió el listado administrativo de ganado."
          );
        }

        if (!controller.signal.aborted) {
          setAnimales(resultado.data.ganadoAdministrativo);
        }
      } catch (fallo: unknown) {
        if (!controller.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo cargar la distribución."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargar();

    return () => controller.abort();
  }, [recarga]);

  const normalizar = (valor: string | null) =>
    (valor ?? "").trim().toLowerCase();

  const valoresLote = new Set([
    normalizar(String(loteId)),
    normalizar(loteNombre),
    normalizar(loteCodigo),
  ]);

  const actuales = (animales ?? []).filter((animal) => {
    const pertenece = valoresLote.has(
      normalizar(animal.loteActual)
    );

    const estado = animal.estado.toUpperCase();

    return (
      pertenece &&
      estado !== "VENDIDO" &&
      estado !== "BAJA" &&
      estado !== "FALLECIDO"
    );
  });

  // Solo mostramos el desglose cuando coincide
  // con el total real comunicado por el lote.
  const distribucionValidada =
    animales !== null &&
    actuales.length === totalActual;

  const machos = actuales.filter(
    (animal) =>
      animal.sexo.toUpperCase() === "MACHO" ||
      animal.sexo.toUpperCase() === "M"
  ).length;

  const hembras = actuales.filter(
    (animal) =>
      animal.sexo.toUpperCase() === "HEMBRA" ||
      animal.sexo.toUpperCase() === "H"
  ).length;

  const sinClasificar =
    actuales.length - machos - hembras;

  const porcentaje = (cantidad: number) =>
    totalActual > 0
      ? (cantidad / totalActual) * 100
      : 0;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-slate-900">
          Estado del lote
        </h2>

        <button
          type="button"
          disabled={cargando}
          onClick={() => setRecarga((valor) => valor + 1)}
          className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={cargando ? "animate-spin" : ""}
          />
          Actualizar
        </button>
      </div>

      <div className="rounded-3xl bg-white p-5 shadow-sm">
        <h3 className="font-bold">
          Distribución del ganado
        </h3>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-teal-50 p-4 text-center">
            <Beef
              size={30}
              className="mx-auto text-teal-700"
            />

            <p className="mt-2 text-3xl font-extrabold text-teal-700">
              {totalActual}
            </p>

            <p className="text-sm text-slate-600">
              Animales actuales
            </p>
          </div>

          <div className="rounded-2xl bg-slate-100 p-4 text-center">
            <CheckCircle2
              size={30}
              className="mx-auto text-slate-700"
            />

            <p className="mt-2 text-3xl font-extrabold">
              {distribucionValidada
                ? machos + hembras
                : "—"}
            </p>

            <p className="text-sm text-slate-600">
              Sexo identificado
            </p>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {cargando && (
          <p className="mt-4 text-sm text-slate-500">
            Consultando distribución del ganado...
          </p>
        )}

        {!cargando &&
          !error &&
          !distribucionValidada && (
            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
              El total del lote no coincide con los
              animales identificados mediante la consulta
              administrativa. No se mostrará un desglose
              que pueda ser incorrecto.
            </p>
          )}

        {distribucionValidada && (
          <div className="mt-5 space-y-4">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-semibold">
                  Machos
                </span>
                <span>
                  {machos} · {porcentaje(machos).toFixed(1)}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-500"
                  style={{
                    width: `${porcentaje(machos)}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-semibold">
                  Hembras
                </span>
                <span>
                  {hembras} · {porcentaje(hembras).toFixed(1)}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-pink-500"
                  style={{
                    width: `${porcentaje(hembras)}%`,
                  }}
                />
              </div>
            </div>

            {sinClasificar > 0 && (
              <p className="text-sm text-amber-700">
                {sinClasificar} animales tienen un valor
                de sexo que no se pudo clasificar.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// ============================================
// BOVIMEC-V2
// INDICADORES REALES DEL LOTE
// CONTROL Y GESTIÓN → RESUMEN
// ============================================


type DatosIndicadoresLoteV2 = {
  estadoGanadoLoteV2: {
    cantidadInicial: number | null;
    fichasActuales: number;
    fichasDisponibles: number;
    fichasReservadas: number;
    bajasRegistradas: number;
    inventarioConciliado: boolean;
  } | null;

  resumenCabezasLoteV2: {
    cantidadInicial: number;
    bajas: number;
    ventasConfirmadas: number;
    cabezasActuales: number;
    modoCompatible: boolean;
  } | null;

  balanceEconomicoLoteV2: {
    animalesVendidosPeriodo: number;
  } | null;
};

type PropsIndicadoresLoteV2 = {
  loteId: number;
  fechaInicio: string;
  cantidadInicial: number | null;
};

function obtenerCantidadInicialV2(
  lote: LoteAdministrativo
): number | null {
  const valor = (
    lote as LoteAdministrativo & {
      cantidadInicial?: number | null;
    }
  ).cantidadInicial;

  return typeof valor === "number" &&
    Number.isSafeInteger(valor) &&
    valor >= 0
    ? valor
    : null;
}

const CONSULTA_INDICADORES_LOTE_V2 = `
  query IndicadoresLoteV2(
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

    estadoGanadoLoteV2(loteId: $loteId) {
      cantidadInicial
      fichasActuales
      fichasDisponibles
      fichasReservadas
      bajasRegistradas
      inventarioConciliado
    }

    balanceEconomicoLoteV2(
      loteId: $loteId
      fechaInicio: $inicio
      fechaFin: $fin
    ) {
      animalesVendidosPeriodo
    }
  }
`;

async function consultarIndicadoresLoteV2(
  loteId: number,
  fechaInicio: string,
  signal: AbortSignal
): Promise<{
  cabezasActuales: number;
  bajas: number;
  vendidos: number;
  conciliado: boolean;
  inicialDesdeBd: number | null;
}> {
  const csrfRespuesta = await fetch(
    "/api/auth/csrf/",
    {
      credentials: "include",
      signal,
    }
  );

  if (!csrfRespuesta.ok) {
    throw new Error(
      "No se pudo preparar la sesión administrativa."
    );
  }

  const csrfDatos =
    (await csrfRespuesta.json()) as {
      csrfToken?: string;
      csrf_token?: string;
    };

  const tokenCookie = document.cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) =>
      item.startsWith("csrftoken=")
    );

  const token =
    (tokenCookie
      ? decodeURIComponent(
          tokenCookie.slice(10)
        )
      : "") ||
    csrfDatos.csrfToken ||
    csrfDatos.csrf_token ||
    "";

  if (!token) {
    throw new Error(
      "No se encontró el token CSRF."
    );
  }

  const respuesta = await fetch(
    "/graphql/",
    {
      method: "POST",
      credentials: "include",
      signal,
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": token,
      },
      body: JSON.stringify({
        query: CONSULTA_INDICADORES_LOTE_V2,
        variables: {
          loteId: String(loteId),
          inicio: fechaInicio,
          fin: fechaActualBolivia(),
        },
      }),
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status} al consultar el lote.`
    );
  }

  const contenido = await respuesta.text();

  let resultado: {
    data?: DatosIndicadoresLoteV2;
    errors?: Array<{
      message: string;
    }>;
  };

  try {
    resultado = JSON.parse(contenido);
  } catch {
    throw new Error(
      "Django devolvió HTML en lugar de JSON."
    );
  }

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((error) => error.message)
        .join("; ")
    );
  }

  const resumen =
    resultado.data?.resumenCabezasLoteV2;

  const estado =
    resultado.data?.estadoGanadoLoteV2;

  const balance =
    resultado.data?.balanceEconomicoLoteV2;

  if (!estado || !balance || !resumen) {
    throw new Error(
      "No llegaron los datos completos del inventario."
    );
  }

  for (const [nombre, valor] of [
    ["en galpon", resumen.cabezasActuales],
    ["bajas", resumen.bajas],
    ["vendidos", resumen.ventasConfirmadas],
    ["iniciados", resumen.cantidadInicial],
  ] as const) {
    if (
      !Number.isSafeInteger(valor) ||
      valor < 0
    ) {
      throw new Error(
        `Cantidad inválida de ${nombre}.`
      );
    }
  }

  return {
    cabezasActuales: resumen.cabezasActuales,
    bajas: resumen.bajas,
    vendidos: resumen.ventasConfirmadas,
    conciliado: estado.inventarioConciliado,
    inicialDesdeBd: resumen.cantidadInicial,
  };
}


function IndicadoresLoteV2({
  loteId,
  fechaInicio,
  cantidadInicial,
}: PropsIndicadoresLoteV2) {
  const [datos, setDatos] = useState<
    Awaited<
      ReturnType<typeof consultarIndicadoresLoteV2>
    > | null
  >(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    setDatos(null);
    setCargando(true);
    setError("");

    void consultarIndicadoresLoteV2(
      loteId,
      fechaInicio,
      controlador.signal
    )
      .then((resultado) => {
        if (!controlador.signal.aborted) {
          setDatos(resultado);
        }
      })
      .catch((fallo: unknown) => {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudieron consultar los indicadores."
          );
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controlador.abort();
  }, [loteId, fechaInicio, recarga]);
// ============================================
// PASO 82 - ACTUALIZACION AUTOMATICA DEL LOTE
// ============================================

useEffect(() => {
  const actualizarIndicadores = () => {
    setRecarga((anterior) => anterior + 1);
  };

  // Actualizar al regresar a la pestaña del navegador.
  const alCambiarVisibilidad = () => {
    if (document.visibilityState === "visible") {
      actualizarIndicadores();
    }
  };

  // Actualizar al volver a enfocar la ventana.
  window.addEventListener("focus", actualizarIndicadores);

  document.addEventListener(
    "visibilitychange",
    alCambiarVisibilidad
  );

  // Actualizar cada 30 segundos mientras
  // la pagina permanezca visible.
  const intervalo = window.setInterval(() => {
    if (document.visibilityState === "visible") {
      actualizarIndicadores();
    }
  }, 30000);

  return () => {
    window.removeEventListener(
      "focus",
      actualizarIndicadores
    );

    document.removeEventListener(
      "visibilitychange",
      alCambiarVisibilidad
    );

    window.clearInterval(intervalo);
  };
}, []);
  const inicial =
    datos?.inicialDesdeBd ?? cantidadInicial;

  const tarjetas = [
    {
      nombre: "Iniciados",
      valor:
        inicial !== null
          ? String(inicial)
          : "—",
      color: "text-blue-600",
    },
    {
      nombre: "En galpón",
      valor: datos
        ? String(datos.cabezasActuales)
        : "—",
      color: "text-emerald-600",
    },
    {
      nombre: "Bajas",
      valor: datos
        ? String(datos.bajas)
        : "—",
      color: "text-red-600",
    },
    {
      nombre: "Vendidos",
      valor: datos
        ? String(datos.vendidos)
        : "—",
      color: "text-orange-500",
    },
  ];

  return (
    <section className="w-full border-b border-slate-200 bg-white px-4 py-4 sm:px-6">

      {/* INDICADORES EN UNA SOLA FILA */}
      <div className="grid w-full grid-cols-4 gap-2 sm:gap-4">

        {tarjetas.map((tarjeta, indice) => (
          <div
            key={tarjeta.nombre}
            className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-slate-100 bg-[#f7f8fa] px-2 py-4 text-center sm:py-5"
          >
            <p
              className={`text-2xl font-extrabold leading-none sm:text-3xl ${tarjeta.color}`}
            >
              {cargando || error
                ? indice === 0
                  ? tarjeta.valor
                  : "—"
                : tarjeta.valor}
            </p>

            <p className="mt-2 text-xs font-semibold text-slate-500 sm:text-sm">
              {tarjeta.nombre}
            </p>
          </div>
        ))}

      </div>

      {/* OPCIÓN DE ACTUALIZAR */}
      <div className="mt-3 flex items-center justify-between gap-3">

        <p className="text-xs text-slate-500">
          En galpón: cantidad actual de bovinos del lote.
        </p>

        <button
          type="button"
          disabled={cargando}
          onClick={() =>
            setRecarga((anterior) => anterior + 1)
          }
          className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={cargando ? "animate-spin" : ""}
          />

          Actualizar
        </button>

      </div>

      {/* MOSTRAR ERRORES DE GRAPHQL */}
      {error && (
        <p
          role="alert"
          className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

    </section>
  );
}



// ============================================
// DETALLE DE MOVIMIENTOS DEL LOTE
// ============================================

type EstadoGanadoLoteV2 = {
  cantidadInicial: number | null;
  fichasActuales: number;
  fichasDisponibles: number;
  fichasReservadas: number;
  ingresosRegistrados: number;
  trasladosEntrada: number;
  trasladosSalida: number;
  salidasRegistradas: number;
  bajasRegistradas: number;
  inventarioConciliado: boolean;
};

function MovimientosGanadoLoteV2({
  loteId,
}: {
  loteId: number;
}) {
  const [datos, setDatos] =
    useState<EstadoGanadoLoteV2 | null>(null);

  const [error, setError] = useState("");
  const [cargando, setCargando] =
    useState(true);
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    async function consultar() {
      setCargando(true);
      setError("");
      setDatos(null);

      try {
        const csrfRespuesta = await fetch(
          "/api/auth/csrf/",
          {
            credentials: "include",
            signal: controlador.signal,
          }
        );

        if (!csrfRespuesta.ok) {
          throw new Error("Error de sesión.");
        }

        const csrfDatos = await csrfRespuesta.json();

        const cookie = document.cookie
          .split(";")
          .map((item) => item.trim())
          .find((item) =>
            item.startsWith("csrftoken=")
          );

        const token =
          (cookie
            ? decodeURIComponent(
                cookie.slice(10)
              )
            : "") ||
          csrfDatos.csrfToken ||
          csrfDatos.csrf_token ||
          "";

        const respuesta = await fetch(
          "/graphql/",
          {
            method: "POST",
            credentials: "include",
            signal: controlador.signal,
            headers: {
              "Content-Type": "application/json",
              ...(token
                ? { "X-CSRFToken": token }
                : {}),
            },
            body: JSON.stringify({
              query: `
                query EstadoGanadoLote($loteId: ID!) {
                  estadoGanadoLoteV2(loteId: $loteId) {
                    cantidadInicial
                    fichasActuales
                    fichasDisponibles
                    fichasReservadas
                    ingresosRegistrados
                    trasladosEntrada
                    trasladosSalida
                    salidasRegistradas
                    bajasRegistradas
                    inventarioConciliado
                  }
                }
              `,
              variables: {
                loteId: String(loteId),
              },
            }),
          }
        );

        if (!respuesta.ok) {
          throw new Error(
            `Error HTTP ${respuesta.status}`
          );
        }

        const resultado = await respuesta.json();

        if (resultado.errors?.length) {
          throw new Error(
            resultado.errors
              .map(
                (e: { message: string }) =>
                  e.message
              )
              .join("; ")
          );
        }

        const estado =
          resultado.data?.estadoGanadoLoteV2;

        if (!estado) {
          throw new Error(
            "No se recibió el estado del lote."
          );
        }

        if (!controlador.signal.aborted) {
          setDatos(estado);
        }
      } catch (fallo) {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo consultar el inventario."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void consultar();

    return () => controlador.abort();
  }, [loteId, recarga]);

  const filas: Array<[string, number | null]> =
    datos
      ? [
          ["Cantidad inicial", datos.cantidadInicial],
          ["Fichas actuales", datos.fichasActuales],
          ["Disponibles", datos.fichasDisponibles],
          ["Reservados", datos.fichasReservadas],
          ["Ingresos registrados", datos.ingresosRegistrados],
          ["Traslados de entrada", datos.trasladosEntrada],
          ["Traslados de salida", datos.trasladosSalida],
          ["Salidas registradas", datos.salidasRegistradas],
          ["Bajas registradas", datos.bajasRegistradas],
        ]
      : [];

  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-slate-900">
          Estado del ganado
        </h3>

        <button
          type="button"
          onClick={() =>
            setRecarga((n) => n + 1)
          }
          disabled={cargando}
          className="rounded-xl border px-3 py-2 text-sm disabled:opacity-50"
        >
          Actualizar
        </button>
      </div>

      {cargando && (
        <p className="mt-4 text-sm text-slate-500">
          Consultando movimientos...
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {datos && !cargando && !error && (
        <>
          <div className="mt-4 divide-y divide-slate-100">
            {filas.map(([nombre, cantidad]) => (
              <div
                key={nombre}
                className="flex items-center justify-between py-3 text-sm"
              >
                <span className="text-slate-600">
                  {nombre}
                </span>

                <strong className="text-slate-900">
                  {cantidad ?? "—"}
                </strong>
              </div>
            ))}
          </div>

          {!datos.inventarioConciliado && (
            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
              Los movimientos son eventos históricos.
              No se suman directamente a las cabezas
              iniciales. El inventario físico total
              está pendiente de conciliación.
            </p>
          )}
        </>
      )}
    </section>
  );
}


 // DETALLE DE LOTE
 // ============================================

function DetalleLoteV2() {
  const { loteId } = useParams();
  const [params, setParams] = useSearchParams();
  const { lotes, cargando, error } = useLotes();

  const [verAnimales, setVerAnimales] = useState(false);

  const lote = lotes.find(
    (item) => String(item.id) === String(loteId)
  );

  const tab = params.get("tab") || "ventas";
  const subControl = params.get("control") || "pesos";
  const subGestion = params.get("gestion") || "resumen";

  const pestaña =
    pestañas.find((item) => item.id === tab) ||
    pestañas[0];

  // Navegación persistente por URL
  function navegar(
    tipo: "tab" | "control" | "gestion",
    valor: string
  ) {
    const siguientes = new URLSearchParams(params);

    siguientes.set(tipo, valor);

    if (tipo === "control" || tipo === "gestion") {
      siguientes.set("tab", tipo);
    }

    setParams(siguientes);
  }

  if (cargando) {
    return (
      <div className="p-8 text-center">
        Cargando lote...
      </div>
    );
  }

  if (error || !lote) {
    return (
      <div className="p-6">
        <EnlaceVolver />

        <p className="mt-4 text-red-600">
          {error || "No se encontró el lote."}
        </p>
      </div>
    );
  }

  const id = Number(lote.id);

  if (lote.archivadoEn) {
    const verReportes = subGestion === "reportes";
    return (
      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6">
        <EnlaceVolver>Volver a mis lotes</EnlaceVolver>
        <header className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{lote.nombre}</h1>
          <span className="rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold">
            Lote no disponible
          </span>
        </header>
        <nav aria-label="Informes del lote" className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link to={`/lotes/${id}`} aria-current={verReportes ? undefined : "page"} className="text-emerald-700">
            Historial de control
          </Link>
          <Link to={`/lotes/${id}?tab=gestion&gestion=reportes`} aria-current={verReportes ? "page" : undefined}
            className="text-emerald-700">
            Reportes de gestión
          </Link>
        </nav>
        {verReportes ? <GestionReportesV2 loteId={id} archivado /> : (
          <InformeControlConversionV2 loteId={id} hoy={fechaActualBolivia()} revision={0}
            historialInicial={!params.has("semana")} />
        )}
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f4f7] pb-24">

      {/* CABECERA */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-4 py-4">
        <EnlaceVolver>Volver a mis lotes</EnlaceVolver>

        <h1 className="min-w-0 flex-1 truncate text-xl font-bold text-slate-950 sm:text-2xl">
          {lote.nombre}
        </h1>

        <span
          className="rounded-full border px-3 py-1.5 text-xs font-semibold"
          style={{
            color: pestaña.color,
            borderColor: pestaña.color,
          }}
        >
          {pestaña.nombre}
        </span>
      </header>

      <main className="mx-auto w-full max-w-5xl">

        {/* VENTAS */}
        {tab === "ventas" && (
          <VentasLoteV2
            loteId={id}
            vista="ventas"
          />
        )}

        {/* GASTOS */}
        {tab === "gastos" && (
          <GastosLoteV2 loteId={id} />
        )}

        {/* INGRESOS */}
        {tab === "ingresos" && (
          <IngresosLoteV2 loteId={id} />
        )}

        {/* =====================================
            CONTROL
        ===================================== */}
        {tab === "control" && (
          <>
            {/* CINCO SUBPESTAÑAS */}
            <nav
              aria-label="Secciones de control"
              className="flex overflow-x-auto border-b border-slate-200 bg-white"
            >
              {([
                ["pesos", "Pesos", Scale],
                ["alimentacion", "Alimentación", Package],
                ["mortalidad", "Mortalidad", HeartPulse],
                ["tratamientos", "Tratamientos", CheckCircle2],
                ["conversion", "Conversión", Calculator],
              ] as const).map(
                ([clave, nombre, Icono]) => (
                  <button
                    key={clave}
                    type="button"
                    onClick={() =>
                      navegar("control", clave)
                    }
                    className={`flex shrink-0 items-center gap-2 border-b-[3px] px-4 py-4 text-sm font-semibold sm:px-5 ${
                      subControl === clave
                        ? "border-amber-500 text-amber-600"
                        : "border-transparent text-slate-400 hover:text-slate-700"
                    }`}
                  >
                    <Icono size={18} />
                    {nombre}
                  </button>
                )
              )}
            </nav>


<IndicadoresLoteV2
  key={`${id}-${subControl}`}
  loteId={id}
  fechaInicio={lote.fechaCreacion.slice(0, 10)}
  cantidadInicial={obtenerCantidadInicialV2(lote)}
/>


            {/* CONTENIDO DE CONTROL */}
            {subControl === "pesos" ? (
              <ControlPesosV2 loteId={id} />

            ) : subControl === "alimentacion" ? (
              <ControlAlimentacionV2 loteId={id} />

            ) : subControl === "mortalidad" ? (
              <ControlMortalidadV2
                loteId={id}
                totalAnimales={lote.totalAnimales}
                cantidadInicial={
                  obtenerCantidadInicialV2(lote) ?? undefined
                }
              />

            ) : subControl === "tratamientos" ? (
              <ControlTratamientosV2 loteId={id} />

) : subControl === "conversion" ? (
  <div className="space-y-5">
    <ControlConversionV2
      loteId={Number(lote.id)}
    />

    <ResumenConversionRealV2
      loteId={Number(lote.id)}
    />
  </div>
) : (

              <div className="p-5">
                <Vacio
                  icono={Package}
                  texto="Sección de control no disponible"
                />
              </div>
            )}
          </>
        )}

        {/* =====================================
            GESTIÓN
        ===================================== */}
        {tab === "gestion" && (
          <>
            {/* TRES SUBPESTAÑAS */}
            <nav
              aria-label="Secciones de gestión"
              className="grid grid-cols-3 gap-3 bg-white px-4 py-4"
            >
              {(
                [
                  "resumen",
                  "reportes",
                  "bodega",
                ] as const
              ).map((clave) => (
                <button
                  key={clave}
                  type="button"
                  onClick={() =>
                    navegar("gestion", clave)
                  }
                  className={`rounded-2xl border-2 px-3 py-3 text-sm font-bold ${
                    subGestion === clave
                      ? "border-violet-600 bg-violet-50 text-violet-700"
                      : "border-slate-200 bg-slate-100 text-slate-400"
                  }`}
                >
                  {clave === "resumen"
                    ? "Resumen"
                    : clave === "reportes"
                      ? "Reportes"
                      : "Bodega"}
                </button>
              ))}
            </nav>

            {/* GESTIÓN → RESUMEN */}
            {subGestion === "resumen" && (
              <div className="space-y-5 bg-[#f3f4f7] px-4 py-5">

                <ResumenSexoInicialLote
                  cantidadInicial={lote.cantidadInicial}
                  machosIniciales={lote.machosIniciales}
                  hembrasIniciales={lote.hembrasIniciales}
                />

                <BalanceEconomicoLoteV2
                  loteId={id}
                  fechaInicio={
                    lote.fechaCreacion.slice(0, 10)
                  }
                />

                <DistribucionGanadoLoteV2
                  loteId={id}
                  loteNombre={lote.nombre}
                  loteCodigo={lote.codigo}
                  totalActual={lote.totalAnimales}
                />

                <IndicadoresLoteV2
                  loteId={id}
                  fechaInicio={
                    lote.fechaCreacion.slice(0, 10)
                  }
                  cantidadInicial={
                    obtenerCantidadInicialV2(lote)
                  }
                />

                <MovimientosGanadoLoteV2 loteId={id} />

                <ResumenVentasRealesLote
                  loteId={id}
                  fechaInicio={
                    lote.fechaCreacion.slice(0, 10)
                  }
                />
              </div>
            )}

            {/* GESTIÓN → REPORTES */}
            {subGestion === "reportes" && (
              <div className="bg-[#f3f4f7] px-4 py-5">
                <GestionReportesV2 loteId={id} />
              </div>
            )}

            {/* GESTIÓN → BODEGA */}
            {subGestion === "bodega" && (
              <div className="bg-[#f3f4f7] px-4 py-5">
                <GestionBodegaV2 />
              </div>
            )}
          </>
        )}

      </main>

      {/* =====================================
          NAVEGACIÓN INFERIOR
      ===================================== */}
      <nav
        aria-label="Menú principal del lote"
        className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white pb-2 pt-3"
      >
        {pestañas.map((opcion) => {
          const Icono = opcion.icono;
          const seleccionada = pestaña.id === opcion.id;

          return (
            <button
              key={opcion.id}
              type="button"
              onClick={() =>
                navegar("tab", opcion.id)
              }
              className="flex flex-col items-center gap-1 text-xs"
              style={{
                color: seleccionada
                  ? opcion.color
                  : "#9ca3af",
              }}
            >
              <Icono
                size={25}
                strokeWidth={seleccionada ? 2.7 : 2}
              />

              <span
                className={
                  seleccionada ? "font-bold" : ""
                }
              >
                {opcion.nombre}
              </span>
            </button>
          );
        })}
      </nav>

      {/* MODAL DE ANIMALES */}
      {verAnimales &&
        Number.isSafeInteger(id) &&
        id > 0 && (
          <DetalleAnimales
            loteId={id}
            onCerrar={() => setVerAnimales(false)}
          />
        )}
    </div>
  );
}


// ============================================
// PERFIL / MI FINCA
// ============================================

function PerfilV2() {
  const { lotes } = useLotes();
  const noDisponibles = lotes.filter((lote) => lote.archivadoEn).length;

  const activos = lotes.filter(
    (l) => l.estado === "ACTIVO"
  ).length;

  return (
    <div className="min-h-screen bg-[#f3f4f7] pb-10">
      <div className="bg-[#20375e] p-7 text-white">
        <EnlaceVolver />

        <div className="py-8 text-center">
          <UserRound
            size={70}
            className="mx-auto text-slate-300"
          />

          <h1 className="mt-4 text-2xl font-bold">
            Mi perfil
          </h1>

          <p className="mt-2 text-slate-300">
            Administración de BoviMec V2
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-xl space-y-5 p-5">
        <section className="rounded-3xl bg-white p-6">
          <h2 className="text-xl font-bold">
            Mi Finca
          </h2>

          <p className="mt-4 text-sm text-slate-500">
            Nombre y fotografía de la finca:
            configuración pendiente de conectar.
          </p>
        </section>

        <section className="rounded-3xl bg-white p-6">
          <h2 className="text-xl font-bold">
            Mis estadísticas
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
            {[
              ["Total lotes", lotes.length],
              ["Activos", activos],
              ["Inactivos", lotes.length - activos - noDisponibles],
              ["No disponibles", noDisponibles],
            ].map(([titulo, valor]) => (
              <div
                key={titulo}
                className="rounded-xl bg-slate-100 p-3"
              >
                <p className="text-2xl font-bold">
                  {valor}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {titulo}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6">
          <h2 className="text-xl font-bold">
            Configuración
          </h2>

          <p className="mt-4 text-sm text-slate-600">Moneda · Bolivianos (BOB)</p>
          <Link to="/recursos/notificaciones" className="mt-3 block text-sm font-semibold text-sky-800 hover:underline">
            Notificaciones
          </Link>
        </section>
      </div>
    </div>
  );
}

// ============================================
// RUTAS DE BOVIMEC V2
// ============================================

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<RutaProtegida />}>
        <Route path="/" element={<InicioV2 />} />
        <Route path="/recursos/:seccion" element={<RecursosBoviMec />} />

        <Route
          path="/lotes"
          element={<Navigate to="/" replace />}
        />

        {/* COMPRAS DE GANADO */}
        <Route
          path="/compras"
          element={<ComprasGanadoPage />}
        />

        <Route
          path="/lotes/:loteId"
          element={<DetalleLoteV2 />}
        />

        <Route
          path="/lotes/:loteId/informe-semanal"
          element={<InformeSemanalConversionV2 />}
        />

        <Route
          path="/perfil"
          element={<PerfilV2 />}
        />

        <Route
          path="/ganado"
          element={<GanadoPage />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;
