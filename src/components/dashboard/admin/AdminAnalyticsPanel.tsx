"use client";

import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/ui/PageHeader";

export function AdminAnalyticsPanel() {
  const t = useTranslations("admin.analytics");

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("desc")} />
      <p className="text-sm text-charcoal/60">{t("hint")}</p>
    </div>
  );
}
