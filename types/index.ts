export type CategorieProduit =
  | "Colliers"
  | "Bagues"
  | "Bracelets"
  | "Boucles d'oreilles"
  | "Montres"
  | "Haute Joaillerie";

export type StatutCommande =
  | "EN_PREPARATION"
  | "EXPEDIEE"
  | "LIVREE"
  | "ANNULEE";

export interface Produit {
  id: number;
  nom: string;
  categorie: string;
  matiere: string;
  prix: number;
  stock: number;
  actif: boolean;
  description?: string;
  imageUrl?: string;
}

export interface Client {
  id: number;
  nom: string;
  email: string;
  telephone?: string;
  ville?: string;
}

export interface LigneCommande {
  id: number;
  quantite: number;
  prixUnitaire: number;
  produit: Produit;
  sousTotal: number;
}

export interface Commande {
  id: number;
  dateCreation: string;
  statut: StatutCommande;
  total: number;
  client: Client;
  lignes: LigneCommande[];
}

export interface CreateClientPayload {
  nom: string;
  email: string;
  telephone?: string;
  ville?: string;
}
