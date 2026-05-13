import type { CategorieProduit } from "@/types";

export const CATEGORIES: { slug: string; label: CategorieProduit }[] = [
  { slug: "colliers", label: "Colliers" },
  { slug: "bagues", label: "Bagues" },
  { slug: "bracelets", label: "Bracelets" },
  { slug: "boucles-doreilles", label: "Boucles d'oreilles" },
  { slug: "montres", label: "Montres" },
  { slug: "haute-joaillerie", label: "Haute Joaillerie" },
];

export function slugToCategorie(slug: string): CategorieProduit | null {
  const found = CATEGORIES.find((c) => c.slug === slug.toLowerCase());
  return found?.label ?? null;
}

export function categorieToSlug(label: string): string {
  const found = CATEGORIES.find((c) => c.label === label);
  if (found) return found.slug;
  return label
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
