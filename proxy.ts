import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { COUNTRY_COOKIE, LOCALE_COOKIE, isBot, resolveLocale } from "./i18n/geo";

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

  if (pathname === "/") {
    if (isBot(request.headers.get("user-agent"))) {
      response = NextResponse.next();
    } else {
      const locale = resolveLocale({
        cookie: request.cookies.get(LOCALE_COOKIE)?.value,
        country,
        acceptLanguage: request.headers.get("accept-language"),
      });
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}`;
      response = NextResponse.redirect(url, 302);
    }
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("Vary", "Cookie, Accept-Language, User-Agent");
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
