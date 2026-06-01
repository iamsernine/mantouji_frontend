"use client";

import { Check, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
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
import {
  adminApproveCoopRequest,
  adminGetCoopRequest,
  adminRejectCoopRequest,
  getRegions,
} from "@/lib/api";
import { useApiErrorMessage } from "@/lib/i18n/api-error";
import { useFormat } from "@/lib/i18n/use-format";
import type { CoopRegistrationRequest } from "@/types/coop-registration";
import type { ProofDocumentPreview } from "@/components/dashboard/admin/ProofDocumentsList";

type AdminCoopRegistrationDetail = CoopRegistrationRequest & {
  documents?: ProofDocumentPreview[];
};

export function RegistrationReviewSheet({
  requestId,
  open,
  onOpenChange,
  onReviewed,
}: {
  requestId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReviewed: () => void;
}) {
  const t = useTranslations("admin.review");
  const tCommon = useTranslations("common");
  const { formatDateTime } = useFormat();
  const getApiError = useApiErrorMessage();
  const [rejectNote, setRejectNote] = useState("");
  const [showReject, setShowReject] = useState(false);
  const [regionNames, setRegionNames] = useState<Record<string, string>>({});
  const [actionError, setActionError] = useState<string | null>(null);
  const [busy, setBusy] = useState<"approve" | "reject" | null>(null);
  const [request, setRequest] = useState<AdminCoopRegistrationDetail | null>(null);

  useEffect(() => {
    getRegions()
      .then(({ data }) =>
        setRegionNames(Object.fromEntries(data.map((r) => [r.id, r.nom])))
      )
      .catch(() => setRegionNames({}));
  }, []);

  const regionName = (id: string) => regionNames[id] ?? id;

  useEffect(() => {
    if (!open || !requestId) return;
    setActionError(null);
    adminGetCoopRequest(requestId)
      .then((r) => setRequest(r.data))
      .catch(() => setRequest(null));
  }, [open, requestId]);

  if (!requestId) return null;
  if (!request) return null;

  const handleApprove = async () => {
    setActionError(null);
    setBusy("approve");
    try {
      await adminApproveCoopRequest(requestId);
      onOpenChange(false);
      onReviewed();
    } catch (err) {
      setActionError(getApiError(err));
    } finally {
      setBusy(null);
    }
  };

  const handleReject = async () => {
    setActionError(null);
    setBusy("reject");
    try {
      if (!rejectNote.trim()) {
        setActionError(t("errorsRejectMessage"));
        return;
      }
      await adminRejectCoopRequest(requestId, rejectNote.trim());
      setShowReject(false);
      setRejectNote("");
      onOpenChange(false);
      onReviewed();
    } catch (err) {
      setActionError(getApiError(err));
    } finally {
      setBusy(null);
    }
  };

  const websiteSuffix = request.siteWeb ? ` · ${request.siteWeb}` : "";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="responsive" className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="font-serif text-burgundy">{request.nomCooperative}</SheetTitle>
          <div className="flex items-center gap-2 pt-1">
            <StatusBadge status={request.status} />
            <span className="text-xs text-charcoal/50">
              {formatDateTime(request.createdAt)}
            </span>
          </div>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          <DashboardSection title={t("responsible")}>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-charcoal/50">{t("fieldsName")}</dt>
                <dd>
                  {request.contactPrenom} {request.contactNom}
                </dd>
              </div>
              <div>
                <dt className="text-charcoal/50">{t("fieldsEmail")}</dt>
                <dd>{request.contactEmail}</dd>
              </div>
              <div>
                <dt className="text-charcoal/50">{t("fieldsPhone")}</dt>
                <dd>{request.contactTelephone}</dd>
              </div>
            </dl>
          </DashboardSection>

          <DashboardSection title={t("coop")}>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-charcoal/50">{t("fieldsRegion")}</dt>
                <dd>{regionName(request.regionId)}</dd>
              </div>
              <div>
                <dt className="text-charcoal/50">{t("fieldsDescription")}</dt>
                <dd className="text-charcoal/80">{request.description}</dd>
              </div>
              <div>
                <dt className="text-charcoal/50">{t("fieldsHistory")}</dt>
                <dd className="italic text-charcoal/75">{request.histoire}</dd>
              </div>
              <div>
                <dt className="text-charcoal/50">{t("fieldsContacts")}</dt>
                <dd>
                  {t("contactsLine", {
                    phone: request.telephone,
                    whatsapp: request.whatsapp,
                    website: websiteSuffix,
                  })}
                </dd>
              </div>
            </dl>
          </DashboardSection>

          <DashboardSection title={t("proofsTitle")} description={t("proofsDesc")}>
            <ProofDocumentsList
              documents={(request.documents ?? []).map((d) => ({
                id: String(d.id),
                label: d.label ?? tCommon("document"),
                fileName: d.fileName,
                mimeType: d.mimeType,
                sizeBytes: d.sizeBytes,
                url: d.url,
              }))}
            />
          </DashboardSection>

          {actionError && (
            <p className="rounded-lg border border-burgundy/20 bg-burgundy/5 px-4 py-3 text-sm text-burgundy">
              {actionError}
            </p>
          )}

          {request.status === "pending" && (
            <div className="space-y-3 border-t border-charcoal/10 pt-4">
              {!showReject ? (
                <div className="flex flex-col gap-2">
                  <Button
                    type="button"
                    onClick={() => void handleApprove()}
                    disabled={busy === "approve" || busy === "reject"}
                  >
                    <Check className="h-4 w-4" />
                    {busy === "approve" ? t("approving") : t("approve")}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowReject(true)}
                    disabled={busy === "approve" || busy === "reject"}
                  >
                    <X className="h-4 w-4" />
                    {t("reject")}
                  </Button>
                </div>
              ) : (
                <div className="space-y-3 border border-burgundy/20 bg-sand/40 p-4">
                  <p className="text-sm font-medium">{t("rejectReason")}</p>
                  <Input
                    value={rejectNote}
                    onChange={(e) => setRejectNote(e.target.value)}
                    placeholder={t("rejectPlaceholder")}
                  />
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      type="button"
                      onClick={() => void handleReject()}
                      disabled={busy === "approve" || busy === "reject"}
                    >
                      {busy === "reject" ? t("rejecting") : t("confirmReject")}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setShowReject(false)}
                      disabled={busy === "approve" || busy === "reject"}
                    >
                      {tCommon("cancel")}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {request.adminNote && (
            <p className="text-sm text-charcoal/65">
              <span className="font-medium">{t("adminNote")}</span> {request.adminNote}
            </p>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
