import Link from "next/link";
import { notFound } from "next/navigation";
import {
  fetchProduitsByCategorie,
  fetchProduitsByPrix,
} from "@/lib/api";
import { slugToCategorie } from "@/lib/categories";
import { sortProduits } from "@/lib/product-sort";
import { CategoryFilterBar } from "@/components/category-filter-bar";
import { CategoryProductsGrid } from "@/components/category-products-grid";
import { CategoryEmptyState } from "@/components/category-empty-state";

export const dynamic = "force-dynamic";

function firstParam(
  v: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(v)) return v[0];
  return v;
}

export default async function CategoriePage({
  params,
  searchParams,
}: {
  params: { categorie: string };
  searchParams?: { min?: string; max?: string; sort?: string };
}) {
  const label = slugToCategorie(params.categorie);
  if (!label) notFound();

  const minS = firstParam(searchParams?.min);
  const maxS = firstParam(searchParams?.max);
  const sortS = firstParam(searchParams?.sort) ?? "nouveautes";
  const minN = minS !== undefined && minS !== "" ? Number(minS) : NaN;
  const maxN = maxS !== undefined && maxS !== "" ? Number(maxS) : NaN;

  let produits = await fetchProduitsByCategorie(label).catch(() => []);

  if (Number.isFinite(minN) && Number.isFinite(maxN)) {
    const priced = await fetchProduitsByPrix(minN, maxN).catch(() => []);
    produits = priced.filter((p) => p.categorie === label);
  } else {
    if (Number.isFinite(minN)) {
      produits = produits.filter((p) => p.prix >= minN);
    }
    if (Number.isFinite(maxN)) {
      produits = produits.filter((p) => p.prix <= maxN);
    }
  }

  produits = sortProduits(produits, sortS);

  const titleUpper = label.toUpperCase();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <nav className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
        <Link href="/" className="transition hover:text-[color:var(--gold)]">
          Accueil
        </Link>
        <span className="mx-2 text-[color:var(--gold)]/60">&gt;</span>
        <Link
          href="/collections"
          className="transition hover:text-[color:var(--gold)]"
        >
          Collections
        </Link>
        <span className="mx-2 text-[color:var(--gold)]/60">&gt;</span>
        <span className="text-[rgb(var(--foreground))]">{titleUpper}</span>
      </nav>

      <h1 className="mt-8 font-heading text-4xl uppercase tracking-[0.12em] text-[rgb(var(--foreground))] md:text-5xl">
        {titleUpper}
      </h1>
      <p className="mt-4 max-w-2xl text-[rgb(var(--muted))]">
        Pièces sélectionnées pour cette ligne — or 18 carats, pierres certifiées,
        finitions main.
      </p>

      <CategoryFilterBar
        slug={params.categorie}
        initialMin={minS ?? ""}
        initialMax={maxS ?? ""}
        initialSort={sortS}
      />

      {!produits.length ? (
        <CategoryEmptyState />
      ) : (
        <CategoryProductsGrid produits={produits} />
      )}
    </div>
  );
}
