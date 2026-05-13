import { Gem, Package, ShieldCheck, Headphones } from "lucide-react";

const items = [
  { icon: Gem, label: "Modèles uniques" },
  { icon: ShieldCheck, label: "Certification d'authenticité" },
  { icon: Package, label: "Emballage de luxe" },
  { icon: Headphones, label: "Concierge privé" },
];

export function TrustBar() {
  return (
    <section className="border-y border-gold/20 bg-surface-muted/80 py-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-4 text-sm uppercase tracking-[0.2em] text-muted">
        {items.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-3 text-foreground/80"
          >
            <Icon className="h-5 w-5 text-gold" strokeWidth={1.25} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
