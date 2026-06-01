/** Normalize API base URL (no trailing slash). */
export function normalizeApiBase(base: string): string {
  return base.replace(/\/$/, "");
}

/**
 * Resolve API base URL for fetch calls.
 * - Production build: absolute https://mantouji.org/api/v1 (from env at build time).
 * - Local dev: relative /api/v1 → same host as the page (localhost, 127.0.0.1, or LAN IP).
 */
export function resolveApiBase(): string {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

  if (typeof window !== "undefined") {
    if (!configured) {
      return normalizeApiBase(`${window.location.origin}/api/v1`);
    }
    if (configured.startsWith("/")) {
      return normalizeApiBase(`${window.location.origin}${configured}`);
    }
    return normalizeApiBase(configured);
  }

  return normalizeApiBase(
    process.env.API_INTERNAL_URL ?? configured ?? "http://127.0.0.1/api/v1",
  );
}

/**
 * Browser-facing site origin for absolute URLs (emails, OG, etc.).
 * Never derived from API_INTERNAL_URL (Docker hostname `api` is not reachable in the browser).
 */
export function resolvePublicBaseUrl(): string {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (site) return normalizeApiBase(site);

  const configured = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

  if (typeof window !== "undefined") {
    if (!configured || configured.startsWith("/")) {
      return window.location.origin;
    }
    return resolveApiBase().replace(/\/api\/v1\/?$/i, "");
  }

  if (configured?.startsWith("/")) {
    return "";
  }

  if (configured && !/api:8000/i.test(configured)) {
    return normalizeApiBase(configured).replace(/\/api\/v1\/?$/i, "");
  }

  return "";
}
