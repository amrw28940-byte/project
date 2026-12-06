import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { contentMetadata, contentStaticParams } from "@/lib/content-page";
import { loadPageContent } from "@/lib/page-content";
import { ORG_ID, breadcrumbNode, organizationNode } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import ContactClient from "./ContactClient";

const PAGE = "contact";
const HREF = "/contact";

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(HREF);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  return contentMetadata(PAGE, HREF, (await params).locale as Locale);
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [content, tn, tc] = await Promise.all([loadPageContent(PAGE, locale), getTranslations("Nav"), getTranslations("Cta")]);
  const { meta, faq } = content;
  const path = localizedPath(locale, HREF);
  const url = absoluteUrl(path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      { "@type": "ContactPage", "@id": `${url}#webpage`, name: meta.schemaName, description: meta.schemaDescription, url, inLanguage: locale, mainEntity: { "@id": ORG_ID } },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      breadcrumbNode([
        { name: tn("home"), path: `/${locale}` },
        { name: meta.breadcrumb ?? meta.title, path },
      ]),
    ],
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContactClient c={content.t} faq={faq} contactHref={path} portraitAlt={tc("imageAlt")} />
    </>
  );
}
