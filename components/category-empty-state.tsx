import { Gem } from "lucide-react";

export function CategoryEmptyState() {
  return (
    <div className="mt-16 flex flex-col items-center justify-center rounded-sm border border-dashed border-[color:var(--gold)]/35 bg-[rgb(var(--surface-muted)/0.25))] px-6 py-20 text-center">
      <Gem
        className="h-14 w-14 text-[color:var(--gold)]"
        strokeWidth={1}
        aria-hidden
      />
      <p className="mt-6 font-heading text-xl text-[rgb(var(--foreground))]">
        Aucun produit dans cette catégorie
      </p>
      <p className="mt-2 max-w-md text-sm text-[rgb(var(--muted))]">
        Élargissez la fourchette de prix ou explorez nos autres lignes depuis la
        page Collections.
      </p>
    </div>
  );
}
