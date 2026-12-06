export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://amrsalm.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Amr Salem Studio";

export const SITE_LOCALE = "ar_SA";

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

const BRAND_SUFFIX =
  /\s*[|\-–—]\s*(?:استوديو\s+)?(?:م\.\s*)?عمرو\s+(?:سالم|محمد\s+السيد)(?:\s+الرقمي)?\s*$|\s*[|\-–—]\s*Amr Salem(?: Digital)?(?: Studio)?\s*$/i;

export function stripBrandSuffix(title: string): string {
  let t = title.trim();
  while (BRAND_SUFFIX.test(t)) t = t.replace(BRAND_SUFFIX, "").trim();
  return t;
}

export const VERIFICATION = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
  ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION } : {}),
};
