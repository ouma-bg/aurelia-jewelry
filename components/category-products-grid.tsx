"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Produit } from "@/types";
import { ProductCard } from "@/components/product-card";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};

export function CategoryProductsGrid({ produits }: { produits: Produit[] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      variants={staggerParent}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
    >
      {produits.map((p) => (
        <motion.div key={p.id} variants={fade}>
          <ProductCard produit={p} showFavorite />
        </motion.div>
      ))}
    </motion.div>
  );
}
