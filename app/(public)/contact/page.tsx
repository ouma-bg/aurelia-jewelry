"use client";

import { FormEvent } from "react";
import Image from "next/image";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useToast } from "@/components/toast-provider";

const contactItems = [
  {
    icon: MapPin,
    label: (
      <>
        25 Rue de la Paix
        <br />
        75002 Casablanca
      </>
    ),
  },
  { icon: Phone, label: "+212 643212545" },
  { icon: Mail, label: "contact@aurelia.ma" },
  { icon: Clock, label: "10h-19h" },
] as const;

export default function ContactPage() {
  const { showToast } = useToast();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    showToast("Votre message a bien été envoyé.");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <Image
        src="/images/contact-store.jpg"
        alt="Boutique Aurélia"
        fill
        priority
        className="object-cover object-[center_20%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.66)] dark:bg-[rgba(0,0,0,0.75)]" />

      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-20 md:px-8 lg:py-24">
        <header className="mx-auto w-full text-center">
          <div className="text-4xl leading-none text-[#C9A84C]" aria-hidden>
            ♛
          </div>
          <h1 className="mt-5 font-heading text-[clamp(28px,4vw,52px)] font-medium uppercase leading-none tracking-[0.25em] text-white">
            NOUS CONTACTER
          </h1>
          <div className="mx-auto mt-7 h-px w-20 bg-[#C9A84C]" />
          <p className="mx-auto mt-7 max-w-[600px] text-base leading-8 text-white/86 md:text-lg">
            Notre équipe est à votre écoute pour vous accompagner dans vos
            projets les plus précieux.
          </p>
        </header>

        <div className="mt-16 grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <section>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C9A84C]">
              CONTACT
            </p>
            <h2 className="mt-5 font-heading text-[clamp(36px,4vw,52px)] font-medium uppercase leading-[0.96] tracking-[0.13em] text-white">
              NOUS
              <br />
              CONTACTER
            </h2>
            <div className="mt-6 h-px w-24 bg-[#C9A84C]/70" />

            <ul className="mt-10 space-y-6 text-sm leading-6 text-white/86">
              {contactItems.map(({ icon: Icon, label }) => (
                <li key={String(label)} className="flex gap-4">
                  <Icon
                    className="mt-1 h-5 w-5 shrink-0 text-[#C9A84C]"
                    strokeWidth={1.35}
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-[rgba(201,168,76,0.4)] bg-[rgba(0,0,0,0.6)] p-7 shadow-[0_24px_90px_rgba(0,0,0,0.45)] backdrop-blur-[10px] sm:p-10">
            <h2 className="font-heading text-3xl font-medium text-white">
              Envoyez-nous un message
            </h2>
            <form onSubmit={onSubmit} className="mt-8 grid gap-6">
              <Field label="NOM" name="nom" />
              <Field label="EMAIL" name="email" type="email" />

              <div className="grid gap-6 md:grid-cols-2">
                <Field label="SUJET" name="sujet" multiline />
                <Field label="MESSAGE" name="message" multiline />
              </div>

              <button
                type="submit"
                className="mt-1 inline-flex w-full items-center justify-center gap-3 bg-[#C9A84C] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-[#ddb85a] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/55 focus:ring-offset-2 focus:ring-offset-black"
              >
                ENVOYER LE MESSAGE
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  multiline = false,
}: {
  label: string;
  name: string;
  type?: string;
  multiline?: boolean;
}) {
  const className =
    "mt-2 w-full border border-white/18 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#C9A84C] focus:bg-white/[0.13] focus:ring-1 focus:ring-[#C9A84C]/35";

  return (
    <label className="block">
      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/78">
        {label}
      </span>
      {multiline ? (
        <textarea name={name} required rows={4} className={className} />
      ) : (
        <input name={name} type={type} required className={className} />
      )}
    </label>
  );
}
