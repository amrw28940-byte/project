import { DEFAULT_LOCALE, LOCALES, type Locale } from "./routing";

const COUNTRY_LOCALE: Record<string, Locale> = {
  SA: "ar", AE: "ar", KW: "ar", QA: "ar", BH: "ar", OM: "ar", EG: "ar", JO: "ar",
  IQ: "ar", LB: "ar", PS: "ar", SY: "ar", LY: "ar", SD: "ar", YE: "ar",
  US: "en", GB: "en", CA: "en", AU: "en", NZ: "en", IE: "en", IN: "en",
  FR: "fr", BE: "fr", LU: "fr", MC: "fr", MA: "fr", DZ: "fr", TN: "fr", SN: "fr", CI: "fr",
  DE: "de", AT: "de", CH: "de", LI: "de",
  ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es", VE: "es", EC: "es", GT: "es",
  CU: "es", BO: "es", DO: "es", HN: "es", PY: "es", SV: "es", NI: "es", CR: "es", PA: "es", UY: "es", PR: "es",
  IT: "it", SM: "it",
  RU: "ru", BY: "ru", KZ: "ru", KG: "ru",
};

const BROWSER_DECIDES: Record<string, readonly Locale[]> = {
  MA: ["fr", "ar"],
  DZ: ["fr", "ar"],
  TN: ["fr", "ar"],
  CH: ["de", "fr", "it"],
  CA: ["en", "fr"],
};

export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.trim().toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter((x) => x.lang && x.lang !== "*" && x.q > 0)
    .sort((a, b) => b.q - a.q)
    .map((x) => x.lang);
}

const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

export function localeForCountry(country: string | null | undefined, acceptLanguage?: string | null): Locale | null {
  const cc = country?.toUpperCase();
  if (!cc) return null;
  const browser = parseAcceptLanguage(acceptLanguage);
  const choices = BROWSER_DECIDES[cc];
  if (choices) {
    return (browser.find((l) => (choices as readonly string[]).includes(l)) as Locale | undefined) ?? choices[0];
  }
  return COUNTRY_LOCALE[cc] ?? null;
}

export function resolveLocale(input: {
  cookie?: string | null;
  country?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  if (input.cookie && isLocale(input.cookie)) return input.cookie;

  const byCountry = localeForCountry(input.country, input.acceptLanguage);
  if (byCountry) return byCountry;

  if (input.country) return DEFAULT_LOCALE;

  const browser = parseAcceptLanguage(input.acceptLanguage).find(isLocale);
  return browser ?? DEFAULT_LOCALE;
}

const BOT_RE =
  /bot|crawl|spider|slurp|bingpreview|mediapartners|adsbot|yandex|baidu|duckduck|facebookexternalhit|embedly|quora link preview|whatsapp|telegrambot|applebot|petalbot|semrush|ahrefs|mj12|dotbot|lighthouse|pagespeed|gtmetrix|headlesschrome/i;

export function isBot(userAgent: string | null | undefined) {
  return !userAgent || BOT_RE.test(userAgent);
}

export const LOCALE_COOKIE = "NEXT_LOCALE";
export const COUNTRY_COOKIE = "geo_country";
