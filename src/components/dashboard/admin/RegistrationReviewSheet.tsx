"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { ProofDocumentsList } from "@/components/dashboard/admin/ProofDocumentsList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { mockRegions } from "@/data/mock-regions";
import {
  reviewCoopRegistration,
} from "@/lib/coop-registration-storage";
import {
  sendCoopApprovalEmail,
  sendCoopRejectionEmail,
} from "@/lib/mock-email";
import type { CoopRegistrationRequest } from "@/types/coop-registration";

function regionName(id: string) {
  return mockRegions.find((r) => r.id === id)?.nom ?? id;
}

export function RegistrationReviewSheet({
  request,
  open,
  onOpenChange,
  onReviewed,
}: {
  request: CoopRegistrationRequest | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReviewed: () => void;
}) {
  const [rejectNote, setRejectNote] = useState("");
  const [showReject, setShowReject] = useState(false);

  if (!request) return null;

  const handleApprove = () => {
    const updated = reviewCoopRegistration(request.id, "approved");
    if (!updated) return;
    sendCoopApprovalEmail(updated.contactEmail, updated.nomCooperative, updated.id);
    onOpenChange(false);
    onReviewed();
  };

  const handleReject = () => {
    const updated = reviewCoopRegistration(request.id, "rejected", rejectNote);
    if (!updated) return;
    sendCoopRejectionEmail(
      updated.contactEmail,
      updated.nomCooperative,
      updated.id,
      rejectNote
    );
    setShowReject(false);
    setRejectNote("");
    onOpenChange(false);
    onReviewed();
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="responsive" className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="font-serif text-burgundy">
            {request.nomCooperative}
          </SheetTitle>
          <div className="flex items-center gap-2 pt-1">
            <StatusBadge status={request.status} />
            <span className="text-xs text-charcoal/50">
              {new Date(request.createdAt).toLocaleString("fr-FR")}
            </span>
          </div>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          <DashboardSection title="Responsable">
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-charcoal/50">Nom</dt>
                <dd>
                  {request.contactPrenom} {request.contactNom}
                </dd>
              </div>
              <div>
                <dt className="text-charcoal/50">Email</dt>
                <dd>{request.contactEmail}</dd>
              </div>
              <div>
                <dt className="text-charcoal/50">Téléphone</dt>
                <dd>{request.contactTelephone}</dd>
              </div>
            </dl>
          </DashboardSection>

          <DashboardSection title="Coopérative">
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-charcoal/50">Région</dt>
                <dd>{regionName(request.regionId)}</dd>
              </div>
              <div>
                <dt className="text-charcoal/50">Description</dt>
                <dd className="text-charcoal/80">{request.description}</dd>
              </div>
              <div>
                <dt className="text-charcoal/50">Histoire</dt>
                <dd className="italic text-charcoal/75">{request.histoire}</dd>
              </div>
              <div>
                <dt className="text-charcoal/50">Contacts coop.</dt>
                <dd>
                  Tél. {request.telephone} · WhatsApp {request.whatsapp}
                  {request.siteWeb ? ` · ${request.siteWeb}` : ""}
                </dd>
              </div>
            </dl>
          </DashboardSection>

          <DashboardSection
            title="Pièces justificatives"
            description="Vérifiez l'authenticité avant validation."
          >
            <ProofDocumentsList documents={request.proofDocuments ?? []} />
          </DashboardSection>

          {request.status === "pending" && (
            <div className="space-y-3 border-t border-charcoal/10 pt-4">
              {!showReject ? (
                <div className="flex flex-col gap-2">
                  <Button type="button" onClick={handleApprove}>
                    <Check className="h-4 w-4" />
                    Approuver & envoyer email
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowReject(true)}
                  >
                    <X className="h-4 w-4" />
                    Refuser la demande
                  </Button>
                </div>
              ) : (
                <div className="space-y-3 border border-burgundy/20 bg-sand/40 p-4">
                  <p className="text-sm font-medium">Motif du refus (optionnel)</p>
                  <Input
                    value={rejectNote}
                    onChange={(e) => setRejectNote(e.target.value)}
                    placeholder="Ex. documents illisibles ou incomplets"
                  />
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button type="button" onClick={handleReject}>
                      Confirmer le refus
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setShowReject(false)}
                    >
                      Annuler
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {request.adminNote && (
            <p className="text-sm text-charcoal/65">
              <span className="font-medium">Note admin :</span> {request.adminNote}
            </p>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
