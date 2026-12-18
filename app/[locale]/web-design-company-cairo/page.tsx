import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import CairoDesignClient from './CairoDesignClient';
import { AREA_LINKS } from "@/content/areas";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في القاهرة: مواقع ومتاجر سريعة بـ Next.js',
  description: 'شركة تصميم مواقع الكترونية في القاهرة: مواقع شركات وعقارات ومتاجر سريعة لمدينة نصر والتجمع والمعادي والعاصمة الإدارية، مع ربط Paymob وفوري وتصدر جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في القاهرة',
    'تصميم مواقع القاهرة',
    'أفضل شركة تصميم مواقع في القاهرة',
    'شركة برمجة مواقع في القاهرة',
    'تصميم متجر الكتروني القاهرة',
    'تطوير مواقع Next.js القاهرة',
    'تصميم مواقع ووردبريس القاهرة',
    'تصميم مواقع مدينة نصر ومصر الجديدة',
    'تصميم مواقع التجمع الخامس والعاصمة الإدارية',
    'شركة سيو في القاهرة',
    'تحسين محركات البحث القاهرة',
    'ربط بوابات الدفع باي موب وفوري القاهرة',
    'عمرو سالم لتصميم المواقع القاهرة'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-cairo',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في القاهرة | هندسة رقمية لعاصمة المال والأعمال',
    description: 'نبتكر للشركات، المتاجر، والمنشآت التجارية في القاهرة الكبرى منصات رقمية فائقة السرعة والأمان، متوافقة مع بوابات الدفع والشحن ومعايير تصدر جوجل SEO.',
    url: '/ar/web-design-company-cairo',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function WebsiteDesignCairoPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "القاهرة", path: "/ar/web-design-company-cairo" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في القاهرة - عمرو سالم",
        "description": "تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية للشركات والمؤسسات التجارية والعقارية والخدمية في القاهرة الكبرى بأحدث تقنيات الويب Next.js و WordPress مع تهيئة كاملة لمحركات البحث SEO.",
        "url": `${SITE_URL}/ar/web-design-company-cairo`,
        "areaServed": [
          { "@type": "City", "name": "Cairo" },
          { "@type": "AdministrativeArea", "name": "Nasr City, Cairo" },
          { "@type": "AdministrativeArea", "name": "Heliopolis, Cairo" },
          { "@type": "AdministrativeArea", "name": "New Cairo, Cairo" },
          { "@type": "AdministrativeArea", "name": "Fifth Settlement, Cairo" },
          { "@type": "AdministrativeArea", "name": "Maadi, Cairo" },
          { "@type": "AdministrativeArea", "name": "Downtown Cairo" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في القاهرة",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات والمؤسسات والعقارات في القاهرة"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "برمجة مواقع ومنصات خاصة فائقة السرعة بتقنية Next.js في القاهرة"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم المتاجر الإلكترونية وربط Paymob وفوري وبوسطة في القاهرة"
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
      <CairoDesignClient locations={AREA_LINKS.filter((l) => (l.category === "cairo" || l.category === "giza") && l.href !== "/ar/web-design-company-cairo")} />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في القاهرة" />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
