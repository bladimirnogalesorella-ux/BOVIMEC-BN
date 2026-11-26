
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Beef,
  CheckCircle2,
  Plus,
  Save,
  Trash2,
} from "lucide-react";

import {
  obtenerOpcionesRegistroGanado,
  type RazaAdministrativa,
  type LoteActivo,
} from "../../services/ganadoService";

import {
  registrarGanadoMasivo,
  type AnimalMasivoInput,
  type ResultadoRegistroMasivo,
} from "../../services/registroMasivoService";

interface FilaAnimal {
  id: number;
  codigo: string;
  nombreIdentificador: string;
  razaId: string;
  sexo: "MACHO" | "HEMBRA";
  precio: string;
  fechaNacimiento: string;
}

function nuevaFila(id: number): FilaAnimal {
  return {
    id,
    codigo: "",
    nombreIdentificador: "",
    razaId: "",
    sexo: "MACHO",
    precio: "0.00",
    fechaNacimiento: "",
  };
}

const campo =
  "w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none focus:border-emerald-600";

export default function RegistroMasivoPage() {
  const { loteId: parametroLote } = useParams();
  const loteId = Number(parametroLote);
  const siguienteId = useRef(2);

  const [lote, setLote] = useState<LoteActivo | null>(null);
  const [razas, setRazas] = useState<RazaAdministrativa[]>([]);
  const [filas, setFilas] = useState<FilaAnimal[]>([nuevaFila(1)]);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [resultado, setResultado] =
    useState<ResultadoRegistroMasivo | null>(null);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarOpciones() {
      setCargando(true);
      setError("");
      setLote(null);

      if (!Number.isSafeInteger(loteId) || loteId <= 0) {
        setError("El identificador del lote no es válido.");
        setCargando(false);
        return;
      }

      try {
        const opciones = await obtenerOpcionesRegistroGanado(
          controlador.signal
        );

        if (controlador.signal.aborted) return;

        setRazas(opciones.razas);

        const encontrado = opciones.lotes.find(
          (item) => Number(item.id) === loteId
        );

        if (!encontrado) {
          setError(
            "El lote no existe o no está activo para registrar ganado."
          );
        } else {
          setLote(encontrado);
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar las opciones."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargarOpciones();

    return () => controlador.abort();
  }, [loteId]);

  function actualizarFila(
    id: number,
    cambios: Partial<FilaAnimal>
  ) {
    setResultado(null);
    setFilas((anteriores) =>
      anteriores.map((fila) =>
        fila.id === id ? { ...fila, ...cambios } : fila
      )
    );
  }

  function agregarFila() {
    setResultado(null);
    setFilas((anteriores) => [
      ...anteriores,
      nuevaFila(siguienteId.current++),
    ]);
  }

  function quitarFila(id: number) {
    if (filas.length === 1) return;

    setResultado(null);
    setFilas((anteriores) =>
      anteriores.filter((fila) => fila.id !== id)
    );
  }

  function validarAnimales(): AnimalMasivoInput[] {
    const codigos = new Set<string>();

    return filas.map((fila, indice) => {
      const codigo = fila.codigo.trim().toUpperCase();
      const nombre = fila.nombreIdentificador.trim();
      const razaId = Number(fila.razaId);
      const precio = fila.precio.trim().replace(",", ".");

      if (!codigo || !nombre) {
        throw new Error(
          `Animal ${indice + 1}: completa el código y el nombre.`
        );
      }

      if (codigos.has(codigo)) {
        throw new Error(
          `El código ${codigo} está repetido en el formulario.`
        );
      }

      codigos.add(codigo);

      if (!Number.isSafeInteger(razaId) || razaId <= 0) {
        throw new Error(
          `Animal ${indice + 1}: selecciona una raza.`
        );
      }

      if (
        !/^\d+(\.\d{1,2})?$/.test(precio) ||
        !Number.isFinite(Number(precio))
      ) {
        throw new Error(
          `Animal ${indice + 1}: el precio debe tener máximo dos decimales.`
        );
      }

      return {
        codigo,
        nombreIdentificador: nombre,
        razaId,
        sexo: fila.sexo,
        precio,
        fechaNacimiento: fila.fechaNacimiento || null,
      };
    });
  }

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (guardando || !lote) return;

    setError("");
    setResultado(null);

    try {
      const animales = validarAnimales();

      setGuardando(true);

      const respuesta = await registrarGanadoMasivo(
        loteId,
        animales
      );

      if (!respuesta.exito) {
        throw new Error(respuesta.mensaje);
      }

      setResultado(respuesta);
      setFilas([nuevaFila(siguienteId.current++)]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo registrar el ganado."
      );
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">

      <Link
        to={`/lotes/${encodeURIComponent(String(parametroLote))}`}
        className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700"
      >
        <ArrowLeft size={18} />
        Volver al lote
      </Link>

      <header className="rounded-3xl bg-amber-400 p-6 text-slate-950">
        <div className="flex items-center gap-3">
          <Beef size={30} />
          <div>
            <p className="text-sm font-semibold">
              BoviMec V2
            </p>
            <h1 className="text-2xl font-extrabold">
              Registro masivo de ganado
            </h1>
          </div>
        </div>

        <p className="mt-4 text-sm">
          {lote
            ? `Lote: ${lote.nombre} (${lote.codigo})`
            : "Consultando información del lote..."}
        </p>
      </header>

      {cargando && (
        <p className="text-sm text-slate-500">
          Cargando razas y datos del lote...
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {resultado && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800"
        >
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 size={22} />
            {resultado.mensaje}
          </div>

          <p className="mt-2 text-sm">
            Animales registrados: {resultado.totalAnimales}
          </p>

          {resultado.codigos.length > 0 && (
            <p className="mt-2 break-words text-sm">
              Códigos: {resultado.codigos.join(", ")}
            </p>
          )}

          <Link
            to={`/lotes/${loteId}`}
            className="mt-4 inline-block rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white"
          >
            Ver lote actualizado
          </Link>
        </div>
      )}

      {lote && !cargando && (
        <form onSubmit={guardar} className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold">
              Animales a registrar ({filas.length})
            </h2>

            <button
              type="button"
              onClick={agregarFila}
              disabled={guardando}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white disabled:opacity-50"
            >
              <Plus size={18} />
              Agregar
            </button>
          </div>

          {filas.map((fila, indice) => (
            <section
              key={fila.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-extrabold">
                  Animal {indice + 1}
                </h3>

                <button
                  type="button"
                  disabled={guardando || filas.length === 1}
                  onClick={() => quitarFila(fila.id)}
                  aria-label={`Quitar animal ${indice + 1}`}
                  className="rounded-lg p-2 text-red-600 disabled:opacity-30"
                >
                  <Trash2 size={19} />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-semibold">
                  Código único *
                  <input
                    required
                    maxLength={30}
                    className={campo}
                    value={fila.codigo}
                    placeholder="BOV-001"
                    onChange={(e) =>
                      actualizarFila(fila.id, {
                        codigo: e.target.value,
                      })
                    }
                  />
                </label>

                <label className="space-y-2 text-sm font-semibold">
                  Nombre o identificador *
                  <input
                    required
                    maxLength={100}
                    className={campo}
                    value={fila.nombreIdentificador}
                    onChange={(e) =>
                      actualizarFila(fila.id, {
                        nombreIdentificador: e.target.value,
                      })
                    }
                  />
                </label>

                <label className="space-y-2 text-sm font-semibold">
                  Raza *
                  <select
                    required
                    className={campo}
                    value={fila.razaId}
                    onChange={(e) =>
                      actualizarFila(fila.id, {
                        razaId: e.target.value,
                      })
                    }
                  >
                    <option value="">Seleccionar raza</option>
                    {razas.map((raza) => (
                      <option key={raza.id} value={raza.id}>
                        {raza.nombre}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2 text-sm font-semibold">
                  Sexo *
                  <select
                    className={campo}
                    value={fila.sexo}
                    onChange={(e) =>
                      actualizarFila(fila.id, {
                        sexo: e.target.value as
                          | "MACHO"
                          | "HEMBRA",
                      })
                    }
                  >
                    <option value="MACHO">Macho</option>
                    <option value="HEMBRA">Hembra</option>
                  </select>
                </label>

                <label className="space-y-2 text-sm font-semibold">
                  Precio referencial (Bs) *
                  <input
                    required
                    className={campo}
                    inputMode="decimal"
                    value={fila.precio}
                    onChange={(e) =>
                      actualizarFila(fila.id, {
                        precio: e.target.value,
                      })
                    }
                  />
                </label>

                <label className="space-y-2 text-sm font-semibold">
                  Fecha de nacimiento
                  <input
                    type="date"
                    className={campo}
                    value={fila.fechaNacimiento}
                    onChange={(e) =>
                      actualizarFila(fila.id, {
                        fechaNacimiento: e.target.value,
                      })
                    }
                  />
                </label>
              </div>
            </section>
          ))}

          {razas.length === 0 && (
            <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
              No hay razas disponibles. Registra al menos
              una raza en Django antes de guardar animales.
            </p>
          )}

          <button
            type="submit"
            disabled={guardando || razas.length === 0}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-4 font-extrabold text-white disabled:opacity-50"
          >
            <Save size={21} />
            {guardando
              ? "Guardando animales..."
              : `Guardar ${filas.length} animal(es)`}
          </button>
        </form>
      )}
    </div>
  );
}
