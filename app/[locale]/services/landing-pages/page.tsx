import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { contentMetadata, contentStaticParams, serviceJsonLd } from "@/lib/content-page";
import { loadPageContent } from "@/lib/page-content";
import LandingPagesServiceClient from "./LandingPagesServiceClient";

const PAGE = "landing-pages";
const HREF = "/services/landing-pages";

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(HREF);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/landing-pages">): Promise<Metadata> {
  return contentMetadata(PAGE, HREF, (await params).locale as Locale);
}

export default async function Page({ params }: PageProps<"/[locale]/services/landing-pages">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [content, tn, th] = await Promise.all([loadPageContent(PAGE, locale), getTranslations("Nav"), getTranslations("Markets")]);
  return (
    <>
      <JsonLd data={serviceJsonLd(content, HREF, locale, tn("home"))} />
      <LandingPagesServiceClient
        c={content.t}
        faq={content.faq}
        contactHref={localizedPath(locale, "/contact")}
        chatgptAdsArticleHref={`/${locale}/blog/chatgpt-ads`}
        portraitAlt={content.meta.portraitAlt ?? th("imageAlt")}
      />
    </>
  );
}
