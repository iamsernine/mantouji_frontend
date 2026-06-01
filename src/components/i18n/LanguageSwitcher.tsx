"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { AppLocale } from "@/i18n/routing";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";
import { persistLocale } from "@/lib/set-locale";

type Props = {
  className?: string;
  /** Compact pill for navbar; full width in settings */
  variant?: "navbar" | "settings";
};

export function LanguageSwitcher({ className, variant = "navbar" }: Props) {
  const t = useTranslations("language");
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const { user } = useAuth();
  const [pending, startTransition] = useTransition();

  const setLanguage = (next: AppLocale) => {
    if (next === locale || pending) return;
    startTransition(async () => {
      await persistLocale(next, { syncAccount: Boolean(user) });
      router.refresh();
    });
  };

  const baseBtn =
    variant === "navbar"
      ? "rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors"
      : "flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors";

  return (
    <div
      className={cn(
        "flex items-center gap-1",
        variant === "settings" && "w-full gap-2",
        className,
      )}
      role="group"
      aria-label={t("switchLabel")}
    >
      {(["fr", "ar"] as const).map((code) => (
        <button
          key={code}
          type="button"
          disabled={pending}
          onClick={() => setLanguage(code)}
          className={cn(
            baseBtn,
            locale === code
              ? "bg-burgundy text-cream"
              : "border-charcoal/15 text-charcoal/70 hover:bg-sand/60",
          )}
        >
          {t(code)}
        </button>
      ))}
    </div>
  );
}
