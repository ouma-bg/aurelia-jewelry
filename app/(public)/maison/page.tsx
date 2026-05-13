"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Award, Gem, HeartHandshake, Sparkles } from "lucide-react";

const stats = [
  {
    target: 10,
    suffix: "+",
    label: "Années d'excellence",
  },
  {
    target: 100,
    suffix: "%",
    label: "Pierres certifiées",
  },
  {
    target: 500,
    suffix: "+",
    label: "Clients satisfaits",
  },
  {
    text: "Sur-mesure",
    label: "Créations uniques",
  },
] as const;

const engagements = [
  {
    icon: Sparkles,
    title: "Qualité exceptionnelle",
    text: "Contrôle de chaque sertissage, polissage et finition avant livraison.",
  },
  {
    icon: Gem,
    title: "Savoir-faire artisanal",
    text: "Ateliers sélectionnés pour leur exigence et leur transmission du métier.",
  },
  {
    icon: Award,
    title: "Éthique & responsable",
    text: "Traçabilité des pierres, or recyclé lorsque possible, partenaires audités.",
  },
  {
    icon: HeartHandshake,
    title: "Service d'exception",
    text: "Concierge privé, essayage sur rendez-vous, conseil personnalisé.",
  },
];

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function AnimatedStat({
  target,
  suffix,
  shouldStart,
}: {
  target: number;
  suffix: string;
  shouldStart: boolean;
}) {
  const [value, setValue] = useState(0);
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const pausedRef = useRef(false);
  const valueRef = useRef(0);
  const duration = 2500;

  const cancelFrame = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  const animate = useCallback(
    () => {
      if (pausedRef.current) return;

      if (startTimeRef.current === null) {
        startTimeRef.current = Date.now() - elapsedRef.current;
      }

      const elapsed = Math.min(Date.now() - startTimeRef.current, duration);
      elapsedRef.current = elapsed;
      const progress = Math.min(elapsed / duration, 1);
      const next = Math.round(target * easeOutCubic(progress));

      valueRef.current = next;
      setValue(next);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        valueRef.current = target;
        setValue(target);
        frameRef.current = null;
      }
    },
    [target],
  );

  useEffect(() => {
    if (!shouldStart || frameRef.current !== null || valueRef.current >= target) {
      return cancelFrame;
    }

    pausedRef.current = false;
    frameRef.current = requestAnimationFrame(animate);
    return cancelFrame;
  }, [animate, cancelFrame, shouldStart, target]);

  function pause() {
    if (valueRef.current >= target) return;
    pausedRef.current = true;
    cancelFrame();
  }

  function resume() {
    if (valueRef.current >= target || !pausedRef.current) return;
    pausedRef.current = false;
    startTimeRef.current = null;
    frameRef.current = requestAnimationFrame(animate);
  }

  return (
    <span onMouseEnter={pause} onMouseLeave={resume}>
      {value}
      {suffix}
    </span>
  );
}

export default function MaisonPage() {
  const statsSectionRef = useRef<HTMLElement | null>(null);
  const [statsInView, setStatsInView] = useState(false);

  useEffect(() => {
    const statsSection = statsSectionRef.current;
    if (!statsSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStatsInView(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <section className="relative h-[500px] w-full overflow-hidden">
        <Image
          src="/images/maison-craftsman.jpg"
          alt="Artisan"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          unoptimized={false}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative flex h-full items-center justify-center px-4 text-center">
          <h1 className="font-heading text-4xl uppercase tracking-[0.16em] text-white md:text-6xl">
            LA MAISON AURÉLIA
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">La maison</p>
        <h2 className="mt-4 font-heading text-4xl md:text-5xl">
          La Maison Aurélia
        </h2>
        <div className="mt-12 max-w-3xl space-y-6 text-muted leading-relaxed">
          <p>
            Fondée sur la passion des pierres et le respect du geste, Aurélia
            rassemble des artisans et des gemmologues autour d&apos;une même
            obsession : l&apos;émotion pure portée par un bijou d&apos;exception.
          </p>
          <p>
            Chaque collection est pensée comme une galerie d&apos;œuvres : lignes
            épurées, volumes sculptés, lumière capturée dans le métal et la
            pierre.
          </p>
          <p>
            Nous accompagnons nos clients du premier conseil à la remise en
            main, avec la discrétion et l&apos;exigence d&apos;une maison de haute
            joaillerie.
          </p>
        </div>
      </section>

      <section
        ref={statsSectionRef}
        className="border-y border-gold/15 bg-surface-muted/50 py-12"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl text-gold">
                {"target" in stat ? (
                  <AnimatedStat
                    target={stat.target}
                    suffix={stat.suffix}
                    shouldStart={statsInView}
                  />
                ) : (
                  stat.text
                )}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-heading text-3xl">Nos engagements</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          {engagements.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="border border-gold/15 bg-surface-muted/30 p-8"
            >
              <Icon className="h-8 w-8 text-gold" strokeWidth={1.25} />
              <h3 className="mt-4 font-heading text-xl text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
