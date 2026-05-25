import type {
  CoopRegistrationInput,
  CoopRegistrationRequest,
  CoopRegistrationStatus,
} from "@/types/coop-registration";

const STORAGE_KEY = "mantouji-coop-registrations-v1";

function normalizeRequest(raw: CoopRegistrationRequest): CoopRegistrationRequest {
  return {
    ...raw,
    proofDocuments: raw.proofDocuments ?? [],
  };
}

function seedRequests(): CoopRegistrationRequest[] {
  return [
    {
      id: "req-seed-1",
      status: "pending",
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      contactPrenom: "Fatima",
      contactNom: "Benali",
      contactEmail: "fatima.benali@exemple.ma",
      contactTelephone: "+212612345678",
      nomCooperative: "Coopérative Tafraout Amandes",
      description: "Productrice d'amandes et de miel de montagne dans le Sud marocain.",
      histoire:
        "Fondée en 2015 par des femmes de la vallée, notre coopérative valorise les amandiers locaux.",
      regionId: "r2",
      telephone: "+212528123456",
      whatsapp: "212612345678",
      siteWeb: "",
      proofDocuments: [],
    },
    {
      id: "req-seed-2",
      status: "approved",
      createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
      reviewedAt: new Date(Date.now() - 86400000 * 8).toISOString(),
      contactPrenom: "Aicha",
      contactNom: "Idrissi",
      contactEmail: "aicha.idrissi@exemple.ma",
      contactTelephone: "+212611112233",
      nomCooperative: "Miel du Haut Atlas",
      description: "Apiculture transhumante et miel de montagne.",
      histoire: "Coopérative créée en 2012 autour des ruchers familiaux.",
      regionId: "r5",
      telephone: "+212524445566",
      whatsapp: "212611112233",
      proofDocuments: [],
    },
    {
      id: "req-seed-3",
      status: "pending",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      contactPrenom: "Hassan",
      contactNom: "Alaoui",
      contactEmail: "h.alaoui@exemple.ma",
      contactTelephone: "+212698765432",
      nomCooperative: "Les Oliviers de Fès",
      description: "Huile d'olive extra vierge et olives de table.",
      histoire: "Savoir-faire familial transmis sur trois générations.",
      regionId: "r4",
      telephone: "+212535987654",
      whatsapp: "212698765432",
      proofDocuments: [],
    },
  ];
}

export function loadCoopRegistrations(): CoopRegistrationRequest[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = seedRequests();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as CoopRegistrationRequest[];
    return Array.isArray(parsed) ? parsed.map(normalizeRequest) : [];
  } catch {
    return [];
  }
}

export function saveCoopRegistrations(requests: CoopRegistrationRequest[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

export function submitCoopRegistration(
  input: CoopRegistrationInput
): CoopRegistrationRequest {
  const request: CoopRegistrationRequest = {
    ...input,
    id: `req-${Date.now()}`,
    status: "pending",
    createdAt: new Date().toISOString(),
    contactPrenom: input.contactPrenom.trim(),
    contactNom: input.contactNom.trim(),
    contactEmail: input.contactEmail.trim().toLowerCase(),
    contactTelephone: input.contactTelephone.trim(),
    nomCooperative: input.nomCooperative.trim(),
    description: input.description.trim(),
    histoire: input.histoire.trim(),
    telephone: input.telephone.trim(),
    whatsapp: input.whatsapp.replace(/\D/g, ""),
    siteWeb: input.siteWeb?.trim() || undefined,
    proofDocuments: input.proofDocuments ?? [],
  };
  const all = [request, ...loadCoopRegistrations()];
  saveCoopRegistrations(all);
  return request;
}

export function reviewCoopRegistration(
  id: string,
  status: Exclude<CoopRegistrationStatus, "pending">,
  adminNote?: string
): CoopRegistrationRequest | null {
  const all = loadCoopRegistrations();
  const index = all.findIndex((r) => r.id === id);
  if (index === -1) return null;
  const updated: CoopRegistrationRequest = {
    ...all[index],
    status,
    reviewedAt: new Date().toISOString(),
    adminNote: adminNote?.trim() || undefined,
  };
  all[index] = updated;
  saveCoopRegistrations(all);
  return updated;
}

export function getPendingCoopRegistrations() {
  return loadCoopRegistrations().filter((r) => r.status === "pending");
}
