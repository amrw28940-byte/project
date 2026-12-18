import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import UAEDesignClient from './UAEDesignClient';
import AreaLinks from "@/components/AreaLinks";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في الإمارات: مواقع ومتاجر سريعة بـ Next.js',
  description: 'شركة تصميم مواقع الكترونية في الإمارات: مواقع شركات وعقارات ومتاجر سريعة في دبي وأبوظبي والشارقة وعجمان، ثنائية اللغة مع ربط Stripe وتابي وتصدر جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في الامارات',
    'تصميم مواقع الامارات',
    'أفضل شركة تصميم مواقع في الامارات',
    'شركة تصميم مواقع في دبي وابوظبي',
    'تصميم متجر الكتروني الامارات',
    'برمجة مواقع خاصة الامارات',
    'تطوير مواقع Next.js الامارات',
    'تصميم مواقع ووردبريس الامارات',
    'تصميم مواقع عقارية في الامارات',
    'تصميم مواقع سياحية وتأجير سيارات دبي',
    'شركة سيو في الامارات',
    'ربط بوابات الدفع تابي وتمارا وسترايب الامارات',
    'عمرو سالم لتصميم المواقع الامارات'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-uae',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في الامارات | هندسة رقمية بمعايير عالمية',
    description: 'نحول رؤيتك الاستثمارية في دولة الإمارات إلى منصة رقمية فائقة السرعة والأمان، ثنائية اللغة (عربي/إنجليزي)، متوافقة مع بوابات الدفع الإماراتية ومعايير تصدر جوجل SEO.',
    url: '/ar/web-design-company-uae',
    siteName: SITE_NAME,
    locale: 'ar_AE',
    type: 'website',
  },
};

export default function WebsiteDesignUAEPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "الإمارات", path: "/ar/web-design-company-uae" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في الامارات - عمرو سالم",
        "description": "تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية والمنصات العقارية والسياحية للشركات في دولة الإمارات العربية المتحدة بأحدث تقنيات الويب Next.js و WordPress مع تهيئة كاملة لمحركات البحث SEO.",
        "url": `${SITE_URL}/ar/web-design-company-uae`,
        "areaServed": [
          { "@type": "Country", "name": "United Arab Emirates" },
          { "@type": "City", "name": "Dubai" },
          { "@type": "City", "name": "Abu Dhabi" },
          { "@type": "City", "name": "Sharjah" },
          { "@type": "City", "name": "Ajman" },
          { "@type": "City", "name": "Ras Al Khaimah" },
          { "@type": "City", "name": "Fujairah" },
          { "@type": "City", "name": "Umm Al Quwain" },
          { "@type": "City", "name": "Al Ain" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في الإمارات",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات والمناطق الحرة والتطوير العقاري في الإمارات"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "برمجة مواقع ومنصات خاصة فائقة السرعة بتقنية Next.js في الإمارات"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم المتاجر الإلكترونية وربط Stripe وتابي وتمارا في الإمارات"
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
      <UAEDesignClient />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في الإمارات" />
      <AreaLinks place="الإمارات" regions={["uae", "dubai", "sharjah"]} cities={[{ name: "دبي", href: "/ar/web-design-company-dubai" }, { name: "الشارقة", href: "/ar/web-design-company-sharjah" }]} />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
