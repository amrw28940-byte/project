import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { absoluteUrl } from "@/lib/site";
import { AVAILABLE, DEFAULT_LOCALE, type StaticPathname as AppPathname } from "@/i18n/routing";
import { localizedPath } from "@/i18n/seo";
import { POST_DATE, PUBLISHED, blogLocales } from "@/lib/blog";
import type { Locale } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { MARKETS, type Market } from "@/content/markets";
import { CITIES, type City } from "@/content/cities";
import { AREAS, areaPath } from "@/content/areas";

export const revalidate = 3600;

/*
 * lastmod is only emitted where we know the page's real last content change: blog
 * posts, from Sanity's _updatedAt. Every other entry deliberately omits it.
 *
 * It used to carry a single hardcoded date (PAGES_UPDATED) for every static and
 * market URL, which said "all 478 pages changed today" on every deploy. A lastmod
 * Google learns to disbelieve is worse than no lastmod at all, and it invites a
 * full recrawl on every build. If a page type later gets a real per-page date,
 * add it back for that type only.
 */

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

const STATIC_ROUTES: { path: AppPathname; priority: number; changeFrequency: Freq }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "daily" },
  { path: "/case-studies/the-light-house-hurghada", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/audit", priority: 0.7, changeFrequency: "monthly" },

  { path: "/services/nextjs", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/seo", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/shopify", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/wordpress", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/landing-pages", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/ai-video", priority: 0.8, changeFrequency: "monthly" },

  { path: "/web-design-company-saudi-arabia", priority: 0.9, changeFrequency: "monthly" },
  { path: "/web-design-company-riyadh", priority: 0.8, changeFrequency: "monthly" },
  { path: "/web-design-company-jeddah", priority: 0.8, changeFrequency: "monthly" },
  { path: "/web-design-company-kuwait", priority: 0.9, changeFrequency: "monthly" },
  { path: "/web-design-company-uae", priority: 0.9, changeFrequency: "monthly" },
  { path: "/web-design-company-dubai", priority: 0.8, changeFrequency: "monthly" },
  { path: "/web-design-company-sharjah", priority: 0.8, changeFrequency: "monthly" },
  { path: "/web-design-company-egypt", priority: 0.9, changeFrequency: "monthly" },
  { path: "/web-design-company-cairo", priority: 0.8, changeFrequency: "monthly" },
  { path: "/web-design-company-alexandria", priority: 0.8, changeFrequency: "monthly" },

  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/legal", priority: 0.2, changeFrequency: "yearly" },
];

type PostEntry = { slug: string; language: Locale; updatedAt: string; translations?: { language: Locale; slug: string }[] };

async function getPosts(): Promise<PostEntry[]> {
  try {
    return await client.fetch<PostEntry[]>(
      `*[_type == "post" && defined(slug.current) && ${PUBLISHED}] | order(${POST_DATE} desc) {
        "slug": slug.current,
        "language": coalesce(language, "ar"),
        "updatedAt": _updatedAt,
        "translations": *[_type == "translation.metadata" && references(^._id)][0].translations[]{
          "language": coalesce(value->language, language),
          "slug": value->slug.current
        }[defined(slug)]
      }`
    );
  } catch (error) {
    console.error("sitemap: failed to fetch posts", error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, blogLangs] = await Promise.all([getPosts(), blogLocales()]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.flatMap((r) => {
    const locales = r.path === "/blog" ? blogLangs : AVAILABLE[r.path];
    const languages =
      locales.length > 1
        ? {
            ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(localizedPath(l, r.path))])),
            "x-default": absoluteUrl(localizedPath(DEFAULT_LOCALE, r.path)),
          }
        : undefined;
    return locales.map((l) => ({
      url: absoluteUrl(localizedPath(l, r.path)),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      ...(languages ? { alternates: { languages } } : {}),
    }));
  });

  const postUrl = (l: string, slug: string) => absoluteUrl(`/${l}/blog/${encodeURIComponent(slug)}`);
  const postEntries: MetadataRoute.Sitemap = posts.map((p) => {
    const versions = new Map<string, string>([[p.language, p.slug]]);
    for (const t of p.translations ?? []) if (t.language && t.slug) versions.set(t.language, t.slug);
    return {
      url: postUrl(p.language, p.slug),
      lastModified: p.updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
      ...(versions.size > 1
        ? {
            alternates: {
              languages: {
                ...Object.fromEntries([...versions].map(([l, s]) => [l, postUrl(l, s)])),
                "x-default": postUrl(DEFAULT_LOCALE, versions.get(DEFAULT_LOCALE) ?? p.slug),
              },
            },
          }
        : {}),
    };
  });

  const marketUrl = (m: Market | City) =>
    absoluteUrl(getPathname({ locale: m.locale, href: { pathname: "/markets/[market]", params: { market: m.slug } } }));
  const marketEntries: MetadataRoute.Sitemap = MARKETS.map((m) => {
    const siblings = MARKETS.filter((x) => x.locale === m.locale);
    return {
      url: marketUrl(m),
      changeFrequency: "monthly",
      priority: 0.9,
      ...(siblings.length > 1
        ? {
            alternates: {
              languages: {
                ...Object.fromEntries(siblings.map((x) => [x.hreflang, marketUrl(x)])),
                "x-default": marketUrl(siblings[0]),
              },
            },
          }
        : {}),
    };
  });

  const cityEntries: MetadataRoute.Sitemap = CITIES.map((c) => ({
    url: marketUrl(c),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const areaEntries: MetadataRoute.Sitemap = AREAS.map((a) => ({
    url: absoluteUrl(areaPath(a)),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...marketEntries, ...cityEntries, ...areaEntries, ...postEntries];
}
