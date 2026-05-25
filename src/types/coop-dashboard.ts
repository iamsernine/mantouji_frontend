import type { Disponibilite } from "./api";
import type { Produit } from "./product";

export type ModerationStatus = "approved" | "pending" | "rejected";

export type CoopProductRecord = Produit & {
  moderationStatus: ModerationStatus;
};

export type CoopProductInput = {
  nom: string;
  description: string;
  origine: string;
  composition: string;
  prix: number;
  disponibilite: Disponibilite;
  categorieId: string;
  histoire?: string;
};
