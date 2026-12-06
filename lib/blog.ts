import { client } from "@/sanity/lib/client";
import { LOCALES, type Locale } from "@/i18n/routing";

export const LANG_FILTER = `(($lang == "ar" && (!defined(language) || language == "ar")) || language == $lang)`;
export const PUBLISHED = `!(_id in path("drafts.**"))`;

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

export type PostTranslation = { language: Locale; slug: string };

export const TRANSLATIONS_PROJECTION = `"translations": *[_type == "translation.metadata" && references(^._id)][0].translations[]{
  "language": coalesce(value->language, language),
  "slug": value->slug.current
}[defined(slug)]`;

export async function blogLocales(): Promise<Locale[]> {
  try {
    const langs = await client.fetch<(string | null)[]>(
      `array::unique(*[_type == "post" && defined(slug.current) && ${PUBLISHED}].language)`,
      {},
      { next: { revalidate: 3600 } }
    );
    const set = new Set(langs.map((l) => l ?? "ar"));
    return LOCALES.filter((l) => set.has(l));
  } catch {
    return ["ar"];
  }
}

export function categoryLabel(value: string | undefined, categories: Record<string, { value: string; label: string }>) {
  if (!value) return value;
  return Object.values(categories).find((c) => c.value === value)?.label ?? value;
}

export function postAlternates(locale: Locale, slug: string, translations?: PostTranslation[] | null) {
  const versions = new Map<string, string>([[locale, slug]]);
  for (const t of translations ?? []) if (t.language && t.slug && (LOCALES as readonly string[]).includes(t.language)) versions.set(t.language, t.slug);
  const languages =
    versions.size > 1 ? Object.fromEntries([...versions].map(([l, s]) => [l, postPath(l as Locale, encodeURIComponent(s))])) : undefined;
  return { canonical: postPath(locale, encodeURIComponent(slug)), languages, versions };
}
