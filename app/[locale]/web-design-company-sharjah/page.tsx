import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import SharjahDesignClient from './SharjahDesignClient';
import AreaLinks from "@/components/AreaLinks";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في الشارقة: مواقع ومتاجر سريعة بـ Next.js',
  description: 'شركة تصميم مواقع الكترونية في الشارقة: مواقع شركات ومصانع وعقارات ومتاجر سريعة ثنائية اللغة بـ Next.js وووردبريس، مع ربط تابي وتمارا وتصدر جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في الشارقة',
    'تصميم مواقع الكترونية في الشارقة',
    'تصميم مواقع الشارقة',
    'أفضل شركة تصميم مواقع في الشارقة',
    'تصميم متجر الكتروني الشارقة',
    'برمجة مواقع خاصة الشارقة',
    'تطوير مواقع Next.js الشارقة',
    'تصميم مواقع ووردبريس الشارقة',
    'تصميم مواقع مصانع وشركات صناعية الشارقة',
    'تصميم مواقع معارض سيارات الشارقة',
    'تصميم مواقع عقارية في الشارقة ومويلح',
    'شركة سيو في الشارقة',
    'ربط بوابات الدفع تابي وتمارا وسترايب الشارقة',
    'عمرو سالم لتصميم المواقع الشارقة'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-sharjah',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في الشارقة | حلول رقمية للصناعة والتجارة والأعمال',
    description: 'نبتكر للشركات، المصانع، المعارض، والمتاجر في إمارة الشارقة منصات رقمية فائقة السرعة والأمان، ثنائية اللغة (عربي/إنجليزي)، متوافقة مع بوابات الدفع الإماراتية ومعايير تصدر جوجل SEO.',
    url: '/ar/web-design-company-sharjah',
    siteName: SITE_NAME,
    locale: 'ar_AE',
    type: 'website',
  },
};

export default function WebsiteDesignSharjahPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "الشارقة", path: "/ar/web-design-company-sharjah" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في الشارقة - عمرو سالم",
        "description": "تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية والمنصات الصناعية والعقارية والتعليمية للشركات والمؤسسات في إمارة الشارقة بأحدث تقنيات الويب Next.js و WordPress مع تهيئة كاملة لمحركات البحث SEO.",
        "url": `${SITE_URL}/ar/web-design-company-sharjah`,
        "areaServed": [
          { "@type": "City", "name": "Sharjah" },
          { "@type": "AdministrativeArea", "name": "Al Majaz, Sharjah" },
          { "@type": "AdministrativeArea", "name": "Muwaileh, Sharjah" },
          { "@type": "AdministrativeArea", "name": "Al Nahda, Sharjah" },
          { "@type": "AdministrativeArea", "name": "Al Khan, Sharjah" },
          { "@type": "AdministrativeArea", "name": "Sharjah Industrial Area" },
          { "@type": "AdministrativeArea", "name": "SAIF Zone, Sharjah" },
          { "@type": "AdministrativeArea", "name": "Hamriyah Free Zone, Sharjah" },
          { "@type": "City", "name": "Khor Fakkan" },
          { "@type": "City", "name": "Kalba" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في الشارقة",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات والمصانع والمناطق الحرة في الشارقة"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "برمجة مواقع ومنصات خاصة فائقة السرعة بتقنية Next.js في الشارقة"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم المتاجر الإلكترونية وربط Stripe وتابي وتمارا في الشارقة"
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
      <SharjahDesignClient />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في الشارقة" />
      <AreaLinks place="الشارقة" regions={["sharjah"]} />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
