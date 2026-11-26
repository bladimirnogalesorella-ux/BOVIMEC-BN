
import { useState } from "react";
import { useLocation } from "react-router-dom";

import {
  AlertCircle,
  CalendarDays,
  ChevronRight,
  LogOut,
  Menu,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { cerrarSesion } from "../../services/authService";

// ==========================================
// PROPIEDADES
// ==========================================

interface HeaderProps {
  onAbrirMenu: () => void;
}

interface InformacionPagina {
  seccion: string;
  titulo: string;
  descripcion: string;
}

// ==========================================
// NOMBRES DE LAS PÁGINAS
// ==========================================

function identificarPagina(
  ruta: string
): InformacionPagina {
  if (ruta === "/") {
    return {
      seccion: "Panel administrativo",
      titulo: "Inicio",
      descripcion: "Resumen de la actividad de tu finca",
    };
  }

  const paginas = [
    {
      prefijo: "/ganado",
      seccion: "Ganadería",
      titulo: "Animales",
      descripcion: "Control y gestión del ganado",
    },
    {
      prefijo: "/lotes",
      seccion: "Ganadería",
      titulo: "Lotes",
      descripcion: "Organización de los animales",
    },
    {
      prefijo: "/solicitudes",
      seccion: "Comercial",
      titulo: "Solicitudes",
      descripcion: "Solicitudes de compra recibidas",
    },
    {
      prefijo: "/reservas",
      seccion: "Comercial",
      titulo: "Reservas",
      descripcion: "Reservas de ganado",
    },
    {
      prefijo: "/ventas",
      seccion: "Comercial",
      titulo: "Ventas",
      descripcion: "Operaciones comerciales",
    },
    {
      prefijo: "/compradores",
      seccion: "Comercial",
      titulo: "Compradores",
      descripcion: "Gestión de compradores",
    },
    {
      prefijo: "/finanzas/reportes/gastos",
      seccion: "Finanzas",
      titulo: "Reporte de gastos",
      descripcion: "Análisis económico mensual",
    },
    {
      prefijo: "/finanzas/compras",
      seccion: "Finanzas",
      titulo: "Compras de ganado",
      descripcion: "Costos de adquisición",
    },
    {
      prefijo: "/finanzas/gastos",
      seccion: "Finanzas",
      titulo: "Gastos operativos",
      descripcion: "Registro y distribución de gastos",
    },
    {
      prefijo: "/logistica/transportes",
      seccion: "Logística",
      titulo: "Transportes",
      descripcion: "Traslados y costos de transporte",
    },
    {
      prefijo: "/logistica",
      seccion: "Logística",
      titulo: "Rutas y logística",
      descripcion: "Planificación de traslados",
    },
  ];

  const encontrada = paginas.find(
    (pagina) =>
      ruta === pagina.prefijo ||
      ruta.startsWith(`${pagina.prefijo}/`)
  );

  return encontrada ?? {
    seccion: "BoviMec",
    titulo: "Administración",
    descripcion: "Sistema de gestión ganadera",
  };
}

// ==========================================
// FECHA EN BOLIVIA
// ==========================================

function obtenerFechaBolivia(): string {
  return new Intl.DateTimeFormat("es-BO", {
    timeZone: "America/La_Paz",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Header({
  onAbrirMenu,
}: HeaderProps) {
  const ubicacion = useLocation();

  const [cerrandoSesion, setCerrandoSesion] =
    useState(false);

  const [error, setError] = useState("");

  const pagina = identificarPagina(
    ubicacion.pathname
  );

  async function salir() {
    if (cerrandoSesion) return;

    setError("");
    setCerrandoSesion(true);

    try {
      await cerrarSesion();

      // Recargar la aplicación después del logout
      // evita conservar estado de la sesión anterior.
      window.location.replace("/login");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo cerrar la sesión."
      );

      setCerrandoSesion(false);
    }
  }

  return (
    <header className="relative z-30 border-b border-slate-200/80 bg-white">

      <div className="flex min-h-[82px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">

        {/* IZQUIERDA: MENÚ Y CONTEXTO */}

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

          {/* MENÚ PARA CELULARES */}

          <button
            type="button"
            aria-label="Abrir menú de navegación"
            onClick={onAbrirMenu}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 lg:hidden"
          >
            <Menu size={21} />
          </button>

          {/* IDENTIFICACIÓN DE PÁGINA */}

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
              <span>BoviMec</span>

              <ChevronRight
                size={12}
                className="shrink-0"
              />

              <span className="truncate text-indigo-600">
                {pagina.seccion}
              </span>
            </div>

            <h1 className="mt-1 truncate text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
              {pagina.titulo}
            </h1>

            <p className="mt-0.5 hidden truncate text-xs text-slate-400 sm:block">
              {pagina.descripcion}
            </p>
          </div>
        </div>

        {/* DERECHA: FECHA, USUARIO Y SESIÓN */}

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* FECHA */}

          <div className="hidden items-center gap-2.5 border-r border-slate-200 pr-5 xl:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
              <CalendarDays size={17} />
            </span>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Fecha
              </p>

              <p className="mt-0.5 text-xs font-semibold capitalize text-slate-700">
                {obtenerFechaBolivia()}
              </p>
            </div>
          </div>

          {/* ADMINISTRADOR */}

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50 px-2 py-2 sm:px-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
              <UserRound size={19} />
            </span>

            <div className="hidden sm:block">
              <p className="text-xs font-bold text-slate-900">
                Administrador
              </p>

              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                <ShieldCheck
                  size={12}
                  className="text-indigo-500"
                />

                Panel privado
              </p>
            </div>
          </div>

          {/* CERRAR SESIÓN */}

          <button
            type="button"
            onClick={() => void salir()}
            disabled={cerrandoSesion}
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"
          >
            <LogOut
              size={18}
              className={
                cerrandoSesion ? "animate-pulse" : ""
              }
            />

            <span className="hidden lg:inline">
              {cerrandoSesion
                ? "Saliendo..."
                : "Cerrar sesión"}
            </span>
          </button>
        </div>
      </div>

      {/* ERROR DE CIERRE DE SESIÓN */}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 border-t border-rose-100 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 sm:px-6 lg:px-8"
        >
          <AlertCircle size={16} />
          {error}
        </div>
      )}
    </header>
  );
}
