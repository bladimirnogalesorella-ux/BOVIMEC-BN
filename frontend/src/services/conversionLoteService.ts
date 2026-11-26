const formatoFechaBolivia = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "America/La_Paz",
});

export function fechaBolivia(): string {
  const partes = formatoFechaBolivia.formatToParts(new Date());
  const valor = (tipo: string) => partes.find((parte) => parte.type === tipo)?.value ?? "";
  return [valor("year"), valor("month"), valor("day")].join("-");
}

function cookie(nombre: string): string {
  const encontrada = document.cookie
    .split(";")
    .map((parte) => parte.trim())
    .find((parte) => parte.startsWith(`${nombre}=`));
  return encontrada ? decodeURIComponent(encontrada.slice(nombre.length + 1)) : "";
}

export async function ejecutarGraphQLConversion<T>(
  query: string,
  variables: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const csrfRespuesta = await fetch("/api/auth/csrf/", { credentials: "include", signal });
  if (!csrfRespuesta.ok) throw new Error("No se pudo preparar la sesión.");

  const csrfDatos = (await csrfRespuesta.json()) as { csrfToken?: string; csrf_token?: string };
  const csrf = cookie("csrftoken") || csrfDatos.csrfToken || csrfDatos.csrf_token;
  if (!csrf) throw new Error("No se obtuvo el token CSRF.");

  const respuesta = await fetch("/graphql/", {
    method: "POST",
    credentials: "include",
    signal,
    headers: { "Content-Type": "application/json", "X-CSRFToken": csrf },
    body: JSON.stringify({ query, variables }),
  });
  if (!respuesta.ok) throw new Error(`Error del servidor: HTTP ${respuesta.status}`);

  let resultado: { data?: T; errors?: Array<{ message: string }> };
  try {
    resultado = await respuesta.json();
  } catch {
    throw new Error("Django devolvió HTML en lugar de JSON.");
  }
  if (resultado.errors?.length) {
    throw new Error(resultado.errors.map((error) => error.message).join("; "));
  }
  if (!resultado.data) throw new Error("GraphQL no devolvió información.");
  return resultado.data;
}
