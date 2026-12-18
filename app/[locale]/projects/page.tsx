import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { contentMetadata, contentStaticParams } from "@/lib/content-page";
import { loadPageContent } from "@/lib/page-content";
import { ORG_ID, WEBSITE_ID, breadcrumbNode, organizationNode } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import ProjectsShowcaseClient from "./ProjectsShowcaseClient";
import FeaturedCaseStudy from "@/components/case-study/FeaturedCaseStudy";

const PAGE = "projects";
const HREF = "/projects";

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(HREF);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">): Promise<Metadata> {
  return contentMetadata(PAGE, HREF, (await params).locale as Locale);
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [content, tn, tm] = await Promise.all([loadPageContent(PAGE, locale), getTranslations("Nav"), getTranslations("Markets")]);
  const { meta } = content;
  const path = localizedPath(locale, HREF);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "CollectionPage",
        name: meta.schemaName,
        description: meta.schemaDescription,
        url: absoluteUrl(path),
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        creator: { "@id": ORG_ID },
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
      <ProjectsShowcaseClient c={content.t} faq={content.faq} contactHref={localizedPath(locale, "/contact")} portraitAlt={tm("imageAlt")} />
      <FeaturedCaseStudy locale={locale} className="relative bg-night-900 pb-24 text-white sm:pb-32" />
    </>
  );
}
