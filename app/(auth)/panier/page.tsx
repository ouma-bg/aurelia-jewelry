"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Gem,
  Loader2,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { useCart } from "@/components/cart/cart-context";
import { createClient, createCommande } from "@/lib/api";
import { getStoredClientId, setStoredClientId } from "@/lib/client-storage";
import type { Commande } from "@/types";
import { formatEuro } from "@/lib/format";
import { productImageUrl, shouldUnoptimizeImage } from "@/lib/product-images";

const CLIENT_INFO_KEY = "aurelia_client_info";
const ACCOUNT_CLIENT_INFO_KEY = "clientInfo";

type ToastState = {
  id: number;
  message: string;
};

type ClientFormState = {
  nom: string;
  email: string;
  telephone: string;
  ville: string;
};

const initialClientForm: ClientFormState = {
  nom: "",
  email: "",
  telephone: "",
  ville: "",
};

const lineVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.08, duration: 0.35, ease: "easeOut" },
  }),
};

function getErrorMessage(error: unknown) {
  const message =
    error instanceof Error ? error.message : "Une erreur est survenue.";
  if (message.toLowerCase().includes("stock")) {
    return "Stock insuffisant pour finaliser votre commande.";
  }
  if (message.toLowerCase().includes("fetch")) {
    return "Impossible de joindre le service de commande. Vérifiez l'API.";
  }
  return message || "Impossible de finaliser la commande.";
}

export default function PanierPage() {
  const { items, setQuantity, removeItem, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [clientForm, setClientForm] = useState<ClientFormState>(initialClientForm);
  const [modalError, setModalError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Commande | null>(null);

  const sousTotal = useMemo(
    () => items.reduce((sum, line) => sum + line.produit.prix * line.quantite, 0),
    [items],
  );

  function showError(message: string) {
    const next = { id: Date.now(), message };
    setToast(next);
    window.setTimeout(() => {
      setToast((current) => (current?.id === next.id ? null : current));
    }, 4200);
  }

  function updateQuantity(produitId: number, quantity: number) {
    setQuantity(produitId, Math.min(10, Math.max(1, quantity)));
  }

  async function submitOrder(clientId: number) {
    const order = await createCommande(
      clientId,
      items.map((item) => item.produit.id),
      items.map((item) => item.quantite),
    );
    clear();
    setConfirmedOrder(order);
    setClientModalOpen(false);
    return order;
  }

  async function checkout() {
    if (!items.length || loading) return;

    const clientId = getStoredClientId();
    if (!clientId) {
      setModalError(null);
      setClientModalOpen(true);
      return;
    }

    setLoading(true);
    try {
      await submitOrder(clientId);
    } catch (error) {
      showError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  async function confirmClient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setModalError(null);

    try {
      const client = await createClient({
        nom: clientForm.nom.trim(),
        email: clientForm.email.trim(),
        telephone: clientForm.telephone.trim() || undefined,
        ville: clientForm.ville.trim(),
      });
      setStoredClientId(client.id);
      localStorage.setItem(CLIENT_INFO_KEY, JSON.stringify(client));
      localStorage.setItem(ACCOUNT_CLIENT_INFO_KEY, JSON.stringify(client));
      await submitOrder(client.id);
    } catch (error) {
      const message = getErrorMessage(error);
      setModalError(message);
      showError(message);
    } finally {
      setLoading(false);
    }
  }

  if (confirmedOrder) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mx-auto flex min-h-[62vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center"
      >
        <CheckCircle2
          className="h-16 w-16 text-[color:var(--gold)]"
          strokeWidth={1.25}
        />
        <h1 className="mt-7 font-heading text-4xl uppercase tracking-[0.16em] text-[rgb(var(--foreground))] sm:text-5xl">
          COMMANDE CONFIRMÉE
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-[rgb(var(--muted))] sm:text-base">
          Merci pour votre confiance. Votre commande #{confirmedOrder.id} a bien
          été enregistrée.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/compte"
            className="inline-flex justify-center border border-[color:var(--gold)] bg-[color:var(--gold)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0A] transition hover:bg-[color:var(--gold)]/90"
          >
            VOIR MES COMMANDES
          </Link>
          <Link
            href="/collections"
            className="inline-flex justify-center border border-[color:var(--gold)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--gold)] transition hover:bg-[color:var(--gold)]/10"
          >
            CONTINUER MES ACHATS
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <h1 className="font-heading text-4xl uppercase tracking-[0.12em] text-[rgb(var(--foreground))] sm:text-5xl">
          VOTRE PANIER
        </h1>

        {!items.length ? (
          <EmptyCart />
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
            <section aria-label="Articles du panier">
              <div className="hidden overflow-hidden border border-[color:var(--gold)]/15 bg-[rgb(var(--surface)/0.72)] shadow-[0_18px_60px_rgba(0,0,0,0.05)] md:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[color:var(--gold)]/15 text-[10px] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                    <tr>
                      <th className="px-5 py-4">PRODUIT</th>
                      <th className="px-4 py-4">PRIX</th>
                      <th className="px-4 py-4 text-center">QUANTITÉ</th>
                      <th className="px-4 py-4 text-right">TOTAL</th>
                      <th className="w-12 px-3 py-4" />
                    </tr>
                  </thead>
                  <motion.tbody initial="hidden" animate="visible">
                    {items.map((line, index) => (
                      <motion.tr
                        key={`${line.produit.id}-${line.taille ?? "standard"}`}
                        custom={index}
                        variants={lineVariants}
                        className="border-b border-[color:var(--gold)]/10 last:border-0"
                      >
                        <td className="px-5 py-5">
                          <CartProduct line={line} />
                        </td>
                        <td className="px-4 py-5 text-[rgb(var(--foreground))]">
                          {formatEuro(line.produit.prix)}
                        </td>
                        <td className="px-4 py-5">
                          <QuantityControl
                            value={line.quantite}
                            onDecrease={() =>
                              updateQuantity(line.produit.id, line.quantite - 1)
                            }
                            onIncrease={() =>
                              updateQuantity(line.produit.id, line.quantite + 1)
                            }
                          />
                        </td>
                        <td className="px-4 py-5 text-right font-medium text-[rgb(var(--foreground))]">
                          {formatEuro(line.produit.prix * line.quantite)}
                        </td>
                        <td className="px-3 py-5 text-right">
                          <RemoveButton onClick={() => removeItem(line.produit.id)} />
                        </td>
                      </motion.tr>
                    ))}
                  </motion.tbody>
                </table>
              </div>

              <motion.div
                initial="hidden"
                animate="visible"
                className="grid gap-4 md:hidden"
              >
                {items.map((line, index) => (
                  <motion.article
                    key={`${line.produit.id}-${line.taille ?? "standard"}`}
                    custom={index}
                    variants={lineVariants}
                    className="border border-[color:var(--gold)]/15 bg-[rgb(var(--surface)/0.78)] p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <CartProduct line={line} />
                      <RemoveButton onClick={() => removeItem(line.produit.id)} />
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[color:var(--gold)]/10 pt-4 text-sm">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                          PRIX
                        </p>
                        <p className="mt-1 text-[rgb(var(--foreground))]">
                          {formatEuro(line.produit.prix)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                          TOTAL
                        </p>
                        <p className="mt-1 font-medium text-[rgb(var(--foreground))]">
                          {formatEuro(line.produit.prix * line.quantite)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                        QUANTITÉ
                      </p>
                      <QuantityControl
                        value={line.quantite}
                        onDecrease={() =>
                          updateQuantity(line.produit.id, line.quantite - 1)
                        }
                        onIncrease={() =>
                          updateQuantity(line.produit.id, line.quantite + 1)
                        }
                      />
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </section>

            <SummaryBox
              subtotal={sousTotal}
              loading={loading}
              onCheckout={checkout}
            />
          </div>
        )}
      </div>

      <AnimatePresence>
        {clientModalOpen ? (
          <ClientModal
            form={clientForm}
            error={modalError}
            loading={loading}
            onChange={(field, value) =>
              setClientForm((current) => ({ ...current, [field]: value }))
            }
            onClose={() => {
              if (!loading) setClientModalOpen(false);
            }}
            onSubmit={confirmClient}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {toast ? <Toast key={toast.id} message={toast.message} /> : null}
      </AnimatePresence>
    </>
  );
}

function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mt-14 flex min-h-[42vh] flex-col items-center justify-center border border-[color:var(--gold)]/15 bg-[rgb(var(--surface)/0.62)] px-6 py-14 text-center"
    >
      <Gem className="h-12 w-12 text-[color:var(--gold)]" strokeWidth={1.25} />
      <h2 className="mt-6 font-heading text-3xl text-[rgb(var(--foreground))]">
        Votre panier est vide
      </h2>
      <Link
        href="/collections"
        className="mt-8 inline-flex border border-[color:var(--gold)] bg-[color:var(--gold)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0A] transition hover:bg-[color:var(--gold)]/90"
      >
        DÉCOUVRIR NOS COLLECTIONS
      </Link>
    </motion.div>
  );
}

function CartProduct({
  line,
}: {
  line: ReturnType<typeof useCart>["items"][number];
}) {
  const imageUrl = productImageUrl(line.produit);

  return (
    <div className="flex min-w-0 items-center gap-4">
      <Link
        href={`/produit/${line.produit.id}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden border border-[color:var(--gold)]/15 bg-[rgb(var(--surface-muted)/0.6)]"
      >
        <Image
          src={imageUrl}
          alt={line.produit.nom}
          fill
          sizes="80px"
          className="object-cover"
          unoptimized={shouldUnoptimizeImage(imageUrl)}
        />
      </Link>
      <div className="min-w-0">
        <Link
          href={`/produit/${line.produit.id}`}
          className="line-clamp-2 font-medium text-[rgb(var(--foreground))] transition hover:text-[color:var(--gold)]"
        >
          {line.produit.nom}
        </Link>
        <p className="mt-1 text-xs text-[rgb(var(--muted))]">
          {line.produit.matiere}
        </p>
        {line.taille ? (
          <p className="mt-1 text-xs text-[rgb(var(--muted))]">
            Taille: {line.taille}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function QuantityControl({
  value,
  onDecrease,
  onIncrease,
}: {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <div className="mx-auto grid h-9 w-[112px] grid-cols-3 border border-[color:var(--gold)]/20 bg-[rgb(var(--surface-muted)/0.35)]">
      <button
        type="button"
        onClick={onDecrease}
        disabled={value <= 1}
        className="inline-flex items-center justify-center text-[rgb(var(--muted))] transition hover:text-[color:var(--gold)] disabled:cursor-not-allowed disabled:opacity-35"
        aria-label="Réduire la quantité"
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
      <span className="flex items-center justify-center border-x border-[color:var(--gold)]/10 text-sm text-[rgb(var(--foreground))]">
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={value >= 10}
        className="inline-flex items-center justify-center text-[rgb(var(--muted))] transition hover:text-[color:var(--gold)] disabled:cursor-not-allowed disabled:opacity-35"
        aria-label="Augmenter la quantité"
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[rgb(var(--muted))] transition hover:text-red-500"
      aria-label="Retirer l'article"
    >
      <X className="h-4 w-4" strokeWidth={1.5} />
    </button>
  );
}

function SummaryBox({
  subtotal,
  loading,
  onCheckout,
}: {
  subtotal: number;
  loading: boolean;
  onCheckout: () => void;
}) {
  return (
    <aside className="border border-[color:var(--gold)]/15 bg-[rgb(var(--surface)/0.82)] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.06)] lg:sticky lg:top-28">
      <div className="space-y-4 text-sm">
        <div className="flex items-center justify-between gap-4 text-[rgb(var(--foreground))]">
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">
            SOUS-TOTAL
          </span>
          <span>{formatEuro(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[rgb(var(--foreground))]">
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">
            LIVRAISON
          </span>
          <span className="text-[color:var(--gold)]">OFFERTE</span>
        </div>
      </div>

      <div className="my-6 h-px bg-[color:var(--gold)]/15" />

      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[rgb(var(--foreground))]">
          TOTAL
        </span>
        <span className="font-heading text-3xl font-semibold text-[rgb(var(--foreground))]">
          {formatEuro(subtotal)}
        </span>
      </div>

      <button
        type="button"
        disabled={loading}
        onClick={onCheckout}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 border border-[color:var(--gold)] bg-[color:var(--gold)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0A] transition hover:bg-[color:var(--gold)]/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        PASSER LA COMMANDE
      </button>
      <Link
        href="/collections"
        className="mt-5 block text-center text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))] transition hover:text-[color:var(--gold)]"
      >
        CONTINUER VOS ACHATS
      </Link>
    </aside>
  );
}

function ClientModal({
  form,
  error,
  loading,
  onChange,
  onClose,
  onSubmit,
}: {
  form: ClientFormState;
  error: string | null;
  loading: boolean;
  onChange: (field: keyof ClientFormState, value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const fields: Array<{
    id: keyof ClientFormState;
    label: string;
    type?: string;
    autoComplete: string;
  }> = [
    { id: "nom", label: "Prénom + Nom", autoComplete: "name" },
    { id: "email", label: "Email", type: "email", autoComplete: "email" },
    { id: "telephone", label: "Téléphone", type: "tel", autoComplete: "tel" },
    { id: "ville", label: "Ville", autoComplete: "address-level2" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 px-4 py-8 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="client-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="w-full max-w-lg border border-[color:var(--gold)]/25 bg-[rgb(var(--surface))] p-6 shadow-[0_22px_90px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[color:var(--gold)]">
              Informations client
            </p>
            <h2
              id="client-modal-title"
              className="mt-2 font-heading text-3xl text-[rgb(var(--foreground))]"
            >
              Finaliser votre commande
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="inline-flex h-9 w-9 items-center justify-center text-[rgb(var(--muted))] transition hover:text-[color:var(--gold)] disabled:opacity-40"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-7 space-y-4">
          {fields.map((field) => (
            <label key={field.id} className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--muted))]">
                {field.label}
              </span>
              <input
                required
                type={field.type ?? "text"}
                autoComplete={field.autoComplete}
                value={form[field.id]}
                onChange={(event) => onChange(field.id, event.target.value)}
                className="mt-2 w-full border border-[color:var(--gold)]/20 bg-[rgb(var(--surface-muted)/0.28)] px-3 py-3 text-sm text-[rgb(var(--foreground))] outline-none transition placeholder:text-[rgb(var(--muted))] focus:border-[color:var(--gold)]"
              />
            </label>
          ))}

          {error ? (
            <p className="border border-red-500/25 bg-red-500/10 px-3 py-2 text-sm text-red-500">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 border border-[color:var(--gold)] bg-[color:var(--gold)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0A0A0A] transition hover:bg-[color:var(--gold)]/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            CONFIRMER
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}

function Toast({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="fixed right-4 top-24 z-[90] max-w-sm border border-red-500/35 bg-red-950 px-4 py-3 text-sm text-red-100 shadow-[0_16px_50px_rgba(0,0,0,0.3)]"
      role="status"
    >
      {message}
    </motion.div>
  );
}
