import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
  to?: string;
  children?: string;
};

export default function EnlaceVolver({ to = "/", children = "Volver al inicio" }: Props) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-current px-3 py-1.5 text-sm font-semibold hover:underline"
    >
      <ArrowLeft size={17} aria-hidden="true" />
      {children}
    </Link>
  );
}
