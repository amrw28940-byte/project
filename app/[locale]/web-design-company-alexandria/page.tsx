import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import AlexandriaDesignClient from './AlexandriaDesignClient';
import AreaLinks from "@/components/AreaLinks";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في الإسكندرية: مواقع ومتاجر إلكترونية سريعة',
  description: 'شركة تصميم مواقع الكترونية في الإسكندرية: مواقع شركات ومتاجر سريعة لسموحة وسيدي جابر ورشدي والساحل الشمالي، مع ربط Paymob وفوري وبوسطة وتصدر جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في الإسكندرية',
    'تصميم مواقع الإسكندرية',
    'أفضل شركة تصميم مواقع في الإسكندرية',
    'شركة برمجة مواقع في الإسكندرية',
    'تصميم متجر الكتروني الإسكندرية',
    'تطوير مواقع Next.js الإسكندرية',
    'تصميم مواقع ووردبريس الإسكندرية',
    'تصميم مواقع سموحة وسيدي جابر ورشدي',
    'شركة سيو في الإسكندرية',
    'تحسين محركات البحث الإسكندرية',
    'ربط بوابات الدفع باي موب وفوري الإسكندرية',
    'عمرو سالم لتصميم المواقع الإسكندرية'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-alexandria',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في الإسكندرية | هندسة رقمية لعروس المتوسط',
    description: 'نبتكر للشركات، المتاجر، والمنشآت التجارية والسياحية في الإسكندرية منصات رقمية فائقة السرعة والأمان، متوافقة مع بوابات الدفع والشحن ومعايير تصدر جوجل SEO.',
    url: '/ar/web-design-company-alexandria',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function WebsiteDesignAlexandriaPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "الإسكندرية", path: "/ar/web-design-company-alexandria" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في الإسكندرية - عمرو سالم",
        "description": "تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية للشركات والمؤسسات التجارية والسياحية في محافظة الإسكندرية بأحدث تقنيات الويب Next.js و WordPress مع تهيئة كاملة لمحركات البحث SEO.",
        "url": `${SITE_URL}/ar/web-design-company-alexandria`,
        "areaServed": [
          { "@type": "City", "name": "Alexandria" },
          { "@type": "AdministrativeArea", "name": "Smouha, Alexandria" },
          { "@type": "AdministrativeArea", "name": "Sidi Gaber, Alexandria" },
          { "@type": "AdministrativeArea", "name": "Roushdy, Alexandria" },
          { "@type": "AdministrativeArea", "name": "Borg El Arab, Alexandria" },
          { "@type": "AdministrativeArea", "name": "North Coast, Egypt" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في الإسكندرية",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات والمصانع والتجارة البحرية في الإسكندرية"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "برمجة مواقع ومنصات خاصة فائقة السرعة بتقنية Next.js في الإسكندرية"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم المتاجر الإلكترونية وربط Paymob وفوري وبوسطة في الإسكندرية"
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
      <AlexandriaDesignClient />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في الإسكندرية" />
      <AreaLinks place="الإسكندرية" regions={["alex"]} />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
