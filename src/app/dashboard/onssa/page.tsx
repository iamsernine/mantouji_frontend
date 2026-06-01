import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { OnssaDemandJournal } from "@/components/dashboard/admin/onssa/OnssaDemandJournal";
import { Button } from "@/components/ui/button";

export default async function OnssaBureauPage() {
  const t = await getTranslations("onssa.bureau");

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-olive">
          {t("pageEyebrow")}
        </p>
        <h1 className="font-serif text-2xl text-charcoal">{t("pageTitle")}</h1>
        <p className="mt-2 max-w-xl text-sm text-charcoal/65">{t("pageDesc")}</p>
        <Button asChild className="mt-4" variant="outline">
          <Link href="/dashboard/admin/onssa">{t("pageAdminLink")}</Link>
        </Button>
      </div>
      <OnssaDemandJournal />
    </div>
  );
}
