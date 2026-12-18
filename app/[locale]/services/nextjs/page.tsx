import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { contentMetadata, contentStaticParams, serviceJsonLd } from "@/lib/content-page";
import { loadPageContent } from "@/lib/page-content";
import NextjsServiceClient from "./NextjsServiceClient";
import FeaturedCaseStudy from "@/components/case-study/FeaturedCaseStudy";

const PAGE = "nextjs";
const HREF = "/services/nextjs";

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(HREF);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/nextjs">): Promise<Metadata> {
  return contentMetadata(PAGE, HREF, (await params).locale as Locale);
}

export default async function NextjsServicePage({ params }: PageProps<"/[locale]/services/nextjs">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [content, tn, th] = await Promise.all([loadPageContent(PAGE, locale), getTranslations("Nav"), getTranslations("Hero")]);
  return (
    <>
      <JsonLd data={serviceJsonLd(content, HREF, locale, tn("home"))} />
      <NextjsServiceClient
        c={content.t}
        faq={content.faq}
        contactHref={localizedPath(locale, "/contact")}
        jsArticleHref={`/${locale}/blog/nextjs-js-optimization`}
        releaseArticleHref={`/${locale}/blog/nextjs-16-5-build-speed-ar`}
        portraitAlt={content.meta.portraitAlt ?? th("portraitAlt")}
      />
      <FeaturedCaseStudy locale={locale} />
    </>
  );
}
