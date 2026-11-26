
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import {
  X,
  Loader2,
  ShoppingCart,
  AlertCircle,
} from "lucide-react";

import {
  obtenerReservasAdministrativas,
  obtenerDetalleReserva,
  type ReservaAdministrativa,
  type AnimalReservado,
} from "../../services/reservasService";

import {
  registrarVentaReservada,
} from "../../services/ventasService";


interface Props {
  onClose: () => void;
  onSuccess: (mensaje: string) => void;
}


function formatoMoneda(valor: number): string {
  return valor.toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}


export default function VentaReservadaModal({
  onClose,
  onSuccess,
}: Props) {
  const [reservas, setReservas] = useState<
    ReservaAdministrativa[]
  >([]);

  const [reservaId, setReservaId] = useState("");

  const [comprador, setComprador] = useState("");

  const [animales, setAnimales] = useState<
    AnimalReservado[]
  >([]);

  const [seleccionados, setSeleccionados] = useState<
    Record<string, string>
  >({});

  const [observacion, setObservacion] = useState("");

  const [cargando, setCargando] = useState(true);
  const [cargandoDetalle, setCargandoDetalle] =
    useState(false);

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  // =====================================
  // CARGAR RESERVAS ACTIVAS
  // =====================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarReservas() {
      try {
        const datos =
          await obtenerReservasAdministrativas(
            controlador.signal
          );

        if (controlador.signal.aborted) return;

        const ahora = Date.now();

        setReservas(
          datos.filter(
            (reserva) =>
              reserva.estado === "ACTIVA" &&
              new Date(
                reserva.fechaVencimiento
              ).getTime() > ahora
          )
        );
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar las reservas."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargarReservas();

    return () => controlador.abort();
  }, []);

  // =====================================
  // CARGAR ANIMALES DE LA RESERVA
  // =====================================

  useEffect(() => {
    setAnimales([]);
    setSeleccionados({});
    setComprador("");
    setError("");

    if (!reservaId) return;

    const controlador = new AbortController();

    async function cargarDetalle() {
      setCargandoDetalle(true);

      try {
        const detalle = await obtenerDetalleReserva(
          Number(reservaId),
          controlador.signal
        );

        if (controlador.signal.aborted) return;

        if (!detalle) {
          throw new Error(
            "No se encontró la reserva seleccionada."
          );
        }

        if (
          detalle.reserva.estado !== "ACTIVA" ||
          new Date(
            detalle.reserva.fechaVencimiento
          ).getTime() <= Date.now()
        ) {
          throw new Error(
            "La reserva ya no está activa o ha vencido."
          );
        }

        if (detalle.reserva.comprador.estado !== "ACTIVO") {
          throw new Error(
            "El comprador de la reserva está inactivo."
          );
        }

        setComprador(
          `${detalle.reserva.comprador.nombres} ${
            detalle.reserva.comprador.apellidos
          }`
        );

        setAnimales(
          detalle.animales.filter(
            (animal) =>
              animal.estado === "RESERVADO"
          )
        );
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo consultar la reserva."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargandoDetalle(false);
        }
      }
    }

    void cargarDetalle();

    return () => controlador.abort();
  }, [reservaId]);

  // =====================================
  // CALCULAR TOTAL
  // =====================================

  const total = useMemo(() => {
    return Object.values(seleccionados).reduce(
      (suma, precio) =>
        suma + (Number(precio) || 0),
      0
    );
  }, [seleccionados]);

  const cantidadSeleccionada =
    Object.keys(seleccionados).length;

  // =====================================
  // SELECCIONAR ANIMAL
  // =====================================

  function alternarAnimal(animal: AnimalReservado) {
    setSeleccionados((actual) => {
      const nuevo = { ...actual };

      if (nuevo[animal.id] !== undefined) {
        delete nuevo[animal.id];
      } else {
        nuevo[animal.id] = animal.precio;
      }

      return nuevo;
    });
  }

  // =====================================
  // REGISTRAR VENTA RESERVADA
  // =====================================

  async function guardarVenta(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setError("");

    const id = Number(reservaId);

    if (!Number.isSafeInteger(id) || id <= 0) {
      setError("Selecciona una reserva válida.");
      return;
    }

    if (cantidadSeleccionada === 0) {
      setError(
        "Debes seleccionar al menos un animal."
      );
      return;
    }

    const detalles = Object.entries(
      seleccionados
    ).map(([ganadoId, precioVenta]) => ({
      ganadoId: Number(ganadoId),
      precioVenta,
    }));

    const preciosValidos = detalles.every(
      (detalle) =>
        Number.isSafeInteger(detalle.ganadoId) &&
        detalle.ganadoId > 0 &&
        /^\d+(\.\d{1,2})?$/.test(
          detalle.precioVenta
        ) &&
        Number.isFinite(
          Number(detalle.precioVenta)
        ) &&
        Number(detalle.precioVenta) <=
          9999999999.99
    );

    if (!preciosValidos) {
      setError(
        "Los precios deben ser números no negativos "
        + "con máximo dos decimales."
      );
      return;
    }

    setGuardando(true);

    try {
      const resultado = await registrarVentaReservada({
        reservaId: id,
        detalles,
        observacion: observacion.trim(),
      });

      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }

      onSuccess(resultado.mensaje);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo registrar la venta."
      );
    } finally {
      setGuardando(false);
    }
  }

  // =====================================
  // INTERFAZ
  // =====================================

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Vender desde reserva
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Registra una venta de ganado reservado.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={guardando}
            aria-label="Cerrar"
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={22} />
          </button>
        </div>

        {cargando ? (
          <div className="flex justify-center gap-3 py-10">
            <Loader2 className="animate-spin" />
            <span>Cargando reservas...</span>
          </div>
        ) : (
          <form
            onSubmit={guardarVenta}
            className="space-y-5"
          >
            <label className="block text-sm font-medium">
              Reserva activa

              <select
                value={reservaId}
                required
                disabled={guardando}
                onChange={(e) =>
                  setReservaId(e.target.value)
                }
                className="mt-2 w-full rounded-xl border border-slate-200 p-3"
              >
                <option value="">
                  Seleccionar reserva
                </option>

                {reservas.map((reserva) => (
                  <option
                    key={reserva.id}
                    value={reserva.id}
                  >
                    Reserva #{reserva.id} —{" "}
                    {reserva.comprador.nombres}{" "}
                    {reserva.comprador.apellidos}
                  </option>
                ))}
              </select>
            </label>

            {reservaId && (
              <>
                {cargandoDetalle ? (
                  <div className="flex gap-2 py-6 text-sm text-slate-600">
                    <Loader2 className="animate-spin" size={18} />
                    Cargando animales...
                  </div>
                ) : (
                  <>
                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">
                        Comprador de la reserva
                      </p>

                      <p className="mt-1 font-semibold text-slate-900">
                        {comprador || "No disponible"}
                      </p>
                    </div>

                    <div>
                      <h3 className="mb-3 text-sm font-semibold">
                        Animales reservados
                      </h3>

                      {animales.length === 0 ? (
                        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                          No hay animales reservados disponibles
                          para esta venta.
                        </p>
                      ) : (
                        <div className="max-h-64 space-y-3 overflow-y-auto rounded-xl border border-slate-200 p-3">
                          {animales.map((animal) => (
                            <div
                              key={animal.id}
                              className="rounded-lg bg-slate-50 p-3"
                            >
                              <label className="flex items-center gap-3 text-sm">
                                <input
                                  type="checkbox"
                                  disabled={guardando}
                                  checked={
                                    seleccionados[animal.id] !== undefined
                                  }
                                  onChange={() =>
                                    alternarAnimal(animal)
                                  }
                                />

                                <span>
                                  <strong>{animal.codigo}</strong>
                                  {" — "}
                                  {animal.nombreIdentificador}
                                </span>
                              </label>

                              {seleccionados[animal.id] !== undefined && (
                                <div className="mt-3 flex items-center gap-2">
                                  <span className="text-sm">Bs</span>

                                  <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    required
                                    disabled={guardando}
                                    value={
                                      seleccionados[animal.id]
                                    }
                                    onChange={(e) =>
                                      setSeleccionados(
                                        (actual) => ({
                                          ...actual,
                                          [animal.id]:
                                            e.target.value,
                                        })
                                      )
                                    }
                                    className="w-40 rounded-lg border border-slate-200 p-2 text-sm"
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </>
            )}

            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-sm text-emerald-700">
                Animales seleccionados: {cantidadSeleccionada}
              </p>

              <p className="mt-2 text-2xl font-bold text-emerald-800">
                Total: Bs {formatoMoneda(total)}
              </p>
            </div>

            <label className="block text-sm font-medium">
              Observación

              <textarea
                rows={3}
                value={observacion}
                disabled={guardando}
                onChange={(e) =>
                  setObservacion(e.target.value)
                }
                className="mt-2 w-full rounded-xl border border-slate-200 p-3"
              />
            </label>

            <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
              La venta se registrará como PENDIENTE.
              Los animales permanecerán RESERVADOS
              hasta que se confirme la venta.
            </p>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 text-sm text-red-700"
              >
                <AlertCircle size={17} />
                {error}
              </div>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={guardando}
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
              >
                Volver
              </button>

              <button
                type="submit"
                disabled={
                  guardando ||
                  cargandoDetalle ||
                  cantidadSeleccionada === 0
                }
                className="flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
              >
                {guardando ? (
                  <Loader2
                    size={17}
                    className="animate-spin"
                  />
                ) : (
                  <ShoppingCart size={17} />
                )}

                Registrar venta
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
