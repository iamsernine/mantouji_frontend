/** Legacy DB rows: http://localhost:8000/uploads/… or http://api:8000/uploads/… → /uploads/… */
function uploadPath(url: string): string | null {
  if (url.startsWith("/uploads/")) return url;
  const marker = "/uploads/";
  const idx = url.indexOf(marker);
  return idx >= 0 ? url.slice(idx) : null;
}

/**
 * Browser-reachable media URL. Uploads are always same-origin paths (/uploads/…)
 * so nginx can proxy them — never use Docker-internal hosts (api:8000) from SSR.
 */
export function resolveMediaUrl(url: string | null | undefined): string {
  if (!url?.trim()) return "";

  const path = uploadPath(url);
  if (path) return path;

  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  if (url.startsWith("/")) return url;

  // Bare filename stored without directory (legacy rows)
  return `/uploads/${url.replace(/^\/+/, "")}`;
}

/** Next image optimizer cannot fetch /uploads (nginx → API) or Docker-internal hosts. */
export function shouldBypassImageOptimizer(src: string): boolean {
  if (!src) return true;
  if (src.startsWith("blob:")) return true;
  if (src.startsWith("/uploads/")) return true;
  if (src.includes("api:8000") || src.includes("localhost:8000")) return true;
  if (src.startsWith("/")) return false;
  return src.startsWith("http://") || src.startsWith("https://");
}
