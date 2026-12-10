import { NextResponse, type NextRequest } from "next/server";
import { LANG_COOKIE, isLocale, negotiateLocale } from "@/i18n/config";

/**
 * Every page lives under /es, /en or /zh. Requests without a language
 * (for example "/") are sent to the language the visitor picked before,
 * or else to the best match for their browser language.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLocale(pathname.split("/")[1])) return NextResponse.next();

  const saved = request.cookies.get(LANG_COOKIE)?.value;
  const locale = isLocale(saved)
    ? saved
    : negotiateLocale(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  // Skip Next.js internals and files such as /favicon.svg or /robots.txt.
  matcher: ["/((?!_next/|.*\\.[^/]+$).*)"],
};
