
import { useEffect, useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Eye,
  Pencil,
  Phone,
  AlertCircle,
  X,
} from "lucide-react";

import {
  obtenerCompradoresAdministrativos,
  crearComprador,
  actualizarComprador,
  type CompradorAdministrativo,
  type EstadoComprador,
  type RegistroCompradorDatos,
} from "../../services/compradoresService";

type Filtro = "TODOS" | EstadoComprador;
type ModoFormulario = "CREAR" | "EDITAR";

const formularioVacio: RegistroCompradorDatos = {
  nombres: "",
  apellidos: "",
  telefono: "",
  ciNit: "",
  email: "",
  direccion: "",
  estado: "ACTIVO",
};

export default function CompradoresPage() {
  const [compradores, setCompradores] = useState<
    CompradorAdministrativo[]
  >([]);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("TODOS");
  const [recarga, setRecarga] = useState(0);

  const [modo, setModo] = useState<ModoFormulario>("CREAR");
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [datos, setDatos] = useState<RegistroCompradorDatos>(
    formularioVacio
  );

  const [compradorEditar, setCompradorEditar] =
    useState<CompradorAdministrativo | null>(null);

  const [compradorDetalle, setCompradorDetalle] =
    useState<CompradorAdministrativo | null>(null);

  const [guardando, setGuardando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        const resultado =
          await obtenerCompradoresAdministrativos(
            controller.signal
          );

        if (!controller.signal.aborted) {
          setCompradores(resultado);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar los compradores."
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

  const estadisticas = useMemo(() => ({
    total: compradores.length,
    activos: compradores.filter(
      (c) => c.estado === "ACTIVO"
    ).length,
    inactivos: compradores.filter(
      (c) => c.estado === "INACTIVO"
    ).length,
  }), [compradores]);

  const filtrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return compradores.filter((c) => {
      const busquedaValida = [
        c.nombres,
        c.apellidos,
        c.ciNit || "",
        c.telefono,
        c.email,
      ].some((valor) => valor.toLowerCase().includes(texto));

      const estadoValido =
        filtro === "TODOS" || c.estado === filtro;

      return busquedaValida && estadoValido;
    });
  }, [compradores, busqueda, filtro]);

  function abrirCreacion() {
    setModo("CREAR");
    setCompradorEditar(null);
    setDatos({ ...formularioVacio });
    setErrorFormulario("");
    setFormularioAbierto(true);
  }

  function abrirEdicion(c: CompradorAdministrativo) {
    setModo("EDITAR");
    setCompradorEditar(c);
    setErrorFormulario("");

    setDatos({
      nombres: c.nombres,
      apellidos: c.apellidos,
      telefono: c.telefono,
      ciNit: c.ciNit || "",
      email: c.email,
      direccion: c.direccion,
      estado: c.estado,
    });

    setFormularioAbierto(true);
  }

  function cambiarCampo(
    campo: keyof RegistroCompradorDatos,
    valor: string
  ) {
    setDatos((actual) => ({
      ...actual,
      [campo]: valor,
    }));
  }

  async function guardar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (guardando) return;

    setErrorFormulario("");

    const limpio = {
      nombres: datos.nombres.trim(),
      apellidos: datos.apellidos.trim(),
      telefono: datos.telefono.trim(),
      ciNit: datos.ciNit?.trim() || null,
      email: datos.email?.trim() || "",
      direccion: datos.direccion?.trim() || "",
      estado: datos.estado || "ACTIVO",
    };

    if (!limpio.nombres || !limpio.apellidos) {
      setErrorFormulario("Ingresa nombres y apellidos.");
      return;
    }

    if (!/^[0-9]{8}$/.test(limpio.telefono)) {
      setErrorFormulario(
        "El teléfono debe tener exactamente 8 dígitos."
      );
      return;
    }

    setGuardando(true);

    try {
      const resultado =
        modo === "CREAR"
          ? await crearComprador(limpio)
          : await actualizarComprador({
              ...limpio,
              compradorId: Number(compradorEditar?.id),
            });

      if (!resultado.exito) {
        setErrorFormulario(resultado.mensaje);
        return;
      }

      setFormularioAbierto(false);
      setCompradorEditar(null);
      setExito(resultado.mensaje);
      setRecarga((actual) => actual + 1);
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No fue posible guardar el comprador."
      );
    } finally {
      setGuardando(false);
    }
  }

  function fecha(valor: string) {
    const fechaRegistro = new Date(valor);

    return Number.isNaN(fechaRegistro.getTime())
      ? "Sin fecha"
      : fechaRegistro.toLocaleDateString("es-BO");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-600">
            Administración ganadera
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Gestión de compradores
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Administra los datos de los compradores de ganado.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRecarga((n) => n + 1)}
            disabled={cargando}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Actualizar
          </button>

          <button
            type="button"
            onClick={abrirCreacion}
            className="flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            <UserPlus size={18} />
            Nuevo comprador
          </button>
        </div>
      </div>

      {exito && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <CheckCircle2 size={19} />
          {exito}
          <button
            type="button"
            className="ml-auto"
            onClick={() => setExito("")}
            aria-label="Cerrar mensaje"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            titulo: "Total compradores",
            valor: estadisticas.total,
            icono: Users,
          },
          {
            titulo: "Compradores activos",
            valor: estadisticas.activos,
            icono: CheckCircle2,
          },
          {
            titulo: "Compradores inactivos",
            valor: estadisticas.inactivos,
            icono: XCircle,
          },
        ].map((tarjeta) => {
          const Icono = tarjeta.icono;
          return (
            <div
              key={tarjeta.titulo}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex justify-between">
                <span className="text-sm text-slate-500">
                  {tarjeta.titulo}
                </span>
                <Icono size={21} className="text-emerald-600" />
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {tarjeta.valor}
              </p>
            </div>
          );
        })}
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Compradores registrados
            </h2>
            <p className="text-sm text-slate-500">
              {filtrados.length} resultados
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-3 text-slate-400"
              />
              <input
                type="search"
                placeholder="Buscar comprador..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm"
              />
            </div>

            <select
              value={filtro}
              onChange={(e) => setFiltro(e.target.value as Filtro)}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
            >
              <option value="TODOS">Todos</option>
              <option value="ACTIVO">Activos</option>
              <option value="INACTIVO">Inactivos</option>
            </select>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="flex items-center gap-2 p-5 text-sm text-red-600"
          >
            <AlertCircle size={18} />
            {error}
          </p>
        )}

        {cargando ? (
          <div className="p-12 text-center text-slate-500">
            Cargando compradores...
          </div>
        ) : !error && filtrados.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            No se encontraron compradores.
          </div>
        ) : !error ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Comprador</th>
                  <th className="px-5 py-4">CI/NIT</th>
                  <th className="px-5 py-4">Teléfono</th>
                  <th className="px-5 py-4">Estado</th>
                  <th className="px-5 py-4">Registro</th>
                  <th className="px-5 py-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtrados.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {c.nombres} {c.apellidos}
                      </p>
                      <p className="text-xs text-slate-500">
                        {c.email || "Sin correo"}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      {c.ciNit || "Sin CI/NIT"}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2">
                        <Phone size={15} />
                        {c.telefono}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={
                          c.estado === "ACTIVO"
                            ? "rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                            : "rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700"
                        }
                      >
                        {c.estado}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {fecha(c.fechaRegistro)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setCompradorDetalle(c)}
                          className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700"
                        >
                          <Eye size={15} />
                          Detalle
                        </button>
                        <button
                          type="button"
                          onClick={() => abrirEdicion(c)}
                          className="flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
                        >
                          <Pencil size={15} />
                          Editar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>

      {formularioAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                {modo === "CREAR"
                  ? "Nuevo comprador"
                  : "Editar comprador"}
              </h2>
              <button
                type="button"
                disabled={guardando}
                onClick={() => setFormularioAbierto(false)}
                aria-label="Cerrar formulario"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={guardar} className="space-y-4">
              {([
                ["nombres", "Nombres", true],
                ["apellidos", "Apellidos", true],
                ["telefono", "Teléfono", true],
                ["ciNit", "CI/NIT", false],
                ["email", "Correo electrónico", false],
              ] as const).map(([campo, etiqueta, obligatorio]) => (
                <label
                  key={campo}
                  className="block text-sm font-medium text-slate-700"
                >
                  {etiqueta}
                  <input
                    type={campo === "email" ? "email" : "text"}
                    required={obligatorio}
                    value={datos[campo] ?? ""}
                    onChange={(e) =>
                      cambiarCampo(campo, e.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
                  />
                </label>
              ))}

              <label className="block text-sm font-medium text-slate-700">
                Dirección
                <textarea
                  rows={3}
                  value={datos.direccion ?? ""}
                  onChange={(e) =>
                    cambiarCampo("direccion", e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Estado
                <select
                  value={datos.estado ?? "ACTIVO"}
                  onChange={(e) =>
                    cambiarCampo("estado", e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
                >
                  <option value="ACTIVO">Activo</option>
                  <option value="INACTIVO">Inactivo</option>
                </select>
              </label>

              {errorFormulario && (
                <p role="alert" className="text-sm text-red-600">
                  {errorFormulario}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => setFormularioAbierto(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={guardando}
                  className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {guardando ? "Guardando..." : "Guardar comprador"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {compradorDetalle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                Detalle del comprador
              </h2>
              <button
                type="button"
                onClick={() => setCompradorDetalle(null)}
                aria-label="Cerrar detalle"
              >
                <X size={22} />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              {[
                ["Nombres", compradorDetalle.nombres],
                ["Apellidos", compradorDetalle.apellidos],
                ["CI/NIT", compradorDetalle.ciNit || "No registrado"],
                ["Teléfono", compradorDetalle.telefono],
                ["Correo", compradorDetalle.email || "No registrado"],
                ["Dirección", compradorDetalle.direccion || "No registrada"],
                ["Estado", compradorDetalle.estado],
                ["Registro", fecha(compradorDetalle.fechaRegistro)],
              ].map(([etiqueta, valor]) => (
                <div
                  key={etiqueta}
                  className="flex justify-between gap-4 border-b border-slate-100 py-2"
                >
                  <span className="text-slate-500">{etiqueta}</span>
                  <span className="text-right font-semibold text-slate-900">
                    {valor}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCompradorDetalle(null)}
              className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
