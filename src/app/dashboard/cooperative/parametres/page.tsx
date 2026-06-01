import { SettingsHub } from "@/components/account/SettingsHub";
import { getTranslations } from "next-intl/server";

export default async function CoopParametresPage() {
  const t = await getTranslations("settings");

  return (
    <div className="mx-auto max-w-2xl">
      <SettingsHub
        mode="cooperative"
        backHref="/dashboard/cooperative/profil"
        backLabel={t("back.coop")}
      />
    </div>
  );
}
