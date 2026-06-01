export const dynamic = "force-dynamic";

import { getTranslations } from "next-intl/server";
import { CooperativeCard } from "@/components/cooperatives/CooperativeCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCooperatives } from "@/lib/api";

export default async function CooperativesPage() {
  const t = await getTranslations("cooperatives.list");
  const { data: cooperatives } = await getCooperatives();

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <PageHeader title={t("title")} description={t("description")} centered />
      <div className="space-y-8">
        {cooperatives.map((c) => (
          <CooperativeCard key={c.id} cooperative={c} variant="directory" />
        ))}
      </div>
    </div>
  );
}
