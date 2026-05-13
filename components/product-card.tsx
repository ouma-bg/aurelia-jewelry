import Image from "next/image";
import Link from "next/link";
import type { Produit } from "@/types";
import { cn } from "@/lib/utils";
import { ProductFavoriteButton } from "@/components/product-favorite-button";
import { formatEuro } from "@/lib/format";
import { productImageUrl, shouldUnoptimizeImage } from "@/lib/product-images";

export function ProductCard({
  produit,
  className,
  showFavorite,
}: {
  produit: Produit;
  className?: string;
  /** Affiche le cœur favoris (localStorage `aurelia_favorites`) */
  showFavorite?: boolean;
}) {
  const href = `/produit/${produit.id}`;
  const src = productImageUrl(produit);
  const unopt = shouldUnoptimizeImage(src);

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-sm border border-[color:var(--gold)]/15 bg-[rgb(var(--surface-muted)/0.45))] transition hover:border-[color:var(--gold)]/40",
        className,
      )}
    >
      <Link href={href} className="relative aspect-[4/5] bg-black/40">
        <Image
          src={src}
          alt={produit.nom}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          unoptimized={unopt}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
        {showFavorite ? (
          <div className="absolute right-3 top-3 z-10">
            <ProductFavoriteButton produitId={produit.id} />
          </div>
        ) : null}
        <span className="pointer-events-none absolute bottom-4 left-4 text-xs uppercase tracking-[0.2em] text-[color:var(--gold)]/95">
          {produit.categorie}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Link href={href}>
          <h3 className="font-heading text-lg leading-snug text-[rgb(var(--foreground))] transition group-hover:text-[color:var(--gold)]">
            {produit.nom}
          </h3>
        </Link>
        <p className="text-sm text-[rgb(var(--muted))]">{produit.matiere}</p>
        <p className="mt-auto font-heading text-xl text-[color:var(--gold)]">
          {formatEuro(produit.prix)}
        </p>
        <Link
          href={href}
          className="text-xs font-medium uppercase tracking-[0.25em] text-[color:var(--gold)] underline-offset-4 hover:underline"
        >
          Découvrir
        </Link>
      </div>
    </article>
  );
}
