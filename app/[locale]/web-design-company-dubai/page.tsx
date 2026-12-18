import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import DubaiDesignClient from './DubaiDesignClient';
import AreaLinks from "@/components/AreaLinks";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في دبي: مواقع ومتاجر سريعة بـ Next.js',
  description: 'شركة تصميم مواقع الكترونية في دبي: مواقع عقارية وسياحية وشركات ومتاجر سريعة ثنائية اللغة بـ Next.js وووردبريس، مع ربط Stripe وتابي وتمارا وتصدر جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في دبي',
    'تصميم مواقع الكترونية في دبي',
    'تصميم مواقع دبي',
    'أفضل شركة تصميم مواقع في دبي',
    'شركة برمجة مواقع في دبي',
    'تصميم متجر الكتروني في دبي',
    'تصميم مواقع عقارية في دبي',
    'تصميم مواقع تاجير سيارات في دبي',
    'تطوير مواقع Next.js دبي',
    'تصميم مواقع ووردبريس دبي',
    'شركة سيو في دبي',
    'تحسين محركات البحث دبي',
    'ربط بوابات الدفع تابي وتمارا وسترايب دبي',
    'عمرو سالم لتصميم المواقع دبي'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-dubai',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في دبي | واجهات رقمية عالمية المستوى',
    description: 'نبتكر للشركات، المطورين العقاريين، العيادات، والمتاجر في دبي منصات رقمية فائقة السرعة والأمان، ثنائية ومتعددة اللغات (AR/EN/RU)، متوافقة مع بوابات الدفع في دبي ومعايير تصدر جوجل SEO.',
    url: '/ar/web-design-company-dubai',
    siteName: SITE_NAME,
    locale: 'ar_AE',
    type: 'website',
  },
};

export default function WebsiteDesignDubaiPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "دبي", path: "/ar/web-design-company-dubai" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في دبي - عمرو سالم",
        "description": "تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية والمنصات العقارية والسياحية والطبية للشركات في إمارة دبي بأحدث تقنيات الويب Next.js و WordPress مع تهيئة كاملة لمحركات البحث SEO.",
        "url": `${SITE_URL}/ar/web-design-company-dubai`,
        "areaServed": [
          { "@type": "City", "name": "Dubai" },
          { "@type": "AdministrativeArea", "name": "Business Bay, Dubai" },
          { "@type": "AdministrativeArea", "name": "Downtown Dubai" },
          { "@type": "AdministrativeArea", "name": "Dubai Marina" },
          { "@type": "AdministrativeArea", "name": "DIFC, Dubai" },
          { "@type": "AdministrativeArea", "name": "Jumeirah Lake Towers (JLT), Dubai" },
          { "@type": "AdministrativeArea", "name": "Dubai Internet City (DIC)" },
          { "@type": "AdministrativeArea", "name": "Jebel Ali Free Zone (JAFZA), Dubai" },
          { "@type": "AdministrativeArea", "name": "Jumeirah & Al Barsha, Dubai" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في دبي",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات العقارية والمطورين في دبي"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "برمجة مواقع ومنصات خاصة فائقة السرعة بتقنية Next.js في دبي"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم المتاجر الإلكترونية وربط Stripe وتابي وتمارا في دبي"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع تأجير السيارات واليخوت والسياحة في دبي"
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
      <DubaiDesignClient />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في دبي" />
      <AreaLinks place="دبي" regions={["dubai"]} />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
