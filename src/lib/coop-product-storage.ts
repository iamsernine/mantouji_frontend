import { getProductsByCooperative } from "@/lib/api-mock";
import { productMedia } from "@/lib/images";
import { mockCategories } from "@/data/mock-categories";
import { mockCertifications } from "@/data/mock-certifications";
import { getCooperative } from "@/lib/api-mock";
import type { CoopProductInput, CoopProductRecord, ModerationStatus } from "@/types/coop-dashboard";
import type { Produit } from "@/types/product";

const STORAGE_VERSION = "v1";

function storageKey(coopId: string) {
  return `mantouji-coop-products-${STORAGE_VERSION}-${coopId}`;
}

function toRecord(product: Produit, moderationStatus: ModerationStatus = "approved"): CoopProductRecord {
  return { ...product, moderationStatus };
}

export function seedCoopProducts(coopId: string): CoopProductRecord[] {
  return getProductsByCooperative(coopId).map((p) => toRecord(p, "approved"));
}

export function loadCoopProducts(coopId: string): CoopProductRecord[] {
  if (typeof window === "undefined") {
    return seedCoopProducts(coopId);
  }
  try {
    const raw = localStorage.getItem(storageKey(coopId));
    if (!raw) return seedCoopProducts(coopId);
    const parsed = JSON.parse(raw) as CoopProductRecord[];
    return Array.isArray(parsed) ? parsed : seedCoopProducts(coopId);
  } catch {
    return seedCoopProducts(coopId);
  }
}

export function saveCoopProducts(coopId: string, products: CoopProductRecord[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(storageKey(coopId), JSON.stringify(products));
}

export function resetCoopProducts(coopId: string) {
  if (typeof window === "undefined") return;
  localStorage.removeItem(storageKey(coopId));
}

function buildProductFromInput(
  coopId: string,
  input: CoopProductInput,
  existing?: CoopProductRecord
): CoopProductRecord {
  const cooperative = getCooperative(coopId);
  if (!cooperative) {
    throw new Error("Coopérative introuvable");
  }
  const categorie = mockCategories.find((c) => c.id === input.categorieId);
  if (!categorie) {
    throw new Error("Catégorie introuvable");
  }

  const id = existing?.id ?? `p-${Date.now()}`;
  const media = productMedia("p1", input.nom);

  return {
    id,
    nom: input.nom.trim(),
    description: input.description.trim(),
    origine: input.origine.trim(),
    composition: input.composition.trim(),
    prix: input.prix,
    disponibilite: input.disponibilite,
    categorie,
    cooperative: {
      id: cooperative.id,
      nomCooperative: cooperative.nomCooperative,
      logoUrl: cooperative.logoUrl,
      region: cooperative.region,
      description: cooperative.description,
    },
    regionId: cooperative.region.id,
    medias: existing?.medias?.length
      ? existing.medias
      : [{ id: `m-${id}-0`, url: media.url, alt: media.alt, type: "image" }],
    certifications: existing?.certifications ?? mockCertifications.slice(0, 1),
    avis: existing?.avis ?? [],
    histoire: input.histoire?.trim() || undefined,
    moderationStatus: existing?.moderationStatus ?? "pending",
  };
}

export function createCoopProductRecord(
  coopId: string,
  input: CoopProductInput
): CoopProductRecord {
  return buildProductFromInput(coopId, input);
}

export function updateCoopProductRecord(
  coopId: string,
  productId: string,
  input: CoopProductInput,
  existing: CoopProductRecord
): CoopProductRecord {
  return buildProductFromInput(coopId, input, { ...existing, id: productId });
}
