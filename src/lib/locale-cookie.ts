import type { AppLocale } from "@/i18n/routing";

export const LOCALE_COOKIE_NAME = "mantouji_locale";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function writeLocaleCookie(locale: AppLocale) {
  if (typeof document === "undefined") return;
  document.cookie = `${LOCALE_COOKIE_NAME}=${locale};path=/;max-age=${COOKIE_MAX_AGE};samesite=lax`;
}
