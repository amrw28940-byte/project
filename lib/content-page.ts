import type { Metadata } from "next";
import { AVAILABLE, OG_LOCALE, type Locale, type StaticPathname } from "@/i18n/routing";
import { i18nAlternates, localizedPath } from "@/i18n/seo";
import { absoluteUrl } from "@/lib/site";
import { ORG_ID, breadcrumbNode, organizationNode } from "@/lib/schema";
import { loadPageContent, type PageContent } from "@/lib/page-content";

const AREA = ["Egypt", "Saudi Arabia", "United Arab Emirates", "Kuwait"].map((name) => ({ "@type": "Country", name }));

export function contentStaticParams(href: StaticPathname) {
  return AVAILABLE[href].map((locale) => ({ locale }));
}

export async function contentMetadata(page: string, href: StaticPathname, locale: Locale): Promise<Metadata> {
  const { meta } = await loadPageContent(page, locale);
  const { alternates, openGraph } = i18nAlternates(locale, href);
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: "Amr Salem" }],
    alternates,
    openGraph: { ...openGraph, title: meta.ogTitle, description: meta.ogDescription, type: "website", locale: OG_LOCALE[locale] },
  };
}

export function serviceJsonLd(content: PageContent, href: StaticPathname, locale: Locale, homeLabel: string) {
  const { meta, faq } = content;
  const path = localizedPath(locale, href);
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: meta.schemaName,
        description: meta.schemaDescription,
        provider: { "@id": ORG_ID },
        areaServed: AREA,
        ...(meta.schemaServiceType ? { serviceType: meta.schemaServiceType } : {}),
        ...(meta.offers?.length
          ? {
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: meta.offerCatalog ?? meta.schemaName,
                itemListElement: meta.offers.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
              },
            }
          : {}),
        url,
        inLanguage: locale,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      breadcrumbNode([
        { name: homeLabel, path: `/${locale}` },
        { name: meta.breadcrumb ?? meta.title, path },
      ]),
    ],
  };
}
