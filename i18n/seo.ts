import type { Metadata } from "next";
import { getPathname } from "./navigation";
import { AVAILABLE, DEFAULT_LOCALE, OG_LOCALE, type AppPathname, type Locale } from "./routing";

type Href = Parameters<typeof getPathname>[0]["href"];

export function localizedPath(locale: Locale, href: Href): string {
  return getPathname({ locale, href });
}

export function i18nAlternates(
  locale: Locale,
  href: Href,
  available: readonly Locale[] = AVAILABLE[(typeof href === "string" ? href : href.pathname) as AppPathname] ?? [locale]
): Pick<Metadata, "alternates"> & { openGraph: NonNullable<Metadata["openGraph"]> } {
  const pathname = typeof href === "string" ? href : href.pathname;
  const canonical = localizedPath(locale, href);

  const languages: Record<string, string> = {};
  if (available.length > 1) {
    for (const l of available) languages[l] = localizedPath(l, href);
    // x-default tells Google which version to serve when no language matches.
    // It belongs on every multi-locale cluster, not only the homepage.
    languages["x-default"] = localizedPath(DEFAULT_LOCALE, href);
  }

  return {
    alternates: { canonical, ...(available.length > 1 ? { languages } : {}) },
    openGraph: {
      url: canonical,
      locale: OG_LOCALE[locale],
      alternateLocale: available.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
    },
  };
}
