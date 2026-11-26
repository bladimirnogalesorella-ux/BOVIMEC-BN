# frontend/src/components/layout/EnlaceVolver.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/layout/EnlaceVolver.tsx)

17 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` import { ArrowLeft } from "lucide-react"; ` | Importa los símbolos indicados desde ` lucide-react `. |
| 2 | ` import { Link } from "react-router-dom"; ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 4 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 5 | ` to?: string; ` | Define la propiedad opcional ` to ` mediante ` string `. |
| 6 | ` children?: string; ` | Define la propiedad opcional ` children ` mediante ` string `. |
| 7 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 9 | ` export default function EnlaceVolver({ to = "/", children = "Volver al inicio" }: Props) { ` | Declara una función con el nombre ` EnlaceVolver `. |
| 10 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 11 | ` <Link ` | Completa la declaración o expresión en ` EnlaceVolver ` con el fragmento indicado. |
| 12 | ` to={to} ` | Indica la ruta de destino mediante ` {to} `. |
| 13 | ` className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-current px-3 py-1.5 text-sm font-semibold hover:underline" ` | Aplica clases de estilo mediante ` "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-current px-3 py-1.5 text-sm font-semibold hover:underline" `. |
| 14 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 15 | ` <ArrowLeft size={17} aria-hidden="true" /> ` | Renderiza el componente ` ArrowLeft `. |
| 16 | ` {children} ` | Aporta texto o contenido al elemento abierto. |
| 17 | ` </Link> ` | Cierra el elemento ` Link `. |
| 18 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 19 | ` } ` | Abre o cierra los delimitadores de la estructura. |
