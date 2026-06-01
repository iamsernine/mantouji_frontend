import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";
import { LOCALE_COOKIE_NAME } from "@/lib/locale-cookie";
import { defaultLocale, type AppLocale } from "@/i18n/routing";

function parseLocale(value: string | undefined): AppLocale {
  return value === "ar" ? "ar" : "fr";
}

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value ?? defaultLocale);

  const { loadMessages } = await import("@/i18n/load-messages");
  return {
    locale,
    messages: await loadMessages(locale),
  };
});
