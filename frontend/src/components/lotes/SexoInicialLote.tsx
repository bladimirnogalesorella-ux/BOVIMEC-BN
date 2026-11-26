export type SexoInicialLote = {
  machosIniciales: number;
  hembrasIniciales: number;
};

type Campos = { machos: string; hembras: string };

export function leerSexoInicial(campos: Campos, cantidadInicial: number): SexoInicialLote | null {
  const valores = [campos.machos.trim(), campos.hembras.trim()];
  if (!valores.every((valor) => valor === "" || /^\d+$/.test(valor))) return null;

  const [machosIniciales, hembrasIniciales] = valores.map(Number);
  if (!Number.isSafeInteger(machosIniciales) || !Number.isSafeInteger(hembrasIniciales)) return null;
  if (machosIniciales + hembrasIniciales > cantidadInicial) return null;

  return { machosIniciales, hembrasIniciales };
}

export function CamposSexoInicialLote({
  campos,
  onChange,
  cantidadInicial,
  disabled,
}: {
  campos: Campos;
  onChange: (campos: Campos) => void;
  cantidadInicial: number;
  disabled: boolean;
}) {
  const sexo = leerSexoInicial(campos, cantidadInicial);
  return (
    <fieldset className="space-y-2 border-b border-slate-200 py-4" disabled={disabled}>
      <legend className="pt-4 text-sm font-semibold text-slate-900">
        Sexo al ingreso <span className="font-normal text-slate-500">(opcional)</span>
      </legend>
      <div className="grid grid-cols-2 gap-3">
        {([["machos", "Machos"], ["hembras", "Hembras"]] as const).map(([campo, nombre]) => (
          <label key={campo} className="block min-w-0 text-sm text-slate-700">
            {nombre}
            <input
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={campos[campo]}
              onChange={(evento) => onChange({ ...campos, [campo]: evento.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 tabular-nums"
            />
          </label>
        ))}
      </div>
      {sexo && cantidadInicial > 0 && (
        <p className="text-xs text-slate-600">
          Sin clasificar · {cantidadInicial - sexo.machosIniciales - sexo.hembrasIniciales}
        </p>
      )}
    </fieldset>
  );
}

export function ResumenSexoInicialLote({
  cantidadInicial,
  machosIniciales,
  hembrasIniciales,
}: SexoInicialLote & { cantidadInicial: number }) {
  const sinClasificar = Math.max(cantidadInicial - machosIniciales - hembrasIniciales, 0);
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 print:break-inside-avoid">
      <h3 className="mb-3 text-sm font-bold text-slate-900">Sexo al ingreso</h3>
      <dl className="grid grid-cols-3 gap-2 text-sm">
        {[["Machos", machosIniciales], ["Hembras", hembrasIniciales], ["Sin clasificar", sinClasificar]]
          .map(([etiqueta, cantidad]) => (
            <div key={etiqueta}>
              <dt className="text-xs text-slate-600">{etiqueta}</dt>
              <dd className="mt-1 font-bold tabular-nums">{Number(cantidad).toLocaleString("es-BO")}</dd>
            </div>
          ))}
      </dl>
    </section>
  );
}
