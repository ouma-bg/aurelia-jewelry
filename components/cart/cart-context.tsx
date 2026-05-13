"use client";

import * as React from "react";
import type { Produit } from "@/types";
import { useToast } from "@/components/toast-provider";

export type CartLine = {
  produit: Produit;
  quantite: number;
  /** Taille choisie (front uniquement) */
  taille?: string;
};

type CartContextValue = {
  items: CartLine[];
  addItem: (produit: Produit, quantite?: number, taille?: string) => void;
  setQuantity: (produitId: number, quantite: number) => void;
  removeItem: (produitId: number) => void;
  clear: () => void;
};

const CartContext = React.createContext<CartContextValue | null>(null);

const STORAGE_KEY = "aurelia_cart_v1";

function normalizeCartLine(raw: unknown): CartLine | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  if (!o.produit || typeof o.produit !== "object") return null;
  const q = Number(o.quantite);
  const taille =
    typeof o.taille === "string" && o.taille.trim() ? o.taille.trim() : undefined;
  return {
    produit: o.produit as Produit,
    quantite: Number.isFinite(q) && q > 0 ? q : 1,
    taille,
  };
}

function loadInitial(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        localStorage.removeItem(STORAGE_KEY);
        return [];
      }
      return parsed.map(normalizeCartLine).filter(Boolean) as CartLine[];
    } catch {
      console.warn("Cart data corrupted, resetting...");
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartLine[]>([]);
  const { showToast } = useToast();

  React.useEffect(() => {
    setItems(loadInitial());
  }, []);

  const persist = React.useCallback((next: CartLine[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const addItem = React.useCallback(
    (produit: Produit, quantite = 1, taille?: string) => {
      setItems((prev) => {
        const t = taille?.trim() || undefined;
        const idx = prev.findIndex((l) => l.produit.id === produit.id);
        let next: CartLine[];
        if (idx === -1) {
          next = [...prev, { produit, quantite, taille: t }];
        } else {
          next = [...prev];
          next[idx] = {
            ...next[idx],
            quantite: next[idx].quantite + quantite,
            taille: t ?? next[idx].taille,
          };
        }
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        showToast(`${produit.nom} ajouté au panier.`);
        return next;
      });
    },
    [showToast],
  );

  const setQuantity = React.useCallback((produitId: number, quantite: number) => {
    setItems((prev) => {
      const next = prev
        .map((l) =>
          l.produit.id === produitId ? { ...l, quantite: Math.max(1, quantite) } : l,
        )
        .filter((l) => l.quantite > 0);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const removeItem = React.useCallback((produitId: number) => {
    setItems((prev) => {
      const removed = prev.find((l) => l.produit.id === produitId);
      const next = prev.filter((l) => l.produit.id !== produitId);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      if (removed) {
        showToast(`${removed.produit.nom} retiré du panier.`);
      }
      return next;
    });
  }, [showToast]);

  const clear = React.useCallback(() => {
    persist([]);
  }, [persist]);

  const value = React.useMemo(
    () => ({ items, addItem, setQuantity, removeItem, clear }),
    [items, addItem, setQuantity, removeItem, clear],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
