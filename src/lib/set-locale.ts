"use client";

import type { AppLocale } from "@/i18n/routing";
import { applyPreferredLanguage } from "@/lib/locale-preference";
import { writeLocaleCookie } from "@/lib/locale-cookie";
import { updateCurrentUserAccount } from "@/lib/user-account";

/** Persist locale (cookie + localStorage + optional API) and refresh server messages. */
export async function persistLocale(
  locale: AppLocale,
  options?: { syncAccount?: boolean },
): Promise<void> {
  applyPreferredLanguage(locale);
  writeLocaleCookie(locale);

  if (options?.syncAccount) {
    try {
      await updateCurrentUserAccount({ preferredLanguage: locale });
    } catch {
      /* guest or offline — cookie is enough */
    }
  }
}
