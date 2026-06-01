"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AlertTriangle, CheckCircle2, Database } from "lucide-react";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { Button } from "@/components/ui/button";
import { onssaApprovedFiliereIds } from "@/data/onssa-approved-database";
import { getOnssaFiliereName, onssaFilieres } from "@/data/onssa-filieres";
import { useFormat } from "@/lib/i18n/use-format";
import {
  getApprovedDemandsForBureau,
  getRejectedDemandsForBureau,
  loadOnssaDemands,
} from "@/lib/onssa-accreditation-storage";

export function OnssaBureauDashboard() {
  const t = useTranslations("onssa.bureau");
  const tData = useTranslations("data");
  const tCommon = useTranslations("common");
  const { formatDateTime } = useFormat();
  const [ready, setReady] = useState(false);

  const refresh = useCallback(() => {
    loadOnssaDemands();
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const rejected = getRejectedDemandsForBureau();
  const approved = getApprovedDemandsForBureau();

  if (!ready) {
    return <p className="py-12 text-center text-charcoal/50">{tCommon("loading")}</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-olive">{t("eyebrow")}</p>
        <h1 className="font-serif text-2xl text-charcoal sm:text-3xl">{t("title")}</h1>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/65">{t("desc")}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="border border-charcoal/10 bg-white p-4">
          <p className="text-2xl font-semibold text-burgundy">{rejected.length}</p>
          <p className="text-sm text-charcoal/60">{t("rejectedStat")}</p>
        </div>
        <div className="border border-charcoal/10 bg-white p-4">
          <p className="text-2xl font-semibold text-sage">{approved.length}</p>
          <p className="text-sm text-charcoal/60">{t("approvedStat")}</p>
        </div>
        <div className="col-span-2 border border-charcoal/10 bg-white p-4 sm:col-span-1">
          <p className="text-2xl font-semibold text-charcoal">{onssaApprovedFiliereIds.length}</p>
          <p className="text-sm text-charcoal/60">{t("baseStat")}</p>
        </div>
      </div>

      <DashboardSection title={t("rejectedSection")} description={t("rejectedDesc")}>
        {rejected.length === 0 ? (
          <p className="text-charcoal/60">{t("noRejected")}</p>
        ) : (
          <ul className="space-y-3">
            {rejected.map((d) => (
              <li key={d.id} className="border border-burgundy/20 bg-burgundy/5 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-charcoal">{d.coopName}</p>
                    <p className="text-sm text-charcoal/70">
                      {t("filiere")} {getOnssaFiliereName(d.filiereId, tData)}
                    </p>
                    <p className="mt-1 text-xs text-charcoal/50">{formatDateTime(d.createdAt)}</p>
                  </div>
                  <StatusBadge status="rejected" />
                </div>
                <p className="mt-3 flex items-start gap-2 text-sm text-burgundy">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  {d.rejectionReason}
                </p>
                <p className="mt-2 text-xs text-charcoal/50">{t("bureauAction")}</p>
              </li>
            ))}
          </ul>
        )}
      </DashboardSection>

      <DashboardSection title={t("autoApproved")}>
        <ul className="max-h-64 space-y-2 overflow-y-auto">
          {approved.slice(0, 15).map((d) => (
            <li
              key={d.id}
              className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/10 py-2 text-sm"
            >
              <span>
                {d.coopName} — {getOnssaFiliereName(d.filiereId, tData)}
              </span>
              <CheckCircle2 className="h-4 w-4 text-sage" />
            </li>
          ))}
        </ul>
        {approved.length > 15 && (
          <p className="mt-2 text-xs text-charcoal/50">
            {t("moreApprovals", { n: approved.length - 15 })}
          </p>
        )}
      </DashboardSection>

      <DashboardSection title={t("nationalBase")} description={t("nationalBaseDesc")}>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {onssaFilieres.map((f) => {
            const inDb = onssaApprovedFiliereIds.includes(f.id);
            return (
              <li
                key={f.id}
                className={`flex items-center justify-between gap-2 border px-3 py-2 text-sm ${
                  inDb
                    ? "border-sage/30 bg-sage-light/40"
                    : "border-charcoal/10 bg-sand/30 text-charcoal/50"
                }`}
              >
                <span>{getOnssaFiliereName(f.id, tData)}</span>
                {inDb ? (
                  <Database className="h-4 w-4 text-sage" aria-label={t("inBaseAria")} />
                ) : (
                  <span className="text-xs uppercase tracking-wider">{t("outOfBase")}</span>
                )}
              </li>
            );
          })}
        </ul>
      </DashboardSection>

      <div className="flex flex-wrap gap-3">
        <Button type="button" variant="outline" onClick={refresh}>
          {t("refresh")}
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/dashboard/admin">{t("mobileAdmin")}</Link>
        </Button>
      </div>
    </div>
  );
}
