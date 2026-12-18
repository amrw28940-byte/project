import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import JeddahDesignClient from './JeddahDesignClient';
import AreaLinks from "@/components/AreaLinks";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في جدة: مواقع ومتاجر سريعة بـ Next.js',
  description: 'شركة تصميم مواقع الكترونية في جدة: مواقع شركات وسياحة واستيراد ومتاجر سريعة لأحياء جدة من البلد إلى أبحر، مع ربط مدى وتابي وتمارا وتصدر نتائج جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في جدة',
    'تصميم مواقع جدة',
    'أفضل شركة تصميم مواقع في جدة',
    'شركة برمجة مواقع بجدة',
    'تصميم متجر الكتروني جدة',
    'تصميم مواقع شركات جدة',
    'تطوير مواقع Next.js جدة',
    'تصميم مواقع ووردبريس جدة',
    'شركة سيو في جدة',
    'تحسين محركات البحث جدة',
    'تصميم مواقع سياحية وفنادق جدة',
    'تصميم مواقع شركات شحن واستيراد جدة',
    'ربط بوابات الدفع مدى وتابي وتمارا جدة',
    'عمرو سالم لتصميم المواقع جدة'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-jeddah',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في جدة | واجهات رقمية لعروس البحر الأحمر',
    description: 'نبتكر للشركات، المتاجر، والمنشآت السياحية والتجارية في جدة منصات رقمية فائقة السرعة والأمان، متوافقة مع أنظمة الدفع والشحن السعودية ومعايير السيو القياسية.',
    url: '/ar/web-design-company-jeddah',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function WebsiteDesignJeddahPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "جدة", path: "/ar/web-design-company-jeddah" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في جدة - عمرو سالم",
        "description": "تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية للشركات والمؤسسات والقطاع السياحي واللوجستي في مدينة جدة بأحدث تقنيات الويب Next.js و WordPress مع تهيئة كاملة لمحركات البحث SEO.",
        "url": `${SITE_URL}/ar/web-design-company-jeddah`,
        "areaServed": [
          { "@type": "City", "name": "Jeddah" },
          { "@type": "AdministrativeArea", "name": "Al Rawdah, Jeddah" },
          { "@type": "AdministrativeArea", "name": "Al Shati, Jeddah" },
          { "@type": "AdministrativeArea", "name": "Obhur, Jeddah" },
          { "@type": "AdministrativeArea", "name": "Al Salamah, Jeddah" },
          { "@type": "AdministrativeArea", "name": "Al Zahra, Jeddah" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في جدة",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات التجارية والاستيراد واللوجستيات في جدة"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "برمجة مواقع ومنصات سياحية وفندقية بتقنية Next.js في جدة"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم المتاجر الإلكترونية وربط مدى وتابي وتمارا في جدة"
              }
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        }))
      }
    ]
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JeddahDesignClient />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في جدة" />
      <AreaLinks place="جدة" regions={["jeddah"]} />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
