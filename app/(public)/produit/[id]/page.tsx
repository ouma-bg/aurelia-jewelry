import { notFound } from "next/navigation";
import {
  fetchProduitById,
  fetchProduitsByCategorie,
} from "@/lib/api";
import { ProduitDetailView } from "@/components/produit-detail-view";

export const dynamic = "force-dynamic";

export default async function ProduitPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) notFound();

  let produit;
  try {
    produit = await fetchProduitById(id);
  } catch {
    notFound();
  }

  const sameCat = await fetchProduitsByCategorie(produit.categorie).catch(
    () => [],
  );
  const related = sameCat.filter((p) => p.id !== produit.id).slice(0, 4);

  return <ProduitDetailView produit={produit} related={related} />;
}
