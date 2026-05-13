/** Images de fond par catégorie (Unsplash) — réutilisables pages Accueil / Collections */
export const CATEGORY_IMAGE_BY_SLUG: Record<string, string> = {
  colliers:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
  bagues:
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
  bracelets:
    "https://images.unsplash.com/photo-1610223515196-65f21bc2347e?auto=format&fit=crop&w=900&q=80",
  "boucles-doreilles":
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
  montres:
    "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
  "haute-joaillerie":
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80",
};

export function categoryImageForSlug(slug: string): string {
  return (
    CATEGORY_IMAGE_BY_SLUG[slug] ??
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80"
  );
}
