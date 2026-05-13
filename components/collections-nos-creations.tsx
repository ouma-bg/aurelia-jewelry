"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Produit } from "@/types";
import { ProductCard } from "@/components/product-card";

const fade = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

export function CollectionsNosCreations({
  produits,
  queryLabel,
}: {
  produits: Produit[];
  /** Texte optionnel si recherche active */
  queryLabel?: string | null;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="mt-20 border-t border-[color:var(--gold)]/15 pt-16 md:mt-24 md:pt-20">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--gold)]">
          Sélection
        </p>
        <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.22em] text-[rgb(var(--foreground))] md:text-4xl">
          Nos créations
        </h2>
        {queryLabel ? (
          <p className="mt-3 text-sm text-[rgb(var(--muted))]">
            {queryLabel}
          </p>
        ) : (
          <p className="mt-3 text-sm text-[rgb(var(--muted))]">
            Pièces actuellement disponibles — or, pierres et savoir-faire Aurélia.
          </p>
        )}
      </div>

      <motion.div
        ref={ref}
        variants={staggerParent}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
      >
        {produits.map((p) => (
          <motion.div key={p.id} variants={fade}>
            <ProductCard produit={p} showFavorite />
          </motion.div>
        ))}
      </motion.div>

      {!produits.length ? (
        <p className="mx-auto mt-12 max-w-xl px-4 text-center text-sm text-[rgb(var(--muted))]">
          Aucune pièce à afficher pour le moment.
        </p>
      ) : null}
    </section>
  );
}
