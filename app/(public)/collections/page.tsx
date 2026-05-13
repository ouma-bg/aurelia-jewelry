import {
  fetchProduitsActifs,
  searchProduits,
} from "@/lib/api";
import { CollectionsCategoryGrid } from "@/components/collections-category-grid";
import { CollectionsNosCreations } from "@/components/collections-nos-creations";

export const dynamic = "force-dynamic";

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const q = searchParams?.q?.trim();
  const produits = q
    ? await searchProduits(q).catch(() => [])
    : await fetchProduitsActifs().catch(() => []);

  const list = Array.isArray(produits) ? produits : [];
  const queryLabel = q
    ? `Résultats pour « ${q} » — ${list.length} pièce(s)`
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[color:var(--gold)]">
          Collections
        </p>
        <h1 className="mt-4 font-heading text-4xl text-[rgb(var(--foreground))] md:text-5xl">
          Découvrez nos collections exclusives
        </h1>
        <p className="mt-4 text-[rgb(var(--muted))]">
          Du collier iconique à la haute joaillerie sur-mesure — chaque ligne
          incarne l&apos;exigence Aurélia.
        </p>
      </header>

      <CollectionsCategoryGrid />

      <CollectionsNosCreations
        produits={list}
        queryLabel={queryLabel}
      />
    </div>
  );
}
