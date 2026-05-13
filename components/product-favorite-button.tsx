"use client";

import { Heart } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import {
  isFavoriteId,
  toggleFavoriteId,
} from "@/lib/favorites";
import { cn } from "@/lib/utils";

export function ProductFavoriteButton({
  produitId,
  className,
}: {
  produitId: number;
  className?: string;
}) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isFavoriteId(produitId));
  }, [produitId]);

  const onClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setActive(toggleFavoriteId(produitId));
    },
    [produitId],
  );

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--gold)]/50 bg-black/35 text-[color:var(--gold)] backdrop-blur-sm transition hover:bg-[color:var(--gold)]/20",
        active && "bg-[color:var(--gold)]/25 text-[color:var(--gold)]",
        className,
      )}
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      aria-pressed={active}
    >
      <Heart
        className="h-4 w-4"
        strokeWidth={1.75}
        fill={active ? "currentColor" : "none"}
      />
    </button>
  );
}
