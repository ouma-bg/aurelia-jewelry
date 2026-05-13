"use client";

import { useState } from "react";
import type { Produit } from "@/types";
import { useCart } from "@/components/cart/cart-context";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  produit,
  quantite,
  taille,
  requireTaille,
  onAfterAdd,
  className,
}: {
  produit: Produit;
  quantite: number;
  taille?: string;
  /** Si true, désactivé tant que `taille` est vide */
  requireTaille?: boolean;
  onAfterAdd?: () => void;
  className?: string;
}) {
  const { addItem } = useCart();
  const [done, setDone] = useState(false);
  const tailleOk = !requireTaille || Boolean(taille?.trim());

  return (
    <button
      type="button"
      disabled={
        !produit.actif || produit.stock < quantite || !tailleOk
      }
      onClick={() => {
        addItem(produit, quantite, taille?.trim() || undefined);
        onAfterAdd?.();
        if (!onAfterAdd) {
          setDone(true);
          window.setTimeout(() => setDone(false), 2200);
        }
      }}
      className={cn(
        "w-full rounded-sm border border-gold bg-gold px-6 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#0A0A0A] transition hover:bg-gold/90 disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
    >
      {done && !onAfterAdd ? "Ajouté au panier" : "Ajouter au panier"}
    </button>
  );
}
