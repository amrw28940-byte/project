import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { COUNTRY_COOKIE, LOCALE_COOKIE, resolveLocale } from "./i18n/geo";

const intl = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const country = request.headers.get("x-vercel-ip-country");

  let response: NextResponse;

  const first = pathname.split("/")[1] ?? "";
  if (first !== first.toLowerCase() && (routing.locales as readonly string[]).includes(first.toLowerCase())) {
    const url = request.nextUrl.clone();
    url.pathname = `/${first.toLowerCase()}${pathname.slice(first.length + 1)}`;
    return NextResponse.redirect(url, 308);
  }

  // The audit tool exists in Arabic only. A guessed /en/audit (or any other locale)
  // goes to the one real URL instead of a 404.
  const auditMatch = /^\/([a-z]{2})\/audit\/?$/.exec(pathname);
  if (auditMatch && auditMatch[1] !== "ar" && (routing.locales as readonly string[]).includes(auditMatch[1])) {
    const url = request.nextUrl.clone();
    url.pathname = "/ar/audit";
    return NextResponse.redirect(url, 301);
  }

  if (pathname === "/") {
    const locale = resolveLocale({
      cookie: request.cookies.get(LOCALE_COOKIE)?.value,
      country,
      acceptLanguage: request.headers.get("accept-language"),
    });
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    response = NextResponse.redirect(url, 302);
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("Vary", "Cookie, Accept-Language");
  } else {
    response = intl(request);
  }

  if (country && request.cookies.get(COUNTRY_COOKIE)?.value !== country) {
    response.cookies.set(COUNTRY_COOKIE, country, { path: "/", maxAge: 60 * 60 * 24, sameSite: "lax" });
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|studio|opengraph-image|icon|apple-icon|.*\\..*).*)"],
};
