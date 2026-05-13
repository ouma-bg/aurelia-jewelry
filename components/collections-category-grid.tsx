import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/categories";
import { categoryImageForSlug } from "@/lib/category-images";
import { cn } from "@/lib/utils";

/** Grille 3×2 identique au style de la page d’accueil (carte plein fond + overlay). */
export function CollectionsCategoryGrid() {
  return (
    <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          href={`/collections/${c.slug}`}
          className={cn(
            "group relative block aspect-[4/5] overflow-hidden rounded-sm border border-transparent bg-black transition",
            "hover:border-[color:var(--gold)] hover:shadow-[0_0_0_1px_rgba(201,168,76,0.55)]",
          )}
        >
          <Image
            src={categoryImageForSlug(c.slug)}
            alt={c.label}
            fill
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
            sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
            <h3 className="font-heading text-2xl text-[rgb(var(--foreground))] transition group-hover:text-[color:var(--gold)] md:text-3xl">
              {c.label}
            </h3>
            <span className="mt-2 inline-block text-xs font-medium uppercase tracking-[0.28em] text-[color:var(--gold)]">
              Découvrir
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
