import type { Produit } from "@/types";

export type ProductSortKey = "prix-asc" | "prix-desc" | "nouveautes";

export function sortProduits(
  list: Produit[],
  sort: string | undefined,
): Produit[] {
  const next = [...list];
  switch (sort) {
    case "prix-asc":
      return next.sort((a, b) => a.prix - b.prix);
    case "prix-desc":
      return next.sort((a, b) => b.prix - a.prix);
    case "nouveautes":
    default:
      return next.sort((a, b) => b.id - a.id);
  }
}
