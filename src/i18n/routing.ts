import { defineRouting } from "next-intl/routing";

export const locales = ["fr", "ar"] as const;
export type AppLocale = (typeof locales)[number];

export const defaultLocale: AppLocale = "fr";

/** No /fr or /ar in URLs — locale from cookie + user profile (production URLs unchanged). */
export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "never",
  localeCookie: {
    name: "mantouji_locale",
    maxAge: 60 * 60 * 24 * 365,
  },
});
