import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { contentMetadata, contentStaticParams } from "@/lib/content-page";
import { loadPageContent } from "@/lib/page-content";
import { ORG_ID, PERSON_ID, SOCIAL_LINKS, breadcrumbNode, organizationNode } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import AboutPageClient from "./AboutPageClient";

const PAGE = "about";
const HREF = "/about";

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(HREF);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const metadata = await contentMetadata(PAGE, HREF, (await params).locale as Locale);
  return { ...metadata, authors: [{ name: "Amr Mohamed El-Sayed (Amr Salem)" }], openGraph: { ...metadata.openGraph, type: "profile" } };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [content, tn, ta] = await Promise.all([loadPageContent(PAGE, locale), getTranslations("Nav"), getTranslations("About")]);
  const { meta, faq } = content;
  const path = localizedPath(locale, HREF);
  const url = absoluteUrl(path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: meta.schemaName,
        inLanguage: locale,
        mainEntity: {
          "@type": "Person",
          "@id": PERSON_ID,
          name: meta.personName ?? "Amr Salem",
          alternateName: ["عمرو سالم", "Amr Mohamed El-Sayed", "Amr Salem"],
          jobTitle: "Full-Stack Web Architect, E-Commerce Engineer & Senior SEO Specialist",
          description: meta.schemaDescription,
          telephone: "+201020347946",
          url,
          knowsAbout: [
            "Next.js 15 App Router",
            "React & TypeScript",
            "Technical SEO & Semantic SEO",
            "Shopify Liquid & Headless Storefront API",
            "WordPress & WooCommerce Engineering",
            "Conversion Rate Optimization (CRO)",
            "AI Video Production & Digital Marketing",
          ],
          worksFor: { "@id": ORG_ID },
          sameAs: SOCIAL_LINKS,
        },
      },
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
      <AboutPageClient c={content.t} faq={faq} contactHref={localizedPath(locale, "/contact")} portraitAlt={ta("imageAlt")} />
    </>
  );
}
