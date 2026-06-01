"use client";

import { useTranslations } from "next-intl";
import { DashboardSection } from "@/components/dashboard/DashboardSection";

/**
 * Processed coop registration requests are removed from the database after
 * approve/reject (see backend coop_registration_service). History is visible via
 * cooperative in-app notifications (Postgres).
 */
export function CoopRegistrationHistoryTable() {
  const t = useTranslations("admin.history");
  const tPage = useTranslations("pages.adminHistorique");

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-burgundy">
          {tPage("title")}
        </p>
        <h1 className="font-serif text-2xl text-charcoal sm:text-3xl">{t("title")}</h1>
        <p className="mt-2 max-w-xl text-sm text-charcoal/65">{t("desc")}</p>
      </div>

      <DashboardSection title={t("section")}>
        <p className="text-charcoal/60">{t("empty")}</p>
      </DashboardSection>
    </div>
  );
}
