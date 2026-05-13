"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import { HeaderSearchIcon, HeaderSearchInline } from "@/components/header-search";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { useCart } from "@/components/cart/cart-context";

const nav = [
  { href: "/", label: "Accueil" },
  { href: "/collections", label: "Collections" },
  { href: "/maison", label: "Maison" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

function isActiveLink(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.quantite, 0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,box-shadow,backdrop-filter,border-color] duration-300",
        scrolled
          ? "border-[color:var(--gold)]/25 bg-[rgb(var(--surface)/0.92))] shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "border-[color:var(--gold)]/15 bg-[rgb(var(--surface)/0.78))] backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 md:py-4">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-baseline gap-2"
        >
          <span
            className="select-none font-heading text-2xl leading-none text-[color:var(--gold)] transition group-hover:opacity-90"
            aria-hidden
          >
            ♛
          </span>
          <span className="font-heading text-xl tracking-[0.38em] text-[rgb(var(--foreground))] md:text-2xl">
            AURÉLIA
          </span>
        </Link>

        <nav
          className="hidden items-center justify-center gap-10 text-[11px] font-semibold uppercase tracking-[0.28em] lg:flex"
          aria-label="Navigation principale"
        >
          {nav.map((link) => {
            const active = isActiveLink(link.href, pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "border-b-2 pb-1 transition-colors",
                  active
                    ? "border-[color:var(--gold)] text-[color:var(--gold)]"
                    : "border-transparent text-[rgb(var(--muted))] hover:text-[rgb(var(--foreground))]",
                )}
              >
                {link.label.toUpperCase()}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden lg:block">
            <HeaderSearchIcon />
          </div>
          <ThemeToggle className="border-[color:var(--gold)]/40 text-[color:var(--gold)]" />
          <Link
            href="/compte"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--gold)]/40 text-[color:var(--gold)] transition hover:bg-[color:var(--gold)]/10"
            aria-label="Mon compte"
          >
            <User className="h-4 w-4" strokeWidth={1.75} />
          </Link>
          <Link
            href="/panier"
            onClick={() => setMobileOpen(false)}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--gold)]/40 text-[color:var(--gold)] transition hover:bg-[color:var(--gold)]/10"
            aria-label="Panier"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[color:var(--gold)] px-1 text-[10px] font-semibold leading-none text-[#0A0A0A]">
                {count > 9 ? "9+" : count}
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--gold)]/40 text-[color:var(--gold)] transition hover:bg-[color:var(--gold)]/10 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "grid overflow-hidden border-t border-[color:var(--gold)]/15 transition-[grid-template-rows] duration-300 ease-out lg:hidden",
          mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <nav
            className="space-y-5 bg-[rgb(var(--surface)/0.98))] px-4 py-6 backdrop-blur-lg"
            aria-label="Navigation mobile"
          >
            <HeaderSearchInline
              onNavigate={() => setMobileOpen(false)}
              className="border-b border-[color:var(--gold)]/15 pb-5"
            />
            <ul className="flex flex-col gap-1">
              {nav.map((link) => {
                const active = isActiveLink(link.href, pathname);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block border-l-4 py-2.5 pl-4 text-sm font-semibold uppercase tracking-[0.22em] transition-colors",
                        active
                          ? "border-[color:var(--gold)] text-[color:var(--gold)]"
                          : "border-transparent text-[rgb(var(--foreground))] hover:border-[color:var(--gold)]/50 hover:text-[color:var(--gold)]",
                      )}
                    >
                      {link.label.toUpperCase()}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
