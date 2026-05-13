"use client";

import Link from "next/link";
import Image from "next/image";
import { Fragment, useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Gem,
  Headphones,
  Package,
  ShieldCheck,
} from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { categoryImageForSlug } from "@/lib/category-images";
import type { Produit } from "@/types";
import { cn } from "@/lib/utils";

const TITLE = "AURÉLIA";

const trustItems = [
  { icon: Gem, label: "MODÈLES UNIQUES" },
  { icon: ShieldCheck, label: "CERTIFICATION D'AUTHENTICITÉ" },
  { icon: Package, label: "EMBALLAGE DE LUXE" },
  { icon: Headphones, label: "CONCIERGERIE PRIVÉ" },
] as const;

const collectionVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const collectionContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

type Props = { produitsActifs: Produit[] };

export function HomePageClient({ produitsActifs: _produitsActifs }: Props) {
  void _produitsActifs;
  const trustRef = useRef<HTMLElement | null>(null);
  const collectionsRef = useRef<HTMLElement | null>(null);
  const trustInView = useInView(trustRef, { once: true, margin: "-80px" });
  const collectionsInView = useInView(collectionsRef, {
    once: true,
    margin: "-90px",
  });

  return (
    <>
      <section className="relative min-h-screen w-full overflow-hidden bg-[#0A0A0A] text-[#F8F0DD]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          style={{ zIndex: 0 }}
        >
          <source src="/videos/hero-jewelry.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.85) 40%, rgba(0,0,0,0.3) 100%)",
            zIndex: 1,
          }}
        />

        <div className="relative flex min-h-screen w-full items-center px-[8%] py-24 md:px-[10%] lg:px-[12%]">
          <div className="relative z-[2] flex max-w-3xl flex-col items-start text-left">
            <motion.div
              initial="hidden"
              animate="show"
              className="flex gap-[0.08em] font-heading text-[clamp(4.1rem,10.6vw,9rem)] font-medium leading-[0.84] tracking-[0.08em] text-[#F8E9C8] drop-shadow-[0_0_22px_rgba(201,168,76,0.28)]"
              aria-label={TITLE}
            >
              {TITLE.split("").map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  aria-hidden
                  variants={{
                    hidden: { opacity: 0, y: 34 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        delay: index * 0.05,
                        duration: 0.52,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.55, ease: "easeOut" }}
              className="mt-5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.56em] text-[#D9C28A]">
                EXCLUSIVE HIGH JEWELRY HOUSE
              </p>
              <div className="mt-5 h-px w-52 bg-gradient-to-r from-[#C9A84C] to-transparent" />
              <p className="mt-6 max-w-md font-heading text-xl leading-7 text-[#F4EAD7]/88">
                Beauté intemporelle. Moments précieux.
                <br />
                Conçu pour votre élégance suprême.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9"
            >
              <Link
                href="/maison"
                className="group inline-flex min-h-14 items-center gap-5 rounded-[999px] border border-[#D9B96F] bg-black/25 px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#F8E9C8] shadow-[0_0_28px_rgba(201,168,76,0.18),inset_0_0_18px_rgba(201,168,76,0.08)] transition hover:bg-[#C9A84C] hover:text-[#0A0A0A] sm:px-10"
              >
                DÉCOUVRIR LA MAISON
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.45, duration: 0.4 }}
              className="mt-20 flex flex-col items-center gap-2 self-center text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F4EAD7]/72"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.55, ease: "easeInOut" }}
                className="flex h-9 w-5 items-start justify-center rounded-full border border-[#F8E9C8]/70 pt-2"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F8E9C8]" />
              </motion.div>
              <span>DÉFILER VERS LE BAS</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.55, ease: "easeInOut" }}
                aria-hidden
              >
                <ChevronDown className="h-4 w-4 text-[#C9A84C]" strokeWidth={1.4} />
              </motion.span>
            </motion.div>
          </div>
        </div>
      </section>

      <TrustBar refNode={trustRef} inView={trustInView} />

      <section
        ref={collectionsRef}
        className="bg-[rgb(var(--surface-muted)/0.35)] py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={collectionsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-heading text-3xl uppercase tracking-[0.28em] text-[rgb(var(--foreground))] md:text-4xl"
          >
            Collections
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={collectionsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mx-auto mt-4 max-w-2xl text-[rgb(var(--muted))]"
          >
            Du collier iconique à la haute joaillerie sur-mesure, chaque ligne
            incarne l&apos;exigence Aurélia.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          animate={collectionsInView ? "show" : "hidden"}
          variants={collectionContainer}
          className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {CATEGORIES.map((category) => (
            <motion.div key={category.slug} variants={collectionVariants}>
              <Link
                href={`/collections/${category.slug}`}
                className={cn(
                  "group relative block aspect-[4/5] overflow-hidden border border-transparent bg-black transition",
                  "hover:border-[color:var(--gold)] hover:shadow-[0_0_0_1px_rgba(201,168,76,0.55)]",
                )}
              >
                <Image
                  src={categoryImageForSlug(category.slug)}
                  alt={category.label}
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                  <h3 className="font-heading text-2xl text-white transition group-hover:text-[color:var(--gold)] md:text-3xl">
                    {category.label}
                  </h3>
                  <span className="mt-2 inline-block text-xs font-medium uppercase tracking-[0.28em] text-[color:var(--gold)]">
                    DÉCOUVRIR
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}

function TrustBar({
  refNode,
  inView,
}: {
  refNode: React.RefObject<HTMLElement>;
  inView: boolean;
}) {
  return (
    <motion.section
      ref={refNode}
      initial={{ opacity: 0, y: 34 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="border-y border-[#C9A84C]/35 bg-[#0A0A0A] text-[#F8E9C8]"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center px-4">
        {trustItems.map(({ icon: Icon, label }, index) => (
          <Fragment key={label}>
            {index > 0 ? (
              <span className="hidden h-8 w-px bg-[#C9A84C]/30 lg:block" />
            ) : null}
            <div className="flex min-h-[58px] flex-1 basis-1/2 items-center justify-center gap-2.5 px-3 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F8E9C8]/86 lg:basis-0">
              <Icon className="h-4 w-4 shrink-0 text-[#C9A84C]" strokeWidth={1.35} />
              <span className="text-center leading-snug">{label}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </motion.section>
  );
}
