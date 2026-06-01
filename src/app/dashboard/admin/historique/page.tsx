import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";

export default async function AdminHistoriquePage() {
  const t = await getTranslations("pages.adminHistorique");

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")} />
      <p className="text-sm text-charcoal/60">{t("body")}</p>
    </div>
  );
}
