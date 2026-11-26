
import { Link, NavLink } from "react-router-dom";
 
import {
  ArrowUpRight,
  BarChart3,
  Beef,
  BookmarkCheck,
  ClipboardList,
  LayoutDashboard,
  Layers,
  Route,
  ShoppingBag,
  ShoppingCart,
  Store,
  Truck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type Enlace = {
  nombre: string;
  ruta: string;
  icono: LucideIcon;
};

type Grupo = {
  nombre: string;
  enlaces: Enlace[];
};

const grupos: Grupo[] = [
  {
    nombre: "GANADERÍA",
    enlaces: [
      { nombre: "Animales", ruta: "/ganado", icono: Beef },
      { nombre: "Lotes", ruta: "/lotes", icono: Layers },
    ],
  },
  {
    nombre: "COMERCIAL",
    enlaces: [
      {
        nombre: "Solicitudes",
        ruta: "/solicitudes",
        icono: ClipboardList,
      },
      {
        nombre: "Reservas",
        ruta: "/reservas",
        icono: BookmarkCheck,
      },
      {
        nombre: "Ventas",
        ruta: "/ventas",
        icono: ShoppingCart,
      },
      {
        nombre: "Compradores",
        ruta: "/compradores",
        icono: Users,
      },
    ],
  },
  {
    nombre: "FINANZAS",
    enlaces: [
      {
        nombre: "Compras de ganado",
        ruta: "/finanzas/compras",
        icono: ShoppingBag,
      },
      {
        nombre: "Gastos operativos",
        ruta: "/finanzas/gastos",
        icono: Wallet,
      },
      {
        nombre: "Reportes",
        ruta: "/finanzas/reportes/gastos",
        icono: BarChart3,
      },
    ],
  },
  {
    nombre: "LOGÍSTICA",
    enlaces: [
      {
        nombre: "Rutas",
        ruta: "/logistica",
        icono: Route,
      },
      {
        nombre: "Transportes",
        ruta: "/logistica/transportes",
        icono: Truck,
      },
    ],
  },
];

function enlaceEstilo(activo: boolean): string {
  const base =
    "group flex items-center gap-3 rounded-xl " +
    "px-3 py-2.5 text-[13px] font-medium " +
    "transition-all duration-200";

  return activo
    ? `${base} bg-[#E9EEFF] text-[#19294F] font-bold`
    : `${base} text-[#687694] hover:bg-[#F1F4FC] hover:text-[#19294F]`;
}

function ItemMenu({ item }: { item: Enlace }) {
  const Icono = item.icono;

  return (
    <NavLink
      to={item.ruta}
      end
      className={({ isActive }) => enlaceEstilo(isActive)}
    >
      {({ isActive }) => (
        <>
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
              isActive
                ? "bg-[#D8E3FC] text-[#19294F]"
                : "text-[#8D9AB5] group-hover:bg-white group-hover:text-[#19294F]"
            }`}
          >
            <Icono size={18} strokeWidth={1.9} />
          </span>

          <span className="min-w-0 flex-1">
            {item.nombre}
          </span>

          {isActive && (
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4867D8]" />
          )}
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  return (
    <aside className="flex h-full min-h-screen w-64 shrink-0 flex-col border-r border-[#E6ECF6] bg-[#FCFDFF] text-[#233253] lg:h-screen lg:overflow-y-auto">

      {/* IDENTIDAD */}

      <div className="px-5 pb-5 pt-7">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#4867D8]"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#19294F] text-white shadow-sm">
            <Beef size={26} strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <h1 className="text-[22px] font-black tracking-[-0.8px] text-[#19294F]">
              BoviMec
            </h1>

            <p className="text-[11px] font-medium text-[#8E9CB5]">
              Gestión Ganadera
            </p>
          </div>
        </Link>
      </div>

      {/* INDICADOR DE PANEL */}

      <div className="mx-4 mb-6 flex items-center gap-3 rounded-2xl border border-[#E8EDF7] bg-white px-4 py-3 shadow-[0_3px_14px_rgba(28,62,43,0.03)]">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0F3FC]">
          <LayoutDashboard
            size={18}
            className="text-[#4E65C7]"
          />
        </span>

        <div>
          <p className="text-xs font-bold text-[#263656]">
            Panel de control
          </p>
          <p className="mt-0.5 text-[10px] text-[#93A2BD]">
            Administración
          </p>
        </div>
      </div>

      {/* NAVEGACIÓN */}

      <nav
        aria-label="Menú principal"
        className="flex-1 space-y-6 px-3 pb-6"
      >
        <div>
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9CAAC3]">
            PRINCIPAL
          </p>

          <ItemMenu
            item={{
              nombre: "Inicio",
              ruta: "/",
              icono: LayoutDashboard,
            }}
          />
        </div>

        {grupos.map((grupo) => (
          <div key={grupo.nombre}>
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9CAAC3]">
              {grupo.nombre}
            </p>

            <div className="space-y-0.5">
              {grupo.enlaces.map((item) => (
                <ItemMenu
                  key={item.ruta}
                  item={item}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* ACCESO PÚBLICO */}

      <div className="mt-auto border-t border-[#E9EDF7] px-4 pb-5 pt-4">
        <Link
          to="/catalogo"
          className="flex items-center justify-between gap-3 rounded-xl bg-[#E8EFFF] px-3 py-3 text-xs font-bold text-[#435DB9] transition hover:bg-[#DCE6FF]"
        >
          <span className="flex items-center gap-2">
            <Store size={18} />
            Catálogo público
          </span>

          <ArrowUpRight size={17} />
        </Link>

        <p className="mt-5 text-center text-[10px] text-[#A0AEC8]">
          BoviMec · © 2026
        </p>
      </div>
    </aside>
  );
}
