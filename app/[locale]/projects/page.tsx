import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { ORG_ID, WEBSITE_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import ProjectsShowcaseClient from "./ProjectsShowcaseClient";
export const metadata: Metadata = {
  title: "سابقة الأعمال والمشاريع الحية",
  description:
    "تصفح معرض الأعمال التفاعلي لمهندس عمرو سالم: مواقع شركات، منصات Next.js فائقة السرعة، مواقع سياحية، مصانع، ومتاجر إلكترونية متصدرة لنتائج جوجل.",
  alternates: {
    canonical: "/ar/projects",
  },
  openGraph: {
    title: "معرض الأعمال التفاعلي | استوديو م. عمرو سالم الرقمي",
    description:
      "نماذج حقيقية وحية لمواقع ومتاجر إلكترونية تم تصميمها وتطويرها وتهيئتها لمحركات البحث SEO.",
    type: "website",
    url: "/ar/projects",
    siteName: SITE_NAME,
    locale: "ar_SA",
  },
};

export default function ProjectsPage() {
  const portfolioSchema = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "CollectionPage",
        name: "سابقة الأعمال والمشاريع الحية",
        description:
          "معرض أعمال تصميم وتطوير المواقع الإلكترونية، تطبيقات Next.js، المتاجر الإلكترونية، وتحسين محركات البحث SEO.",
        url: `${SITE_URL}/ar/projects`,
        inLanguage: "ar",
        isPartOf: { "@id": WEBSITE_ID },
        creator: { "@id": ORG_ID },
      },
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "سابقة الأعمال", path: "/ar/projects" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={portfolioSchema} />
      <ProjectsShowcaseClient />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
