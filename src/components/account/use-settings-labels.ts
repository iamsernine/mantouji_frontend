"use client";

import { useTranslations } from "next-intl";
import type { SettingsMode, SettingsSectionId } from "@/components/account/settings-nav";

export function useSettingsSectionLabel(
  section: SettingsSectionId,
  mode: SettingsMode = "client",
): string {
  const t = useTranslations("settings");

  const labels: Record<SettingsSectionId, string> = {
    language: t("languageTitle"),
    avatar: t("profilePhoto"),
    name:
      mode === "cooperative"
        ? t("contactName")
        : mode === "admin"
          ? t("name")
          : t("fullName"),
    email: mode === "cooperative" ? t("loginEmail") : t("email"),
    password: t("password"),
    "delete-account": t("deleteAccount"),
  };

  return labels[section] ?? t("title");
}
