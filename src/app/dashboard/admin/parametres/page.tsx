import { SettingsHub } from "@/components/account/SettingsHub";
import { getTranslations } from "next-intl/server";

export default async function AdminParametresPage() {
  const t = await getTranslations("settings");

  return (
    <div className="mx-auto max-w-2xl">
      <SettingsHub mode="admin" backHref="/dashboard/admin" backLabel={t("back.admin")} />
    </div>
  );
}
