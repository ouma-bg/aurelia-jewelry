import Link from "next/link";
import { Gem } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20 text-center">
      <div>
        <Gem
          className="mx-auto h-14 w-14 text-[color:var(--gold)]"
          strokeWidth={1.25}
        />
        <h1 className="mt-6 font-heading text-5xl uppercase tracking-[0.12em] text-[rgb(var(--foreground))]">
          Page introuvable
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[rgb(var(--muted))]">
          Cette pièce semble avoir quitté la vitrine.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex border border-[color:var(--gold)] bg-[color:var(--gold)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#0A0A0A] transition hover:bg-[color:var(--gold)]/90"
        >
          Retour à la maison
        </Link>
      </div>
    </div>
  );
}
