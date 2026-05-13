import type { Produit } from "@/types";

export const PRODUCT_PLACEHOLDER_IMAGE = "/images/placeholder-jewelry.jpg";

export function productImageUrl(produit: Pick<Produit, "imageUrl">): string {
  const src = produit.imageUrl?.trim();
  return src || PRODUCT_PLACEHOLDER_IMAGE;
}

export function shouldUnoptimizeImage(src: string): boolean {
  return (
    src.startsWith("http://localhost") ||
    src.startsWith("http://127.0.0.1")
  );
}
