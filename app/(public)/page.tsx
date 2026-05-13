import { HomePageClient } from "@/components/home-page-client";
import { fetchProduitsActifs } from "@/lib/api";
import type { Produit } from "@/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const raw = await fetchProduitsActifs().catch(() => [] as Produit[]);
  const produitsActifs = Array.isArray(raw) ? raw : [];

  return <HomePageClient produitsActifs={produitsActifs} />;
}
