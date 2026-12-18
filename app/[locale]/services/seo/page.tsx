import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { contentMetadata, contentStaticParams, serviceJsonLd } from "@/lib/content-page";
import { loadPageContent } from "@/lib/page-content";
import SeoServiceClient from "./SeoServiceClient";

const PAGE = "seo";
const HREF = "/services/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(HREF);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/seo">): Promise<Metadata> {
  return contentMetadata(PAGE, HREF, (await params).locale as Locale);
}

export default async function Page({ params }: PageProps<"/[locale]/services/seo">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [content, tn, th] = await Promise.all([loadPageContent(PAGE, locale), getTranslations("Nav"), getTranslations("Cta")]);
  return (
    <>
      <JsonLd data={serviceJsonLd(content, HREF, locale, tn("home"))} />
      <SeoServiceClient
        c={content.t}
        faq={content.faq}
        contactHref={localizedPath(locale, "/contact")}
        geoArticleHref={`/${locale}/blog/geo-vs-seo-aeo-llmo`}
        localSeoArticleHref={`/${locale}/blog/local-seo-google-maps-egypt`}
        jsArticleHref={`/${locale}/blog/nextjs-js-optimization`}
        portraitAlt={content.meta.portraitAlt ?? th("imageAlt")}
      />
    </>
  );
}
