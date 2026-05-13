"use client";

import { useState } from "react";
import Link from "next/link";
import type { Produit } from "@/types";
import { AddToCartButton } from "@/components/add-to-cart-button";

const sizes = ["48", "50", "52", "54", "56"];

export function ProduitActions({ produit }: { produit: Produit }) {
  const [taille, setTaille] = useState(sizes[1]);
  const [quantite, setQuantite] = useState(1);

  return (
    <div className="mt-10 space-y-6">
      <div>
        <label
          htmlFor="taille"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-muted"
        >
          Taille
        </label>
        <select
          id="taille"
          value={taille}
          onChange={(e) => setTaille(e.target.value)}
          className="mt-2 w-full rounded-sm border border-gold/25 bg-surface-muted px-4 py-3 text-sm text-foreground outline-none ring-gold/40 focus:ring-2"
        >
          {sizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label
          htmlFor="qty"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-muted"
        >
          Quantité
        </label>
        <input
          id="qty"
          type="number"
          min={1}
          max={Math.max(1, produit.stock)}
          value={quantite}
          onChange={(e) =>
            setQuantite(
              Math.min(
                produit.stock,
                Math.max(1, Number(e.target.value) || 1),
              ),
            )
          }
          className="mt-2 w-full rounded-sm border border-gold/25 bg-surface-muted px-4 py-3 text-sm text-foreground outline-none ring-gold/40 focus:ring-2"
        />
      </div>
      <AddToCartButton produit={produit} quantite={quantite} taille={taille} />
      <Link
        href="/services"
        className="block w-full rounded-sm border border-gold px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gold transition hover:bg-gold/10"
      >
        Prendre rendez-vous
      </Link>
      <p className="text-xs text-muted">
        Taille sélectionnée : {taille} — information indicative pour les bagues
        et bracelets ; ajustement possible en boutique.
      </p>
    </div>
  );
}
