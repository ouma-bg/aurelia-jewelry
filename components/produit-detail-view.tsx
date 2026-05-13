"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  FileText,
  Gem,
  Package,
  Undo2,
} from "lucide-react";
import type { Produit } from "@/types";
import { categorieToSlug } from "@/lib/categories";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/utils";
import { formatEuro } from "@/lib/format";
import {
  PRODUCT_PLACEHOLDER_IMAGE,
  productImageUrl,
  shouldUnoptimizeImage,
} from "@/lib/product-images";

const SIZES = ["48", "50", "52", "54", "56"];

type TabId = "description" | "details" | "livraison";

export function ProduitDetailView({
  produit,
  related,
}: {
  produit: Produit;
  related: Produit[];
}) {
  const catSlug = categorieToSlug(produit.categorie);
  const mainSrc = useMemo(() => productImageUrl(produit), [produit]);
  const thumbs = useMemo(() => Array.from({ length: 4 }, () => mainSrc), [mainSrc]);
  const [activeThumb, setActiveThumb] = useState(0);
  const [taille, setTaille] = useState("");
  const [quantite, setQuantite] = useState(1);
  const [tab, setTab] = useState<TabId>("description");
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(false), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const displaySrc = thumbs[activeThumb] ?? mainSrc;
  const unopt = shouldUnoptimizeImage(displaySrc);

  const priceFmt = formatEuro(produit.prix);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <nav className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))]">
        <Link href="/" className="transition hover:text-[color:var(--gold)]">
          Accueil
        </Link>
        <span className="mx-2 text-[color:var(--gold)]/60">&gt;</span>
        <Link
          href={`/collections/${catSlug}`}
          className="transition hover:text-[color:var(--gold)]"
        >
          {produit.categorie.toUpperCase()}
        </Link>
        <span className="mx-2 text-[color:var(--gold)]/60">&gt;</span>
        <span className="line-clamp-2 text-[rgb(var(--foreground))]">
          {produit.nom}
        </span>
      </nav>

      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square overflow-hidden rounded-sm border border-[color:var(--gold)]/20 bg-black/30"
          >
            <Image
              key={displaySrc + activeThumb}
              src={displaySrc}
              alt={produit.nom}
              fill
              priority
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
              unoptimized={unopt}
            />
          </motion.div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {thumbs.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveThumb(i)}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-sm border transition",
                  activeThumb === i
                    ? "border-[color:var(--gold)] ring-1 ring-[color:var(--gold)]/50"
                    : "border-[color:var(--gold)]/20 opacity-80 hover:opacity-100",
                )}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="120px"
                  unoptimized={
                    shouldUnoptimizeImage(src) ||
                    src === PRODUCT_PLACEHOLDER_IMAGE
                  }
                />
              </button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-heading text-3xl uppercase leading-tight tracking-[0.06em] text-[rgb(var(--foreground))] md:text-4xl lg:text-[2.6rem]">
            {produit.nom}
          </h1>
          <p className="mt-5 font-heading text-3xl text-[color:var(--gold)] md:text-4xl">
            {priceFmt}
          </p>

          <ul className="mt-10 space-y-5 text-sm text-[rgb(var(--muted))]">
            <li className="flex gap-3">
              <Gem
                className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--gold)]"
                strokeWidth={1.25}
              />
              <span>
                <span className="font-medium text-[rgb(var(--foreground))]">
                  Matière :{" "}
                </span>
                {produit.matiere}
              </span>
            </li>
            <li className="flex gap-3">
              <Package
                className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--gold)]"
                strokeWidth={1.25}
              />
              <span>
                <span className="font-medium text-[rgb(var(--foreground))]">
                  Stock :{" "}
                </span>
                {produit.stock} disponibles
              </span>
            </li>
            <li className="flex gap-3">
              <FileText
                className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--gold)]"
                strokeWidth={1.25}
              />
              <span>
                <span className="font-medium text-[rgb(var(--foreground))]">
                  Description :{" "}
                </span>
                {produit.description?.trim()
                  ? produit.description
                  : "Une pièce d'exception, pensée pour sublimer chaque instant."}
              </span>
            </li>
          </ul>

          <div className="mt-10 space-y-5">
            <div>
              <label
                htmlFor="pdp-taille"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]"
              >
                Taille
              </label>
              <select
                id="pdp-taille"
                value={taille}
                onChange={(e) => setTaille(e.target.value)}
                className="mt-2 w-full rounded-sm border border-[color:var(--gold)]/25 bg-[rgb(var(--surface-muted)/0.6))] px-4 py-3 text-sm text-[rgb(var(--foreground))] outline-none ring-[color:var(--gold)]/30 focus:ring-2"
              >
                <option value="">Sélectionner la taille</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="pdp-qty"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]"
              >
                Quantité
              </label>
              <input
                id="pdp-qty"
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
                className="mt-2 w-full rounded-sm border border-[color:var(--gold)]/25 bg-[rgb(var(--surface-muted)/0.6))] px-4 py-3 text-sm text-[rgb(var(--foreground))] outline-none ring-[color:var(--gold)]/30 focus:ring-2"
              />
            </div>

            <AddToCartButton
              produit={produit}
              quantite={quantite}
              taille={taille || undefined}
              requireTaille
              onAfterAdd={() => setToast(true)}
            />

            <Link
              href="/services"
              className="block w-full rounded-sm border border-[color:var(--gold)] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--gold)] transition hover:bg-[color:var(--gold)]/10"
            >
              Prendre rendez-vous
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[color:var(--gold)]/15 pt-6 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
            <span className="inline-flex items-center gap-2">
              <Undo2 className="h-4 w-4 text-[color:var(--gold)]" strokeWidth={1.25} />
              Livraison offerte
            </span>
            <span className="hidden text-[color:var(--gold)]/30 sm:inline">|</span>
            <span>Retour 30j</span>
            <span className="hidden text-[color:var(--gold)]/30 sm:inline">|</span>
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4 text-[color:var(--gold)]" strokeWidth={1.25} />
              Certificat authenticité
            </span>
          </div>
        </motion.div>
      </div>

      <section className="mt-14 border-t border-[color:var(--gold)]/15 pt-10">
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[color:var(--gold)]/15 pb-3 sm:gap-4">
          {(
            [
              ["description", "Description"],
              ["details", "Détails"],
              ["livraison", "Livraison & retours"],
            ] as const
          ).map(([id, lab]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                "px-2 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] transition sm:px-4",
                tab === id
                  ? "text-[color:var(--gold)]"
                  : "text-[rgb(var(--muted))] hover:text-[rgb(var(--foreground))]",
              )}
            >
              {lab}
            </button>
          ))}
        </div>
        <div className="mx-auto max-w-3xl pt-8 text-sm leading-relaxed text-[rgb(var(--muted))]">
          {tab === "description" ? (
            <p>
              {produit.description?.trim()
                ? produit.description
                : "Pièce signée Aurélia, réalisée dans nos ateliers partenaires avec des pierres traçables et un contrôle qualité strict."}
            </p>
          ) : null}
          {tab === "details" ? (
            <ul className="space-y-3">
              <li>
                <span className="text-[rgb(var(--foreground))]">Catégorie : </span>
                {produit.categorie}
              </li>
              <li>
                <span className="text-[rgb(var(--foreground))]">Matière : </span>
                {produit.matiere}
              </li>
              <li>
                <span className="text-[rgb(var(--foreground))]">Référence : </span>#
                {produit.id}
              </li>
              <li>
                <span className="text-[rgb(var(--foreground))]">État : </span>
                {produit.actif ? "Disponible" : "Indisponible"}
              </li>
            </ul>
          ) : null}
          {tab === "livraison" ? (
            <p>
              Livraison offerte en France métropolitaine. Retours possibles sous
              30 jours pour les pièces non personnalisées, dans leur état
              d&apos;origine. Certificat d&apos;authenticité joint à chaque commande.
            </p>
          ) : null}
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mt-24 border-t border-[color:var(--gold)]/15 pt-16">
          <h2 className="text-center font-heading text-2xl uppercase tracking-[0.2em] text-[rgb(var(--foreground))] md:text-3xl">
            Vous aimerez aussi
          </h2>
          <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} produit={p} />
            ))}
          </div>
        </section>
      ) : null}

      <AnimatePresence>
        {toast ? (
          <motion.div
            key="toast-added"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-8 left-1/2 z-[100] -translate-x-1/2 rounded-sm border border-[color:var(--gold)]/40 bg-[rgb(var(--surface)/0.95))] px-6 py-3 text-sm font-medium text-[rgb(var(--foreground))] shadow-lg backdrop-blur-md"
          >
            Ajouté au panier ✓
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
