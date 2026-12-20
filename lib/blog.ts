import { client } from "@/sanity/lib/client";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/i18n/routing";

export const LANG_FILTER = `(($lang == "ar" && (!defined(language) || language == "ar")) || language == $lang)`;
export const PUBLISHED = `!(_id in path("drafts.**"))`;

export const POST_DATE = "coalesce(publishedAt, _createdAt)";
export const DATE_FIELD = `"publishedAt": ${POST_DATE}`;
export const CATEGORY_FIELD = `"category": select(
  defined(category._ref) => select(
    category->slug.current == "seo" => "تحسين محركات البحث (SEO)",
    category->slug.current in ["nextjs", "next-js"] => "تطوير مواقع Next.js",
    category->slug.current == "wordpress" => "تطوير ووردبريس",
    category->slug.current == "shopify" => "متاجر شوبيفاي",
    category->slug.current in ["landing-pages", "cro"] => "صفحات الهبوط CRO",
    category->slug.current in ["ai", "artificial-intelligence"] => "الذكاء الاصطناعي",
    category->title
  ),
  category
)`;

export const DATE_LOCALE: Record<Locale, string> = {
  ar: "ar-EG",
  en: "en-US",
  fr: "fr-FR",
  de: "de-DE",
  es: "es-ES",
  it: "it-IT",
  ru: "ru-RU",
};

export const formatDate = (date: string, locale: Locale) =>
  new Date(date).toLocaleDateString(DATE_LOCALE[locale], { year: "numeric", month: "long", day: "numeric" });

export const postPath = (locale: Locale, slug: string) => `/${locale}/blog/${slug}`;

export type PostTranslation = { language: Locale; slug: string; youtubeId?: string | null };

export const TRANSLATIONS_PROJECTION = `"translations": *[_type == "translation.metadata" && references(^._id)][0].translations[]{
  "language": coalesce(value->language, language),
  "slug": value->slug.current,
  "youtubeId": value->youtubeId
}[defined(slug)]`;

export const youtubeIdFrom = (value?: string | null): string | undefined => {
  const raw = (value ?? "").trim();
  if (!raw) return undefined;
  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
  const match = raw.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : undefined;
};

export async function blogLocales(): Promise<Locale[]> {
  try {
    const langs = await client.fetch<(string | null)[]>(
      `array::unique(*[_type == "post" && defined(slug.current) && ${PUBLISHED}].language)`,
      {},
      { next: { revalidate: 21600 } }
    );
    const set = new Set(langs.map((l) => l ?? "ar"));
    return LOCALES.filter((l) => set.has(l));
  } catch {
    return ["ar"];
  }
}

export function categoryLabel(value: unknown, categories: Record<string, { value: string; label: string }>) {
  if (typeof value !== "string" || !value) return undefined;
  return Object.values(categories).find((c) => c.value === value)?.label ?? value;
}

export function postAlternates(locale: Locale, slug: string, translations?: PostTranslation[] | null) {
  const versions = new Map<string, string>([[locale, slug]]);
  for (const t of translations ?? []) if (t.language && t.slug && (LOCALES as readonly string[]).includes(t.language)) versions.set(t.language, t.slug);
  // x-default tells Google which version to serve when no language matches. Mirror the
  // sitemap route: it points at the default locale's version, falling back to this slug.
  const languages =
    versions.size > 1
      ? {
          ...Object.fromEntries([...versions].map(([l, s]) => [l, postPath(l as Locale, encodeURIComponent(s))])),
          "x-default": postPath(DEFAULT_LOCALE, encodeURIComponent(versions.get(DEFAULT_LOCALE) ?? slug)),
        }
      : undefined;
  return { canonical: postPath(locale, encodeURIComponent(slug)), languages, versions };
}
