import type { AppLocale } from "@/i18n/routing";

const modules = [
  "common",
  "nav",
  "language",
  "settings",
  "footer",
  "home",
  "auth",
  "products",
  "cooperatives",
  "regions",
  "account",
  "admin",
  "coop",
  "onssa",
  "pages",
  "errors",
  "metadata",
  "data",
  "whatsapp",
] as const;

export type MessageModule = (typeof modules)[number];

export async function loadMessages(locale: AppLocale): Promise<Record<string, unknown>> {
  const entries = await Promise.all(
    modules.map(async (name) => {
      const mod = await import(`../../messages/${locale}/${name}.json`);
      return [name, mod.default] as const;
    }),
  );
  return Object.fromEntries(entries);
}
