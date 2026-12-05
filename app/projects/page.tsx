import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import ProjectsShowcaseClient from "./ProjectsShowcaseClient";
export const metadata: Metadata = {
  title: "سابقة الأعمال والمشاريع الحية",
  description:
    "تصفح معرض الأعمال التفاعلي لمهندس عمرو سالم: مواقع شركات، منصات Next.js فائقة السرعة، مواقع سياحية، مصانع، ومتاجر إلكترونية متصدرة لنتائج جوجل.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "معرض الأعمال التفاعلي | استوديو م. عمرو سالم الرقمي",
    description:
      "نماذج حقيقية وحية لمواقع ومتاجر إلكترونية تم تصميمها وتطويرها وتهيئتها لمحركات البحث SEO.",
    type: "website",
    url: "/projects",
    siteName: SITE_NAME,
    locale: "ar_SA",
  },
};

export default function ProjectsPage() {
  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "سابقة أعمال استوديو م. عمرو سالم الرقمي",
    description:
      "معرض أعمال تصميم وتطوير المواقع الإلكترونية، تطبيقات Next.js، المتاجر الإلكترونية، وتحسين محركات البحث SEO.",
    url: `${SITE_URL}/projects`,
    creator: {
      "@type": "Person",
      name: "م. عمرو سالم",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      <ProjectsShowcaseClient />
    </>
  );
}