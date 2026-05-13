"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";

const APPOINTMENTS_KEY = "appointments";
const HOURS = ["10h", "11h", "12h", "14h", "15h", "16h", "17h", "18h"];

type Appointment = {
  nom: string;
  email: string;
  telephone: string;
  date: string;
  heure: string;
  demande: string;
  createdAt: string;
};

export default function ServicesPage() {
  const [message, setMessage] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const appointment: Appointment = {
      nom: String(form.get("nom") || ""),
      email: String(form.get("email") || ""),
      telephone: String(form.get("telephone") || ""),
      date: String(form.get("date") || ""),
      heure: String(form.get("heure") || ""),
      demande: String(form.get("demande") || ""),
      createdAt: new Date().toISOString(),
    };

    try {
      const raw = localStorage.getItem(APPOINTMENTS_KEY);
      const current = raw ? (JSON.parse(raw) as unknown) : [];
      const list = Array.isArray(current) ? current : [];
      localStorage.setItem(
        APPOINTMENTS_KEY,
        JSON.stringify([...list, appointment]),
      );
      event.currentTarget.reset();
      setMessage("Votre rendez-vous a bien été enregistré.");
    } catch {
      setMessage("Votre demande est prête, mais l'enregistrement local a échoué.");
    }
  }

  return (
    <div>
      <section className="relative min-h-[360px] overflow-hidden bg-[#0A0A0A] text-white md:min-h-[460px]">
        <Image
          src="/images/services-salon.jpg"
          alt="Salon privé Aurélia"
          fill
          priority
          className="object-cover opacity-72"
          sizes="100vw"
          unoptimized={false}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/42 to-black/18" />
        <div className="relative mx-auto flex min-h-[360px] max-w-6xl flex-col justify-center px-4 py-16 md:min-h-[460px]">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--gold)]">
            Services
          </p>
          <h1 className="mt-4 max-w-2xl font-heading text-4xl uppercase tracking-[0.12em] text-[#F8E9C8] md:text-6xl">
            PRENDRE RENDEZ-VOUS
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/78">
            Réservez un salon privé pour une expérience sur-mesure avec notre
            concierge Aurélia.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-heading text-3xl text-[rgb(var(--foreground))]">
            Une rencontre dédiée
          </h2>
          <p className="mt-4 text-sm leading-7 text-[rgb(var(--muted))]">
            Essayage privé, conseil pierres, création sur mesure ou suivi de
            commande : indiquez votre souhait, nous préparons votre accueil.
          </p>
          {message ? (
            <p className="mt-8 border border-[color:var(--gold)]/25 bg-[color:var(--gold)]/10 px-4 py-3 text-sm text-[color:var(--gold)]">
              {message}
            </p>
          ) : null}
        </div>

        <form
          onSubmit={onSubmit}
          className="grid gap-5 border border-[color:var(--gold)]/15 bg-[rgb(var(--surface-muted)/0.34)] p-6 sm:grid-cols-2 sm:p-8"
        >
          <Field label="Nom" name="nom" />
          <Field label="Email" name="email" type="email" />
          <Field label="Téléphone" name="telephone" type="tel" />
          <Field label="Date" name="date" type="date" />
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
              Heure
            </span>
            <select
              name="heure"
              required
              className="mt-2 w-full border border-[color:var(--gold)]/25 bg-[rgb(var(--surface))] px-4 py-3 text-sm text-[rgb(var(--foreground))] outline-none transition focus:border-[color:var(--gold)]"
            >
              <option value="">Choisir une heure</option>
              {HOURS.map((hour) => (
                <option key={hour} value={hour}>
                  {hour}
                </option>
              ))}
            </select>
          </label>
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
              Demande
            </label>
            <textarea
              name="demande"
              required
              rows={5}
              className="mt-2 w-full border border-[color:var(--gold)]/25 bg-[rgb(var(--surface))] px-4 py-3 text-sm text-[rgb(var(--foreground))] outline-none transition focus:border-[color:var(--gold)]"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full border border-[color:var(--gold)] bg-[color:var(--gold)] px-6 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#0A0A0A] transition hover:bg-[color:var(--gold)]/90"
            >
              CONFIRMER LE RENDEZ-VOUS
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required
        className="mt-2 w-full border border-[color:var(--gold)]/25 bg-[rgb(var(--surface))] px-4 py-3 text-sm text-[rgb(var(--foreground))] outline-none transition focus:border-[color:var(--gold)]"
      />
    </label>
  );
}
