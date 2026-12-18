import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import EgyptDesignClient from './EgyptDesignClient';
import { AREA_LINKS } from "@/content/areas";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في مصر: مواقع ومتاجر سريعة بـ Next.js',
  description: 'شركة تصميم مواقع الكترونية في مصر: مواقع شركات وعقارات وسياحة ومتاجر سريعة بـ Next.js وووردبريس، مع ربط Paymob وفوري وفاليو وبوسطة وتصدر نتائج جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في مصر',
    'شركة تصميم مواقع في مصر',
    'تصميم مواقع مصر',
    'أفضل شركة تصميم مواقع في مصر',
    'تصميم متجر الكتروني في مصر',
    'شركة برمجة مواقع في مصر',
    'اسعار تصميم المواقع في مصر',
    'تطوير مواقع Next.js مصر',
    'تصميم مواقع ووردبريس في مصر',
    'تصميم مواقع عقارية في مصر',
    'تصميم مواقع شركات سياحة في مصر',
    'شركة سيو في مصر',
    'ربط بوابات الدفع باي موب وفوري وفاليو',
    'عمرو سالم لتصميم المواقع في مصر'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-egypt',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في مصر | هندسة رقمية تضاعف مبيعاتك',
    description: 'نبتكر للشركات، المصانع، المطورين العقاريين، والبراندات في مصر منصات رقمية فائقة السرعة والأمان، متكاملة مع Paymob وفوري وفودافون كاش وبوسطة ومهيأة لتصدر نتائج جوجل SEO.',
    url: '/ar/web-design-company-egypt',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function WebsiteDesignEgyptPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "مصر", path: "/ar/web-design-company-egypt" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في مصر - عمرو سالم",
        "description": "تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية والمنصات العقارية والسياحية والتعليمية للشركات والمؤسسات في جمهورية مصر العربية بأحدث تقنيات الويب Next.js و WordPress مع تهيئة كاملة لمحركات البحث SEO.",
        "url": `${SITE_URL}/ar/web-design-company-egypt`,
        "areaServed": [
          { "@type": "Country", "name": "Egypt" },
          { "@type": "City", "name": "Cairo" },
          { "@type": "City", "name": "Alexandria" },
          { "@type": "City", "name": "Giza" },
          { "@type": "City", "name": "New Cairo" },
          { "@type": "City", "name": "6th of October City" },
          { "@type": "City", "name": "Sheikh Zayed City" },
          { "@type": "City", "name": "Mansoura" },
          { "@type": "City", "name": "Tanta" },
          { "@type": "City", "name": "Hurghada" },
          { "@type": "City", "name": "Sharm El Sheikh" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في مصر",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات والمصانع والتطوير العقاري في مصر"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "برمجة مواقع ومنصات خاصة فائقة السرعة بتقنية Next.js في مصر"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم المتاجر الإلكترونية وربط Paymob وفوري وفاليو وبوسطة في مصر"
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
      <EgyptDesignClient locations={AREA_LINKS} />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في مصر" />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
