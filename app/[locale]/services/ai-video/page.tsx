import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { contentMetadata, contentStaticParams, serviceJsonLd } from "@/lib/content-page";
import { loadPageContent } from "@/lib/page-content";
import AiVideoServiceClient from "./AiVideoServiceClient";

const PAGE = "ai-video";
const HREF = "/services/ai-video";

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(HREF);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/ai-video">): Promise<Metadata> {
  return contentMetadata(PAGE, HREF, (await params).locale as Locale);
}

export default async function Page({ params }: PageProps<"/[locale]/services/ai-video">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [content, tn, th] = await Promise.all([loadPageContent(PAGE, locale), getTranslations("Nav"), getTranslations("Hero")]);
  return (
    <>
      <JsonLd data={serviceJsonLd(content, HREF, locale, tn("home"))} />
      <AiVideoServiceClient
        c={content.t}
        faq={content.faq}
        contactHref={localizedPath(locale, "/contact")}
        portraitAlt={content.meta.portraitAlt ?? th("portraitAlt")}
      />
    </>
  );
}
