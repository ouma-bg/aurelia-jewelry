import Link from "next/link";
import { Fragment } from "react";
import {
  Facebook,
  Instagram,
  Pin,
  Truck,
  Undo2,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const legal = [
  { href: "#", label: "Mentions légales" },
  { href: "#", label: "CGV" },
  { href: "#", label: "Confidentialité" },
  { href: "#", label: "Cookies" },
  { href: "#", label: "Plan du site" },
];

const trust = [
  { icon: Truck, label: "Livraison sécurisée" },
  { icon: Undo2, label: "Retour offert" },
  { icon: ShieldCheck, label: "Paiement sécurisé" },
  { icon: Headphones, label: "Conciergerie privée" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--gold)]/20 bg-[rgb(var(--surface))] text-sm text-[rgb(var(--foreground))]">
      <section
        className="border-b border-[color:var(--gold)]/15 bg-[rgb(var(--surface-muted)/0.35))] py-8"
        aria-label="Nos engagements service"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-6 px-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))] sm:gap-x-0">
          {trust.map(({ icon: Icon, label }, i) => (
            <Fragment key={label}>
              {i > 0 ? (
                <span
                  className="hidden h-4 w-px shrink-0 bg-[color:var(--gold)]/25 sm:inline sm:mx-3"
                  aria-hidden
                />
              ) : null}
              <div className="flex items-center gap-2.5">
                <Icon
                  className="h-5 w-5 shrink-0 text-[color:var(--gold)]"
                  strokeWidth={1.35}
                />
                <span className="whitespace-nowrap">{label}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-14 pt-16 text-center">
        <div className="mb-4 flex justify-center">
          <span
            className="font-heading text-3xl text-[color:var(--gold)]"
            aria-hidden
          >
            ♛
          </span>
        </div>
        <p className="font-heading text-3xl tracking-[0.38em] text-[rgb(var(--foreground))]">
          AURÉLIA
        </p>
        <p className="mx-auto mt-5 max-w-lg text-[rgb(var(--muted))] leading-relaxed">
          Maison de haute joaillerie dédiée à l&apos;excellence
        </p>

        <div className="mt-10 flex justify-center gap-8 text-[color:var(--gold)]">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="transition hover:opacity-75"
          >
            <Facebook className="h-5 w-5" strokeWidth={1.35} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="transition hover:opacity-75"
          >
            <Instagram className="h-5 w-5" strokeWidth={1.35} />
          </a>
          <a
            href="https://pinterest.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pinterest"
            className="transition hover:opacity-75"
          >
            <Pin className="h-5 w-5" strokeWidth={1.35} />
          </a>
        </div>

        <nav
          className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em] text-[rgb(var(--muted))]"
          aria-label="Liens pied de page"
        >
          {legal.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="border-b border-transparent pb-0.5 transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <p className="mt-12 text-xs text-[rgb(var(--muted))]">
          Copyright © 2026 Aurélia
        </p>
      </div>
    </footer>
  );
}
