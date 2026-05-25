import type { SentEmailRecord } from "@/types/coop-registration";

const EMAILS_KEY = "mantouji-sent-emails-v1";

export function getSentEmails(): SentEmailRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(EMAILS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SentEmailRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSentEmail(record: Omit<SentEmailRecord, "id" | "sentAt">) {
  const entry: SentEmailRecord = {
    ...record,
    id: `mail-${Date.now()}`,
    sentAt: new Date().toISOString(),
  };
  const all = [entry, ...getSentEmails()];
  if (typeof window !== "undefined") {
    localStorage.setItem(EMAILS_KEY, JSON.stringify(all));
  }
  return entry;
}

export function sendCoopApprovalEmail(
  to: string,
  nomCooperative: string,
  requestId: string
) {
  return saveSentEmail({
    to,
    subject: "Mantouji — Votre coopérative est approuvée",
    body: `Bonjour,\n\nNous avons le plaisir de vous informer que la demande d'inscription de « ${nomCooperative} » a été validée par l'équipe Mantouji.\n\nVous pouvez désormais vous connecter à votre espace coopérative et publier vos produits du terroir.\n\nBienvenue dans la communauté Mantouji.\n\nL'équipe Mantouji`,
    relatedRequestId: requestId,
  });
}

export function sendCoopRejectionEmail(
  to: string,
  nomCooperative: string,
  requestId: string,
  reason?: string
) {
  const detail = reason?.trim()
    ? `\n\nMotif : ${reason.trim()}`
    : "\n\nPour toute question, répondez à contact@mantouji.ma.";
  return saveSentEmail({
    to,
    subject: "Mantouji — Suite à votre demande d'inscription",
    body: `Bonjour,\n\nAprès examen de votre dossier, nous ne sommes pas en mesure d'approuver l'inscription de « ${nomCooperative} » sur Mantouji pour le moment.${detail}\n\nL'équipe Mantouji`,
    relatedRequestId: requestId,
  });
}

export function sendCoopRequestReceivedEmail(
  to: string,
  nomCooperative: string,
  requestId: string
) {
  return saveSentEmail({
    to,
    subject: "Mantouji — Demande d'inscription reçue",
    body: `Bonjour,\n\nNous avons bien reçu votre demande d'inscription pour « ${nomCooperative} ».\n\nNotre équipe va vérifier les informations fournies. Vous recevrez un email d'approbation ou de refus sous quelques jours ouvrés.\n\nRéférence : ${requestId}\n\nL'équipe Mantouji`,
    relatedRequestId: requestId,
  });
}
