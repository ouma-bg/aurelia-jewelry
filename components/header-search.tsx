"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

function useSearchSubmit(onAfter?: () => void) {
  const router = useRouter();
  const [q, setQ] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const v = q.trim();
    if (!v) return;
    router.push(`/collections?q=${encodeURIComponent(v)}`);
    setQ("");
    onAfter?.();
  }

  return { q, setQ, submit };
}

/** Full-width search for mobile slide-down menu */
export function HeaderSearchInline({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const { q, setQ, submit } = useSearchSubmit(onNavigate);

  return (
    <form onSubmit={submit} className={cn("w-full", className)}>
      <label className="sr-only" htmlFor="header-search-inline">
        Rechercher un produit
      </label>
      <div className="flex gap-2">
        <input
          id="header-search-inline"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher une pièce…"
          className="min-w-0 flex-1 rounded-sm border border-[color:var(--gold)]/30 bg-[rgb(var(--surface-muted)/0.6))] px-3 py-2.5 text-sm text-[rgb(var(--foreground))] placeholder:text-[rgb(var(--muted)/0.85))] outline-none ring-[color:var(--gold)]/30 focus:ring-2"
        />
        <button
          type="submit"
          className="shrink-0 rounded-sm border border-[color:var(--gold)] bg-[color:var(--gold)] px-4 py-2.5 text-[#0A0A0A] transition hover:opacity-90"
          aria-label="Lancer la recherche"
        >
          <Search className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </form>
  );
}

/** Search icon + popover (desktop / tablet toolbar) */
export function HeaderSearchIcon() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const { q, setQ, submit } = useSearchSubmit(() => setOpen(false));

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--gold)]/40 text-[color:var(--gold)] transition hover:bg-[color:var(--gold)]/10",
          open && "bg-[color:var(--gold)]/10",
        )}
        aria-expanded={open}
        aria-label="Recherche"
      >
        <Search className="h-4 w-4" strokeWidth={1.75} />
      </button>
      {open ? (
        <div
          className="absolute right-0 top-[calc(100%+0.5rem)] z-[60] w-[min(100vw-2rem,20rem)] rounded-sm border border-[color:var(--gold)]/25 bg-[rgb(var(--surface)/0.98))] p-3 shadow-lg backdrop-blur-md"
          role="dialog"
          aria-label="Recherche"
        >
          <form onSubmit={submit} className="flex flex-col gap-2">
            <label className="sr-only" htmlFor="header-search-popover">
              Rechercher un produit
            </label>
            <input
              id="header-search-popover"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Nom du bijou…"
              autoFocus
              className="w-full rounded-sm border border-[color:var(--gold)]/25 bg-[rgb(var(--surface-muted)/0.5))] px-3 py-2 text-sm text-[rgb(var(--foreground))] outline-none ring-[color:var(--gold)]/30 focus:ring-2"
            />
            <button
              type="submit"
              className="rounded-sm bg-[color:var(--gold)] py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0A]"
            >
              Rechercher
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
