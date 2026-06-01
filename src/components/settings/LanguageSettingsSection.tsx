"use client";

import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";

export function LanguageSettingsSection() {
  const t = useTranslations("settings");

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-serif text-lg text-charcoal">{t("languageTitle")}</h3>
        <p className="mt-1 text-sm text-charcoal/60">{t("languageDescription")}</p>
      </div>
      <LanguageSwitcher variant="settings" />
    </div>
  );
}
