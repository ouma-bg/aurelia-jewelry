import type {
  Client,
  Commande,
  CreateClientPayload,
  Produit,
} from "@/types";

const BASE_URL = "http://localhost:8080/api";

const defaultInit: RequestInit = { cache: "no-store" };

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `${res.status} ${res.statusText}`);
  }
  if (res.status === 204) {
    return undefined as T;
  }
  const contentType = res.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return undefined as T;
  }
  return (await res.json()) as T;
}

/** GET /api/produits → Produit[] */
export async function fetchProduits(init?: RequestInit): Promise<Produit[]> {
  const res = await fetch(`${BASE_URL}/produits`, { ...defaultInit, ...init });
  return handleResponse<Produit[]>(res);
}

/** GET /api/produits/actifs → Produit[] (actifs uniquement) */
export async function fetchProduitsActifs(
  init?: RequestInit,
): Promise<Produit[]> {
  const res = await fetch(`${BASE_URL}/produits/actifs`, {
    ...defaultInit,
    ...init,
  });
  return handleResponse<Produit[]>(res);
}

/** GET /api/produits/{id} → Produit */
export async function fetchProduitById(
  id: number,
  init?: RequestInit,
): Promise<Produit> {
  const res = await fetch(`${BASE_URL}/produits/${id}`, {
    ...defaultInit,
    ...init,
  });
  return handleResponse<Produit>(res);
}

/** GET /api/produits/categorie/{categorie} */
export async function fetchProduitsByCategorie(
  categorie: string,
  init?: RequestInit,
): Promise<Produit[]> {
  const encoded = encodeURIComponent(categorie);
  const res = await fetch(`${BASE_URL}/produits/categorie/${encoded}`, {
    ...defaultInit,
    ...init,
  });
  return handleResponse<Produit[]>(res);
}

/** GET /api/produits/search?nom={nom} */
export async function searchProduits(
  nom: string,
  init?: RequestInit,
): Promise<Produit[]> {
  const q = new URLSearchParams({ nom });
  const res = await fetch(`${BASE_URL}/produits/search?${q}`, {
    ...defaultInit,
    ...init,
  });
  return handleResponse<Produit[]>(res);
}

/** GET /api/produits/prix?min=&max= */
export async function fetchProduitsByPrix(
  min: number,
  max: number,
  init?: RequestInit,
): Promise<Produit[]> {
  const q = new URLSearchParams({
    min: String(min),
    max: String(max),
  });
  const res = await fetch(`${BASE_URL}/produits/prix?${q}`, {
    ...defaultInit,
    ...init,
  });
  return handleResponse<Produit[]>(res);
}

/** POST /api/clients */
export async function createClient(
  data: CreateClientPayload,
  init?: RequestInit,
): Promise<Client> {
  const res = await fetch(`${BASE_URL}/clients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    ...init,
  });
  return handleResponse<Client>(res);
}

/** GET /api/clients/{id} */
export async function fetchClient(
  id: number,
  init?: RequestInit,
): Promise<Client> {
  const res = await fetch(`${BASE_URL}/clients/${id}`, {
    ...defaultInit,
    ...init,
  });
  return handleResponse<Client>(res);
}

/** PUT /api/clients/{id} */
export async function updateClient(
  id: number,
  data: CreateClientPayload,
  init?: RequestInit,
): Promise<Client> {
  const res = await fetch(`${BASE_URL}/clients/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    ...init,
  });
  return handleResponse<Client>(res);
}

/** POST /api/commandes — body: { clientId, produitIds, quantites } */
export async function createCommande(
  clientId: number,
  produitIds: number[],
  quantites: number[],
  init?: RequestInit,
): Promise<Commande> {
  const res = await fetch(`${BASE_URL}/commandes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ clientId, produitIds, quantites }),
    ...init,
  });
  return handleResponse<Commande>(res);
}

/** GET /api/commandes/client/{clientId} */
export async function fetchCommandesByClient(
  clientId: number,
  init?: RequestInit,
): Promise<Commande[]> {
  const res = await fetch(`${BASE_URL}/commandes/client/${clientId}`, {
    ...defaultInit,
    ...init,
  });
  return handleResponse<Commande[]>(res);
}

/** PATCH /api/commandes/{id}/statut?statut= */
export async function changerStatutCommande(
  id: number,
  statut: string,
  init?: RequestInit,
): Promise<Commande> {
  const q = new URLSearchParams({ statut });
  const res = await fetch(`${BASE_URL}/commandes/${id}/statut?${q}`, {
    method: "PATCH",
    ...init,
  });
  return handleResponse<Commande>(res);
}
