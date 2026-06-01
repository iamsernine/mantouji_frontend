import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { PROTECTED_ROUTE_PREFIXES } from "@/lib/routes";

/**
 * Auth gate only. Locale is resolved in src/i18n/request.ts (cookie), without URL
 * prefixes — see localePrefix: "never" in src/i18n/routing.ts. Do not use
 * createIntlMiddleware here: it rewrites to /fr internally, but routes live at /,
 * /produits, etc. (no app/[locale] segment), which causes 404s in production.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const hasSession =
    request.cookies.get("mantouji_auth")?.value === "1" ||
    request.headers.get("x-mantouji-auth") === "1";

  if (!hasSession) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
