"use client";

import { useLocale } from "next-intl";
import { formatCurrency, formatDate, formatDateTime, formatNumber } from "@/lib/i18n/format";

export function useFormat() {
  const locale = useLocale();
  return {
    locale,
    formatDate: (value: Date | string, options?: Intl.DateTimeFormatOptions) =>
      formatDate(value, locale, options),
    formatDateTime: (value: Date | string, options?: Intl.DateTimeFormatOptions) =>
      formatDateTime(value, locale, options),
    formatNumber: (value: number) => formatNumber(value, locale),
    formatCurrency: (value: number) => formatCurrency(value, locale),
  };
}
