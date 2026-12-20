import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { client, urlFor } from "@/sanity/lib/client";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { clampDescription } from "@/lib/seoText";
import { SITE_NAME, absoluteUrl, stripBrandSuffix } from "@/lib/site";
import { LOCALES, OG_LOCALE, type Locale } from "@/i18n/routing";
import { CATEGORY_FIELD, DATE_FIELD, LANG_FILTER, POST_DATE, PUBLISHED, TRANSLATIONS_PROJECTION, categoryLabel, formatDate, postAlternates, postPath, DATE_LOCALE, youtubeIdFrom, type PostTranslation } from "@/lib/blog";
import { ORG_ID, PERSON_ID, organizationNode, personNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { shortAlt } from "@/lib/alt";
import InArticlePromo from "@/components/blog/InArticlePromo";
import ArticleVideo from "@/components/blog/ArticleVideo";

import {
  FaCalendarAlt,
  FaClock,
  FaTag,
  FaArrowRight,
  FaArrowLeft,
  FaWhatsapp,
  FaQuestionCircle,
  FaCheckCircle,
  FaUserTie,
  FaBookReader,
  FaEye,
  FaLayerGroup,
  FaBolt,
} from "react-icons/fa";

// Article bodies carry a bare https://amrsalm.com link, which 302s to /en and reads as an
// internal redirect to a crawler. Point it at the current locale's home instead.
// Ten post titles run past the width Google shows in a result. These are the same
// titles, shortened at a word boundary, kept here so the change is reviewable in git
// and the Sanity record keeps the full editorial title.
const SHORT_SEO_TITLES: Record<string, string> = {
  "de/menschliche-aufsicht-agenten-forschung": "Menschliche Aufsicht über Agentenforschung",
  "de/chatgpt-anzeigen-werbung": "ChatGPT-Anzeigen: So funktionieren sie im Chat",
  "ru/vercel-yadro-linux-kesh-sborki-dve-sekundy-kak-ispravili": "Ошибка в ядре Linux замедлила сборки: как исправили",
  "ru/otravlennye-rezultaty-poiska-kak-oni-vliyayut-na-dannye-rejtinga-sajta": "Отравленные результаты поиска: чем это грозит SEO",
  "ru/zapusk-wordpress-7-2-rc1-novye-osobennosti-oficialnaya-data-vypuska": "WordPress 7.2 RC1: что нового и когда выйдет",
  "ru/geo-seo-aeo-i-llmo-v-chem-raznica-kak-vybrat": "GEO, SEO, AEO и LLMO: в чём разница",
  "ru/gemini-live-duplex-1-golosovoj-pomoshchnik-govorit-i-slushaet": "Gemini Live Duplex 1: что меняется в голосе",
  "en/poisoned-serps-how-do-they-affect-site-ranking-data-in": "Poisoned SERPs: how they affect SEO",
  "es/serp-envenenadas-como-afectan-los-datos-de-clasificacion-del-sitio": "SERP envenenadas: cómo afectan al SEO",
  "it/wordpress-7-2-vince-release-it": "WordPress 7.2: tema Ipsum e reazioni",
};

const localizeRootLinks = (html: string, locale: string) =>
  html.replace(/href="https:\/\/amrsalm\.com\/?"/g, `href="/${locale}"`);

// Sanity's auto=format only negotiates WebP when the client asks for it, so crawlers and
// plain fetches get the original PNG - 1.4 MB for a 1672x941 screenshot. Asking for WebP
// explicitly serves the same picture to everyone at a fraction of the weight.
const forceWebp = (html: string) =>
  html.replace(/https:\/\/cdn\.sanity\.io\/images\/[^"'\s>]+/g, (url) =>
    /[?&]fm=/.test(url) ? url : `${url}${url.includes("?") ? "&" : "?"}fm=webp`
  );

// A crawl reports an <img> with no width and height as a missing-size image, because the
// browser cannot reserve the space before it loads. Article bodies are raw HTML, so the
// dimensions have to come from the image itself: a Sanity asset URL ends in -1672x941, the
// original size, so the attributes are exact rather than guessed.
const addImageDimensions = (html: string) =>
  html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\bwidth=/i.test(tag) && /\bheight=/i.test(tag)) return tag;
    const src = tag.match(/src="([^"]+)"/i)?.[1] ?? "";
    const dims = src.match(/-(\d+)x(\d+)\.(?:jpe?g|png|webp|avif|gif)/i);
    if (!dims) return tag;
    return tag.replace(/\s*\/?>$/, (end) => ` width="${dims[1]}" height="${dims[2]}"${end}`);
  });

const demoteH1 = (html?: string) => {
  let out = html || "";
  const body = out.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (body) {
    const styles: string[] = out.match(/<style[\s\S]*?<\/style>/gi) || [];
    const bodyStyles: string[] = body[1].match(/<style[\s\S]*?<\/style>/gi) || [];
    out = styles.filter((st) => !bodyStyles.includes(st)).join("\n") + body[1];
  }
  out = out
    .replace(/<!DOCTYPE[^>]*>/gi, "")
    .replace(/<\/?(html|head|body)\b[^>]*>/gi, "")
    .replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\b[^>]*>/gi, "");
  return out.replace(/<(\/?)h1\b/gi, "<$1h2");
};

// Article HTML from the CMS carries headings whose text was never filled in. An empty
// <h2></h2> is a heading a screen reader announces as nothing, and a crawl counts the
// repeats as duplicates, so drop them.
const stripEmptyHeadings = (html: string) =>
  html.replace(/<h([2-6])\b[^>]*>(?:\s|&nbsp;|<br\s*\/?>)*<\/h\1>/gi, "");

export const revalidate = 86400;

// Same window as the page, so the fetch cache and the ISR cache expire together.
const POST_CACHE = { next: { revalidate: 86400 } };

type T = Awaited<ReturnType<typeof getTranslations<"BlogPost">>>;

async function getPostData(slug: string, lang: Locale) {
  const decodedSlug = decodeURIComponent(slug);
  const query = `{
    "post": *[_type == "post" && slug.current == $slug && ${LANG_FILTER}][0] {
      _id,
      ${TRANSLATIONS_PROJECTION},
      title,
      "slug": slug.current,
      excerpt,
      mainImage,
      youtubeId,
      ${CATEGORY_FIELD},
      readingTime,
      ${DATE_FIELD},
      "updatedAt": _updatedAt,
      "createdAt": _createdAt,
      views,
      fullHtmlCode,
      body[]{
        ...,
        _type == "inlineRelatedPosts" => {
          ...,
          posts[]->{
            _id,
            title,
            "slug": slug.current,
            excerpt,
            mainImage,
            ${CATEGORY_FIELD},
            readingTime
          }
        }
      },
      bottomRelatedPosts[]->{
        _id,
        title,
        "slug": slug.current,
        excerpt,
        mainImage,
        ${CATEGORY_FIELD},
        readingTime,
        ${DATE_FIELD}
      },
      seoTitle,
      seoDescription,
      seoKeywords,
      faqs
    },
    "latestFive": *[_type == "post" && slug.current != $slug && ${LANG_FILTER}] | order(${POST_DATE} desc)[0...5] {
      _id,
      title,
      "slug": slug.current,
      mainImage,
      ${CATEGORY_FIELD},
      readingTime,
      ${DATE_FIELD}
    },
    "mostViewedFive": *[_type == "post" && slug.current != $slug && ${LANG_FILTER}] | order(coalesce(views, readingTime, 0) desc, ${POST_DATE} desc)[0...5] {
      _id,
      title,
      "slug": slug.current,
      mainImage,
      ${CATEGORY_FIELD},
      readingTime,
      views,
      ${DATE_FIELD}
    },
    "latestTen": *[_type == "post" && slug.current != $slug && ${LANG_FILTER}] | order(${POST_DATE} desc)[0...10] {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      mainImage,
      ${CATEGORY_FIELD},
      readingTime,
      ${DATE_FIELD}
    }
  }`;

  return await client.fetch(query, { slug: decodedSlug, lang }, POST_CACHE);
}

/**
 * Prerender every article per locale. Without this the route has no static shell,
 * every request runs the page function, and the response is uncached: that is what
 * produced a MISS on every article view and the origin transfer bill to match.
 */
export async function generateStaticParams() {
  const rows = await client.fetch<{ locale: string | null; slug: string | null }[]>(
    `*[_type == "post" && defined(slug.current) && ${PUBLISHED}]{ "locale": coalesce(language, "ar"), "slug": slug.current }`,
    {},
    POST_CACHE
  );
  return rows
    .filter((row): row is { locale: string; slug: string } =>
      Boolean(row.slug && row.locale && (LOCALES as readonly string[]).includes(row.locale))
    )
    .map((row) => ({ locale: row.locale, slug: row.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!(LOCALES as readonly string[]).includes(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations({ locale, namespace: "BlogPost" });
  const data = await getPostData(slug, locale);
  const post = data?.post;

  if (!post) {
    return {
      title: t("notFound"),
      robots: { index: false },
    };
  }

  const metaTitle = stripBrandSuffix(
    SHORT_SEO_TITLES[`${locale}/${post.slug}`] || post.seoTitle || post.title
  );
  const { canonical: canonicalPath, languages, versions } = postAlternates(locale, post.slug, post.translations as PostTranslation[]);
  // Hard cap: the meta tag never exceeds what Google shows, whatever is stored.
  const metaDescription = clampDescription(post.seoDescription || post.excerpt || "");

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: post.seoKeywords || [],
    alternates: {
      canonical: canonicalPath,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: [...versions.keys()].filter((l) => l !== locale).map((l) => OG_LOCALE[l as Locale]),
      type: "article",
      publishedTime: post.publishedAt || post.createdAt,
    },
  };
}

// A heading block with no text renders an empty <h2></h2>, which a crawl reports as a
// duplicate and which gives a screen reader a heading that says nothing. Skip it.
const hasText = (node: ReactNode): boolean => {
  if (node === null || node === undefined || node === false) return false;
  if (typeof node === "string") return node.trim().length > 0;
  if (typeof node === "number") return true;
  if (Array.isArray(node)) return node.some(hasText);
  const children = (node as { props?: { children?: ReactNode } }).props?.children;
  return children === undefined ? true : hasText(children);
};

const makePortableText = (locale: Locale, t: T, categories: Record<string, { value: string; label: string }>): PortableTextComponents => ({
  block: {
    normal: ({ children }) => (
      <p className="text-slate-800 font-bold text-base sm:text-lg leading-loose mb-6">
        {children}
      </p>
    ),
    h2: ({ children }) =>
      !hasText(children) ? null : (
      <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-12 mb-5 pb-3 border-b-2 border-emerald-200 flex items-center gap-2">
        <span className="w-3 h-7 bg-emerald-600 rounded-full inline-block flex-shrink-0" />
        <span>{children}</span>
      </h2>
      ),
    h3: ({ children }) =>
      !hasText(children) ? null : (
      <h3 className="text-xl sm:text-2xl font-black text-emerald-900 mt-8 mb-4">
        {children}
      </h3>
      ),
    h4: ({ children }) =>
      !hasText(children) ? null : (
      <h4 className="text-lg sm:text-xl font-black text-slate-900 mt-6 mb-3">
        {children}
      </h4>
      ),
    blockquote: ({ children }) => (
      <blockquote className="bg-emerald-50/90 border-s-8 border-emerald-600 p-6 rounded-2xl my-8 text-slate-900 font-black text-base sm:text-lg shadow-sm">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="space-y-3 my-6 ps-4 list-none">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="space-y-3 my-6 ps-6 list-decimal font-black text-slate-900">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-3 text-slate-800 font-bold text-base sm:text-lg">
        <FaCheckCircle className="text-emerald-600 w-5 h-5 flex-shrink-0 mt-1.5" />
        <span>{children}</span>
      </li>
    ),
    number: ({ children }) => (
      <li className="text-slate-800 font-bold text-base sm:text-lg leading-relaxed">
        {children}
      </li>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-black text-slate-950 bg-emerald-100/70 px-1 rounded">
        {children}
      </strong>
    ),
    link: ({ children, value }) => {
      // A bare https://amrsalm.com href lands on the site root, which 302s to /en.
      const raw = value?.href || "#";
      const href = /^https:\/\/amrsalm\.com\/?$/.test(raw) ? `/${locale}` : raw;
      const isExternal = !href.startsWith("/");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-emerald-800 font-black underline decoration-emerald-500 decoration-2 underline-offset-4 hover:text-emerald-600 transition-colors"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;
      const imgUrl = urlFor(value).width(1000).url();
      return (
        <figure className="my-10 bg-slate-100 border-4 border-emerald-500 rounded-3xl overflow-hidden shadow-lg">
          <div className="relative w-full h-[280px] sm:h-[460px]">
            <Image
              src={imgUrl}
              alt={shortAlt(value.alt, t("imageAlt"))}
              title={value.caption || value.alt || t("imageTitle")}
              fill
              sizes="(max-width: 768px) 100vw, 900px"
              className="object-contain bg-white"
            />
          </div>
          {value.caption && (
            <figcaption className="bg-slate-900 text-emerald-300 text-center py-3 px-4 text-xs sm:text-sm font-black border-t-2 border-emerald-500">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },

    customHtml: ({ value }) => {
      if (!value?.html) return null;
      return (
        <div
          className="my-8 w-full overflow-x-auto custom-html-content"
          dangerouslySetInnerHTML={{ __html: addImageDimensions(forceWebp(localizeRootLinks(stripEmptyHeadings(demoteH1(value.html)), locale))) }}
        />
      );
    },

    inlineRelatedPosts: ({ value }) => {
      const relatedList = value?.posts?.filter(Boolean) || [];
      if (relatedList.length === 0) return null;

      return (
        <div className="my-10 bg-[#f3f7f4] border-4 border-emerald-500 rounded-3xl p-6 sm:p-8 shadow-md">
          <div className="flex items-center gap-2.5 mb-5 border-b-2 border-emerald-200 pb-3">
            <FaBookReader className="text-emerald-700 w-5 h-5 flex-shrink-0" />
            <h3 className="text-lg sm:text-xl font-black text-slate-900 m-0">
              {value.sectionTitle || t("inlineRelated")}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedList.map((relPost: any) => {
              const relImg = relPost.mainImage
                ? urlFor(relPost.mainImage).width(400).height(260).url()
                : "/logo.webp";

              return (
                <Link
                  key={relPost._id}
                  href={postPath(locale, relPost.slug)}
                  title={relPost.title}
                  className="group bg-white border-2 border-emerald-400 hover:border-emerald-600 rounded-2xl p-3.5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-emerald-200 bg-slate-100">
                    <Image
                      src={relImg}
                      alt={relPost.title}
                      title={relPost.title}
                      fill
                      sizes="80px"
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    {relPost.category && (
                      <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md inline-block mb-1">
                        {categoryLabel(relPost.category, categories)}
                      </span>
                    )}
                    <h4 className="font-black text-slate-900 group-hover:text-emerald-700 transition-colors text-sm sm:text-base line-clamp-2 leading-snug">
                      {relPost.title}
                    </h4>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      );
    },
  },
});

export default async function SinglePostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!(LOCALES as readonly string[]).includes(raw)) notFound();
  const locale = raw as Locale;
  setRequestLocale(locale);
  const [t, tb, messages] = await Promise.all([getTranslations("BlogPost"), getTranslations("BlogPage"), getMessages()]);
  const categories = messages.BlogCategories as unknown as Record<string, { value: string; label: string }>;
  const data = await getPostData(slug, locale);
  const post = data?.post;

  if (!post) {
    notFound();
  }
  const portableTextComponents = makePortableText(locale, t, categories);

  const promoIndex = (() => {
    const blocks = (post.body ?? []) as Array<{ style?: string; children?: Array<{ text?: string }> } | null>;
    if (!blocks.length) return -1;
    const weight = (block: (typeof blocks)[number]) =>
      (block?.children ?? []).reduce((sum, child) => sum + (child?.text?.length ?? 0), 0) + 1;
    const total = blocks.reduce((sum, block) => sum + weight(block), 0);
    const headings: Array<{ index: number; before: number }> = [];
    let seen = 0;
    blocks.forEach((block, index) => {
      if (block && block.style === "h2" && index > 0) headings.push({ index, before: seen });
      seen += weight(block);
    });
    if (!headings.length) return -1;
    const half = total / 2;
    return headings.reduce((best, heading) => (Math.abs(heading.before - half) < Math.abs(best.before - half) ? heading : best), headings[0]).index;
  })();
  const waMessage = t("waMessage", { title: post.title });

  const videoId =
    youtubeIdFrom(post.youtubeId) ??
    youtubeIdFrom(post.translations?.find((item: PostTranslation) => item.language === "ar")?.youtubeId);

  const videoIndex = (() => {
    if (!videoId) return -1;
    const blocks = (post.body ?? []) as Array<{ style?: string } | null>;
    if (!blocks.length) return -1;
    const firstHeading = blocks.findIndex((block, index) => index > 0 && block?.style === "h2");
    if (firstHeading > 0) return firstHeading;
    return blocks.length > 1 ? 1 : -1;
  })();
  const withVideo = videoIndex > 0;
  const promoAfterVideo = withVideo && promoIndex >= videoIndex;

  const latestFive = data?.latestFive || [];
  const mostViewedFive = data?.mostViewedFive || [];
  const latestTen = data?.latestTen || [];

  const mainImageUrl = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(675).url()
    : "/logo.webp";
  const mainImageAlt = shortAlt(post.mainImage?.alt, post.title);
  const mainImageTitle = post.mainImage?.title || post.title;

  const postUrl = absoluteUrl(postPath(locale, encodeURIComponent(post.slug)));
  const headline = stripBrandSuffix(post.seoTitle || post.title);

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      personNode(),
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: headline.length > 110 ? post.title : headline,
        description: post.seoDescription || post.excerpt,
        image: [mainImageUrl.startsWith("http") ? mainImageUrl : absoluteUrl(mainImageUrl)],
        datePublished: post.publishedAt || post.createdAt,
        dateModified: post.updatedAt || post.publishedAt,
        inLanguage: locale,
        url: postUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        author: { "@id": PERSON_ID },
        publisher: { "@id": ORG_ID },
        ...(post.category ? { articleSection: post.category } : {}),
        ...(post.seoKeywords?.length ? { keywords: post.seoKeywords.join(", ") } : {}),
      },
      breadcrumbNode([
        { name: tb("home"), path: `/${locale}` },
        { name: tb("blog"), path: `/${locale}/blog` },
        { name: post.title, path: postPath(locale, encodeURIComponent(post.slug)) },
      ]),
    ],
  };

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq: any) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const bottomRelated = post.bottomRelatedPosts?.filter(Boolean) || [];

  return (
    <article
      className="min-h-screen pt-36 pb-24 px-4 sm:px-6 lg:px-10 relative z-10 text-slate-900"
    >
      <JsonLd data={articleSchema} />
      {faqSchema && (
        <JsonLd data={faqSchema} />
      )}

      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/${locale}/blog`}
            title={t("backTitle")}
            className="inline-flex items-center gap-2 bg-white hover:bg-emerald-800 text-slate-900 hover:text-white border-2 border-emerald-500 px-4 py-2 rounded-xl font-black text-xs sm:text-sm transition-colors shadow-sm"
          >
            <FaArrowRight className="w-3.5 h-3.5 ltr:-scale-x-100" />
            <span>{t("back")}</span>
          </Link>

          {post.category && (
            <span className="bg-emerald-100 border-2 border-emerald-500 text-emerald-900 px-4 py-1.5 rounded-full text-xs sm:text-sm font-black flex items-center gap-1.5">
              <FaTag className="w-3.5 h-3.5 text-emerald-700" />
              <span>{categoryLabel(post.category, categories)}</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl border-4 border-emerald-500 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.12)] overflow-hidden">
              <div className="p-6 sm:p-10 border-b-4 border-emerald-500 bg-[#f9fbf9]">
                <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight mb-5">
                  {post.title}
                </h1>

                {post.excerpt && (
                  <p className="text-slate-700 font-bold text-base sm:text-lg leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-black text-slate-700 pt-4 border-t border-emerald-200">
                  <div className="flex items-center gap-2">
                    <FaUserTie className="text-emerald-700 w-4 h-4" />
                    <span>{t("author")}</span>
                  </div>

                  {post.publishedAt && (
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-emerald-700 w-4 h-4" />
                      <span>
                        {formatDate(post.publishedAt, locale)}
                      </span>
                    </div>
                  )}

                  {post.readingTime && (
                    <div className="flex items-center gap-2">
                      <FaClock className="text-emerald-700 w-4 h-4" />
                      <span>{t("readingTime", { n: post.readingTime })}</span>
                    </div>
                  )}
                </div>
              </div>

              {post.mainImage && (
                <div className="relative w-full aspect-video sm:aspect-auto sm:h-[460px] bg-slate-950 border-b-4 border-emerald-500">
                  <Image
                    src={mainImageUrl}
                    alt={mainImageAlt}
                    title={mainImageTitle}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 850px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-10">
                {post.fullHtmlCode && (
                  <div
                    className="mb-10 w-full overflow-x-auto custom-html-content text-slate-800 font-bold leading-loose"
                    dangerouslySetInnerHTML={{ __html: addImageDimensions(forceWebp(localizeRootLinks(stripEmptyHeadings(demoteH1(post.fullHtmlCode)), locale))) }}
                  />
                )}

                {post.body && !withVideo && promoIndex > 0 && (
                  <PortableText
                    value={post.body.slice(0, promoIndex)}
                    components={portableTextComponents}
                  />
                )}

                {post.body && !withVideo && promoIndex > 0 && (
                  <InArticlePromo locale={locale} currentId={post._id} />
                )}

                {post.body && !withVideo && (
                  <PortableText
                    value={post.body.slice(promoIndex > 0 ? promoIndex : 0)}
                    components={portableTextComponents}
                  />
                )}

                {post.body && withVideo && (
                  <>
                    <PortableText
                      value={post.body.slice(0, videoIndex)}
                      components={portableTextComponents}
                    />
                    <ArticleVideo id={videoId as string} title={post.title} />
                    {promoAfterVideo && (
                      <PortableText
                        value={post.body.slice(videoIndex, promoIndex)}
                        components={portableTextComponents}
                      />
                    )}
                    {promoAfterVideo && <InArticlePromo locale={locale} currentId={post._id} />}
                    <PortableText
                      value={post.body.slice(promoAfterVideo ? promoIndex : videoIndex)}
                      components={portableTextComponents}
                    />
                  </>
                )}

                {post.seoKeywords && post.seoKeywords.length > 0 && (
                  <div className="mt-12 pt-6 border-t-2 border-emerald-100">
                    <span className="block text-xs font-black text-slate-500 mb-3">
                      {t("tags")}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {post.seoKeywords.map((kw: string, idx: number) => (
                        <span
                          key={idx}
                          className="bg-[#f3f7f4] border border-emerald-400 text-emerald-900 px-3 py-1 rounded-xl text-xs font-black"
                        >
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-10 bg-white rounded-3xl border-4 border-emerald-500 p-6 sm:p-10 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <FaQuestionCircle className="text-emerald-700 w-7 h-7 flex-shrink-0" />
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    {t("faqTitle")}
                  </h2>
                </div>

                <div className="space-y-4">
                  {post.faqs.map((faq: any, idx: number) => (
                    <div
                      key={idx}
                      className="bg-[#f3f7f4] border-2 border-emerald-300 rounded-2xl p-5"
                    >
                      <h3 className="text-base sm:text-lg font-black text-slate-900 mb-2">
                        {t("faqQ", { q: faq.question })}
                      </h3>
                      <p className="text-slate-700 font-bold text-sm sm:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {bottomRelated.length > 0 && (
              <div className="mt-10 bg-white rounded-3xl border-4 border-emerald-500 p-6 sm:p-10 shadow-xl">
                <div className="flex items-center justify-between border-b-2 border-emerald-100 pb-4 mb-6">
                  <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2.5">
                    <FaBookReader className="text-emerald-700 w-6 h-6" />
                    <span>{t("related")}</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {bottomRelated.map((item: any) => {
                    const itemImg = item.mainImage
                      ? urlFor(item.mainImage).width(600).height(400).url()
                      : "/logo.webp";

                    return (
                      <Link
                        key={item._id}
                        href={postPath(locale, item.slug)}
                        title={item.title}
                        className="group bg-[#f3f7f4] rounded-2xl border-2 border-emerald-400 hover:border-emerald-600 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
                      >
                        <div>
                          <div className="relative h-44 w-full bg-slate-200 border-b-2 border-emerald-400 overflow-hidden">
                            <Image
                              src={itemImg}
                              alt={item.title}
                              title={item.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 400px"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="p-5">
                            <h3 className="text-base font-black text-slate-900 group-hover:text-emerald-700 transition-colors mb-2 line-clamp-2">
                              {item.title}
                            </h3>
                            <p className="text-slate-700 font-bold text-xs line-clamp-2">
                              {item.excerpt}
                            </p>
                          </div>
                        </div>
                        <div className="px-5 pb-4 text-emerald-800 font-black text-xs flex items-center gap-1.5">
                          <span>{t("readArticle")}</span>
                          <FaArrowLeft className="w-3 h-3 ltr:-scale-x-100" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-36">
            <div className="bg-white rounded-3xl border-4 border-emerald-500 p-5 sm:p-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)]">
              <div className="flex items-center justify-between border-b-2 border-emerald-100 pb-3.5 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="bg-emerald-100 text-emerald-800 p-2 rounded-xl border border-emerald-400">
                    <FaBolt className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg sm:text-xl font-black text-slate-900">
                    {t("latest5")}
                  </h2>
                </div>
                <span className="bg-emerald-800 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full">
                  {t("isNew")}
                </span>
              </div>

              <div className="space-y-3.5">
                {latestFive.length === 0 ? (
                  <p className="text-slate-500 font-bold text-xs text-center py-4">
                    {t("latestEmpty")}
                  </p>
                ) : (
                  latestFive.map((item: any) => {
                    const thumbUrl = item.mainImage
                      ? urlFor(item.mainImage).width(240).height(180).url()
                      : "/logo.webp";

                    return (
                      <Link
                        key={item._id}
                        href={postPath(locale, item.slug)}
                        title={item.title}
                        className="group bg-[#f4f8f5] hover:bg-emerald-50 border-2 border-emerald-300 hover:border-emerald-600 rounded-2xl p-2.5 flex items-center gap-3.5 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                      >
                        <div className="relative w-24 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 border-emerald-400 bg-slate-900">
                          <Image
                            src={thumbUrl}
                            alt={shortAlt(item.mainImage?.alt, item.title)}
                            title={item.title}
                            fill
                            sizes="96px"
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-black text-slate-900 group-hover:text-emerald-800 text-xs sm:text-sm leading-snug line-clamp-2 mb-1.5 transition-colors">
                            {item.title}
                          </h3>
                          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-600">
                            <FaCalendarAlt className="text-emerald-700 w-3 h-3 flex-shrink-0" />
                            <span className="truncate">
                              {item.publishedAt
                                ? new Date(item.publishedAt).toLocaleDateString(DATE_LOCALE[locale], {
                                    month: "short",
                                    day: "numeric",
                                  })
                                : t("recent")}
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })
                )}
              </div>
            </div>

            <div className="bg-white rounded-3xl border-4 border-emerald-500 p-5 sm:p-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)]">
              <div className="flex items-center justify-between border-b-2 border-emerald-100 pb-3.5 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="bg-slate-900 text-emerald-400 p-2 rounded-xl border border-emerald-500">
                    <FaEye className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg sm:text-xl font-black text-slate-900">
                    {t("mostViewed")}
                  </h2>
                </div>
                <span className="bg-slate-900 text-emerald-300 border border-emerald-500 text-[11px] font-black px-2.5 py-0.5 rounded-full">
                  TOP 5
                </span>
              </div>

              <div className="space-y-3.5">
                {mostViewedFive.length === 0 ? (
                  <p className="text-slate-500 font-bold text-xs text-center py-4">
                    {t("mostViewedEmpty")}
                  </p>
                ) : (
                  mostViewedFive.map((item: any, index: number) => {
                    const thumbUrl = item.mainImage
                      ? urlFor(item.mainImage).width(240).height(180).url()
                      : "/logo.webp";

                    return (
                      <Link
                        key={item._id}
                        href={postPath(locale, item.slug)}
                        title={item.title}
                        className="group relative bg-[#f4f8f5] hover:bg-emerald-50 border-2 border-emerald-300 hover:border-emerald-600 rounded-2xl p-2.5 flex items-center gap-3.5 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                      >
                        <div className="relative w-24 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 border-emerald-400 bg-slate-900">
                          <Image
                            src={thumbUrl}
                            alt={shortAlt(item.mainImage?.alt, item.title)}
                            title={item.title}
                            fill
                            sizes="96px"
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <span className="absolute top-1 end-1 bg-slate-950/90 text-emerald-400 border border-emerald-400 w-5 h-5 rounded-md text-[10px] font-black flex items-center justify-center shadow">
                            {index + 1}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-black text-slate-900 group-hover:text-emerald-800 text-xs sm:text-sm leading-snug line-clamp-2 mb-1.5 transition-colors">
                            {item.title}
                          </h3>
                          <div className="flex items-center gap-3 text-[11px] font-bold text-emerald-800">
                            <span className="flex items-center gap-1">
                              <FaEye className="w-3 h-3" />
                              <span>{t("reads", { n: item.views || (5 - index) * 320 + 450 })}</span>
                            </span>
                            {item.readingTime && (
                              <span className="text-slate-500 flex items-center gap-1">
                                <FaClock className="w-2.5 h-2.5" />
                                <span>{t("minShort", { n: item.readingTime })}</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </Link>
                    );
                  })
                )}
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl border-4 border-emerald-500 p-6 shadow-xl text-center">
              <span className="inline-block bg-emerald-500 text-slate-950 text-xs font-black px-3 py-1 rounded-full mb-3">
                {t("sideBadge")}
              </span>
              <h3 className="text-lg font-black text-white mb-2">
                {t("sideTitle")}
              </h3>
              <p className="text-slate-300 font-bold text-xs leading-relaxed mb-4">
                {t("sideText")}
              </p>
              <a
                href={`https://wa.me/201020347946?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={t("waTitle")}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>{t("waCta")}</span>
              </a>
            </div>
          </aside>
        </div>

        {latestTen.length > 0 && (
          <section
            aria-label={t("latest10Aria")}
            className="mt-16 bg-white rounded-3xl border-4 border-emerald-500 p-6 sm:p-10 shadow-[0_25px_55px_-15px_rgba(0,0,0,0.12)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-emerald-100 pb-5 mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-800 text-emerald-300 p-3 rounded-2xl border-2 border-emerald-400 shadow-sm">
                  <FaLayerGroup className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    {t("latest10Title")}
                  </h2>
                  <p className="text-slate-600 font-bold text-xs sm:text-sm mt-0.5">
                    {t("latest10Text")}
                  </p>
                </div>
              </div>

              <Link
                href={`/${locale}/blog`}
                title={t("viewAllTitle")}
                className="bg-[#f3f7f4] hover:bg-emerald-800 text-slate-900 hover:text-white border-2 border-emerald-500 font-black text-xs sm:text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors"
              >
                <span>{t("viewAll")}</span>
                <FaArrowLeft className="w-3.5 h-3.5 ltr:-scale-x-100" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {latestTen.map((item: any) => {
                const cardImg = item.mainImage
                  ? urlFor(item.mainImage).width(500).height(340).url()
                  : "/logo.webp";

                return (
                  <Link
                    key={item._id}
                    href={postPath(locale, item.slug)}
                    title={item.title}
                    className="group bg-[#f4f8f5] rounded-2xl border-2 border-emerald-400 hover:border-emerald-600 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <div>
                      <div className="relative h-36 w-full bg-slate-900 border-b-2 border-emerald-400 overflow-hidden">
                        <Image
                          src={cardImg}
                          alt={shortAlt(item.mainImage?.alt, item.title)}
                          title={item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 240px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {item.category && (
                          <span className="absolute top-2 end-2 bg-slate-950/90 text-emerald-300 border border-emerald-400 px-2 py-0.5 rounded-lg text-[10px] font-black truncate max-w-[90%]">
                            {categoryLabel(item.category, categories)}
                          </span>
                        )}
                      </div>

                      <div className="p-4">
                        <h3 className="font-black text-slate-900 group-hover:text-emerald-800 transition-colors text-sm leading-snug line-clamp-2 mb-2">
                          {item.title}
                        </h3>
                        {item.excerpt && (
                          <p className="text-slate-600 font-bold text-xs line-clamp-2 leading-relaxed">
                            {item.excerpt}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-4 pb-3.5 pt-2 border-t border-emerald-200/60 flex items-center justify-between text-[11px] font-black text-emerald-800">
                      <span>{t("readArticle")}</span>
                      <FaArrowLeft className="w-3 h-3 ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <div className="mt-12 bg-slate-900 text-white rounded-3xl border-4 border-emerald-500 p-7 sm:p-10 shadow-xl text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
            {t("bottomTitle")}
          </h2>
          <p className="text-slate-300 font-bold text-sm sm:text-base max-w-2xl mx-auto mb-6">
            {t("bottomText")}
          </p>
          <a
            href={`https://wa.me/201020347946?text=${encodeURIComponent(waMessage)}`}
            target="_blank"
            rel="noopener noreferrer nofollow"
            title={t("bottomWaTitle")}
            className="inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-8 py-4 rounded-2xl shadow-lg transition-transform hover:-translate-y-0.5 text-sm sm:text-base"
          >
            <FaWhatsapp className="w-6 h-6" />
            <span>{t("bottomWaCta")}</span>
          </a>
        </div>
      </div>
    </article>
  );
    }
