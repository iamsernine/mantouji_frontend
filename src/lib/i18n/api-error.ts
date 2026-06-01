"use client";

import { useTranslations } from "next-intl";
import { ApiRequestError } from "@/lib/api-client";

/** Map API / client errors to localized messages when possible. */
export function useApiErrorMessage() {
  const t = useTranslations("errors");

  return (err: unknown, fallbackKey: "generic" | "login" | "upload" = "generic") => {
    if (err instanceof ApiRequestError) {
      const msg = err.message.toLowerCase();
      if (msg.includes("session") || msg.includes("expir")) return t("sessionExpired");
      if (msg.includes("email") && msg.includes("exist")) return t("emailExists");
      if (msg.includes("password") || msg.includes("mot de passe")) return t("wrongPassword");
      if (err.message.trim()) return err.message;
    }
    return t(fallbackKey);
  };
}
