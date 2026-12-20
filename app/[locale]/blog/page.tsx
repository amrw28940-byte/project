import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { shortAlt } from "@/lib/alt";
import { client, urlFor } from "@/sanity/lib/client";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import { DEFAULT_LOCALE, LOCALES, OG_LOCALE, type Locale } from "@/i18n/routing";
import { CATEGORY_FIELD, DATE_FIELD, LANG_FILTER, POST_DATE, blogLocales, categoryLabel, formatDate, postPath } from "@/lib/blog";
import { ORG_ID, WEBSITE_ID, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import {
  FaCalendarAlt,
  FaClock,
  FaArrowLeft,
  FaTag,
  FaBookOpen,
  FaWhatsapp,
} from "react-icons/fa";

export const revalidate = 21600;

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "BlogPage" });
  const available = await blogLocales();
  const languages =
    available.length > 1
      ? { ...Object.fromEntries(available.map((l) => [l, `/${l}/blog`])), "x-default": `/${DEFAULT_LOCALE}/blog` }
      : undefined;
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `/${locale}/blog`,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title: t("metaTitle"),
      description: t("ogDescription"),
      url: `/${locale}/blog`,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: available.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      type: "website",
    },
  };
}

async function getPosts(lang: Locale) {
  try {
    const query = `*[_type == "post" && defined(slug.current) && ${LANG_FILTER}] | order(${POST_DATE} desc) {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      mainImage,
      ${CATEGORY_FIELD},
      readingTime,
      ${DATE_FIELD}
    }`;
    return await client.fetch(query, { lang }, { next: { revalidate: 21600 } });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

export default async function BlogPage({ params }: PageProps<"/[locale]/blog">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [posts, t, messages] = await Promise.all([getPosts(locale), getTranslations("BlogPage"), getMessages()]);
  const categories = messages.BlogCategories as unknown as Record<string, { value: string; label: string }>;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/${locale}/blog#webpage`,
        url: absoluteUrl(`/${locale}/blog`),
        name: t("metaTitle"),
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: (posts as { slug?: string; title?: string }[])
            .filter((p) => p.slug)
            .map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(postPath(locale, p.slug!)),
              name: p.title,
            })),
        },
      },
      breadcrumbNode([
        { name: t("home"), path: `/${locale}` },
        { name: t("blog"), path: `/${locale}/blog` },
      ]),
    ],
  };

  return (
    <section
      className="min-h-screen pt-36 pb-24 px-4 sm:px-8 md:px-16 relative z-10 text-slate-900"
    >
      <JsonLd data={jsonLd} />
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 border-2 border-emerald-500 text-emerald-900 px-4 py-1.5 rounded-full font-black text-xs sm:text-sm mb-4 shadow-sm">
            <FaBookOpen className="text-emerald-700 w-4 h-4" />
            <span>{t("badge")}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 mb-5 leading-tight">
            {t("h1Start")}{" "}
            <span className="text-emerald-700 underline decoration-emerald-400 decoration-4 underline-offset-8">
              {t("h1Highlight")}
            </span>
          </h1>

          <p className="text-slate-700 font-bold text-base sm:text-lg leading-relaxed">
            {t("lead")}
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white border-4 border-emerald-500 rounded-3xl p-10 sm:p-14 text-center max-w-2xl mx-auto shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3">
              {t("emptyTitle")}
            </h2>
            <p className="text-slate-700 font-bold mb-8 leading-relaxed">
              {t("emptyText")}
            </p>
            <Link
              href={locale === "ar" ? "/studio" : `/${locale}`}
              title={t("emptyCtaTitle")}
              className="inline-flex items-center gap-3 bg-emerald-800 hover:bg-emerald-900 text-white font-black px-8 py-4 rounded-2xl border-2 border-emerald-500 transition-all shadow-md"
            >
              <span>{t("emptyCta")}</span>
              <FaArrowLeft className="w-4 h-4 text-emerald-300 ltr:-scale-x-100" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <h2 className="sr-only">{t("title")}</h2>
            {posts.map((post: any) => {
              const imageUrl = post.mainImage
                ? urlFor(post.mainImage).width(800).height(500).url()
                : "/logo.webp";
              const imageAlt = shortAlt(post.mainImage?.alt, post.title);
              const imageTitle = post.mainImage?.title || post.title;

              return (
                <article
                  key={post._id}
                  className="bg-white rounded-3xl border-4 border-emerald-500 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300"
                >
                  <div>
                    <Link
                      href={postPath(locale, post.slug)}
                      title={post.title}
                      className="block relative h-60 w-full bg-slate-100 border-b-4 border-emerald-500 overflow-hidden"
                    >
                      <Image
                        src={imageUrl}
                        alt={imageAlt}
                        title={imageTitle}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {post.category && (
                        <span className="absolute top-3 end-3 bg-slate-900/95 text-emerald-300 border border-emerald-400 px-3 py-1 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-md">
                          <FaTag className="w-3 h-3" />
                          <span>{categoryLabel(post.category, categories)}</span>
                        </span>
                      )}
                    </Link>

                    <div className="p-6">
                      <div className="flex items-center gap-4 text-xs font-bold text-slate-600 mb-3">
                        {post.publishedAt && (
                          <span className="flex items-center gap-1.5">
                            <FaCalendarAlt className="text-emerald-700" />
                            {formatDate(post.publishedAt, locale)}
                          </span>
                        )}
                        {post.readingTime && (
                          <span className="flex items-center gap-1.5">
                            <FaClock className="text-emerald-700" />
                            <span>{t("minutes", { n: post.readingTime })}</span>
                          </span>
                        )}
                      </div>

                      <Link href={postPath(locale, post.slug)} title={post.title}>
                        <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors mb-3 leading-snug">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="text-slate-700 font-bold text-sm leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-emerald-100">
                    <Link
                      href={postPath(locale, post.slug)}
                      title={t("readTitle", { title: post.title })}
                      className="w-full bg-slate-900 hover:bg-emerald-800 text-white font-black text-xs sm:text-sm py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <span>{t("readFull")}</span>
                      <FaArrowLeft className="w-3.5 h-3.5 text-emerald-400 ltr:-scale-x-100" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-20 bg-slate-900 text-white border-4 border-emerald-500 rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">
              {t("ctaTitle")}
            </h2>
            <p className="text-slate-300 font-bold text-sm sm:text-base">
              {t("ctaText")}
            </p>
          </div>
          <a
            href="https://wa.me/201020347946"
            target="_blank"
            rel="noopener noreferrer nofollow"
            title={t("ctaButtonTitle")}
            className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-8 py-4 rounded-2xl flex items-center justify-center gap-2.5 whitespace-nowrap transition-transform hover:-translate-y-0.5 shadow-lg"
          >
            <FaWhatsapp className="w-6 h-6" />
            <span>{t("ctaButton")}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
