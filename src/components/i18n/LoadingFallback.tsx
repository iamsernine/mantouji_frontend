"use client";

import { useTranslations } from "next-intl";

export function LoadingFallback({ messageKey = "loading" }: { messageKey?: string }) {
  const t = useTranslations("common");
  return <div className="py-12 text-center text-charcoal/60">{t(messageKey as "loading")}</div>;
}
