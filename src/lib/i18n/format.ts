export function dateLocale(locale: string): string {
  return locale === "ar" ? "ar-MA" : "fr-MA";
}

export function formatDate(
  value: Date | string,
  locale: string,
  options?: Intl.DateTimeFormatOptions,
): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return date.toLocaleDateString(dateLocale(locale), options);
}

export function formatDateTime(
  value: Date | string,
  locale: string,
  options?: Intl.DateTimeFormatOptions,
): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return date.toLocaleString(dateLocale(locale), options);
}

export function formatNumber(value: number, locale: string): string {
  return value.toLocaleString(dateLocale(locale));
}

export function formatCurrency(value: number, locale: string): string {
  return value.toLocaleString(dateLocale(locale), {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 0,
  });
}

export function isRtlLocale(locale: string): boolean {
  return locale === "ar";
}
