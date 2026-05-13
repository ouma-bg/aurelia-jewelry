"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  slug: string;
  initialMin?: string;
  initialMax?: string;
  initialSort?: string;
};

export function CategoryFilterBar({
  slug,
  initialMin = "",
  initialMax = "",
  initialSort = "nouveautes",
}: Props) {
  const router = useRouter();
  const [min, setMin] = useState(initialMin);
  const [max, setMax] = useState(initialMax);
  const [sort, setSort] = useState(initialSort);

  useEffect(() => {
    setMin(initialMin);
    setMax(initialMax);
    setSort(initialSort || "nouveautes");
  }, [initialMin, initialMax, initialSort]);

  function apply(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (min.trim()) params.set("min", min.trim());
    if (max.trim()) params.set("max", max.trim());
    if (sort && sort !== "nouveautes") params.set("sort", sort);
    const qs = params.toString();
    router.push(`/collections/${slug}${qs ? `?${qs}` : ""}`);
  }

  function reset() {
    setMin("");
    setMax("");
    setSort("nouveautes");
    router.push(`/collections/${slug}`);
  }

  return (
    <form
      onSubmit={apply}
      className="mt-10 flex flex-col gap-6 rounded-sm border border-[color:var(--gold)]/20 bg-[rgb(var(--surface-muted)/0.35))] p-5 md:flex-row md:flex-wrap md:items-end md:justify-between"
    >
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
            Prix min (€)
          </label>
          <input
            type="number"
            min={0}
            step={1}
            value={min}
            onChange={(e) => setMin(e.target.value)}
            placeholder="0"
            className="mt-1 block w-28 rounded-sm border border-[color:var(--gold)]/25 bg-[rgb(var(--surface))] px-3 py-2 text-sm text-[rgb(var(--foreground))] outline-none ring-[color:var(--gold)]/30 focus:ring-2"
          />
        </div>
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
            Prix max (€)
          </label>
          <input
            type="number"
            min={0}
            step={1}
            value={max}
            onChange={(e) => setMax(e.target.value)}
            placeholder="∞"
            className="mt-1 block w-28 rounded-sm border border-[color:var(--gold)]/25 bg-[rgb(var(--surface))] px-3 py-2 text-sm text-[rgb(var(--foreground))] outline-none ring-[color:var(--gold)]/30 focus:ring-2"
          />
        </div>
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
            Trier par
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="mt-1 block min-w-[200px] rounded-sm border border-[color:var(--gold)]/25 bg-[rgb(var(--surface))] px-3 py-2 text-sm text-[rgb(var(--foreground))] outline-none ring-[color:var(--gold)]/30 focus:ring-2"
          >
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
            <option value="nouveautes">Nouveautés</option>
          </select>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-sm bg-[color:var(--gold)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0A] transition hover:opacity-90"
        >
          Appliquer
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-sm border border-[color:var(--gold)]/40 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)] transition hover:bg-[color:var(--gold)]/10"
        >
          Réinitialiser
        </button>
      </div>
    </form>
  );
}
