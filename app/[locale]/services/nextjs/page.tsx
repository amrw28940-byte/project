import type { Metadata } from 'next';
import { ORG_ID, organizationNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import NextjsServiceClient from './NextjsServiceClient';

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'تصميم مواقع الكترونية Next.js | برمجة وتطوير تطبيقات الويب السريعة',
  description: 'خدمة تصميم وبرمجة وتطوير مواقع Next.js 15 و React المتطورة. نصمم مواقع شركات، منصات عقارية وسياحية، ومتاجر Headless E-Commerce فائقة السرعة (99% PageSpeed) ومهيأة لتصدر نتائج جوجل SEO في مصر والسعودية والإمارات والكويت.',
  keywords: [
    'تصميم مواقع الكترونية next js',
    'تصميم مواقع next js',
    'تطوير مواقع next.js',
    'برمجة مواقع next.js',
    'شركة برمجة next.js في مصر والسعودية',
    'تطوير تطبيقات الويب react next.js',
    'تصميم متجر الكتروني headless commerce',
    'تحويل موقع ووردبريس الى next.js',
    'برمجة مواقع خاصة سريعة',
    'تحسين سرعة المواقع core web vitals',
    'تصميم مواقع شركات next js',
    'عمرو سالم مطور next.js'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/services/nextjs',
  },
  openGraph: {
    title: 'خدمة تصميم وبرمجة مواقع Next.js | سرعة خارقة وصدارة مطلقة في جوجل',
    description: 'نحول أفكارك وشركتك إلى منصة رقمية خارقة السرعة باستخدام أحدث معمارية Next.js 15 App Router و React و Tailwind CSS مع تأسيس SEO تقني متكامل.',
    url: '/ar/services/nextjs',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function NextjsServicePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "Service",
        "name": "خدمة تصميم وبرمجة مواقع الكترونية Next.js - عمرو سالم",
        "description": "تصميم وتطوير المواقع الإلكترونية والمنصات المخصصة والمتاجر الرقمية فائقة السرعة باستخدام إطار العمل العالمي Next.js 15 و React و TypeScript و Tailwind CSS مع تهيئة شاملة لمحركات البحث SEO.",
        "provider": { "@id": ORG_ID },
        "areaServed": [
          { "@type": "Country", "name": "Egypt" },
          { "@type": "Country", "name": "Saudi Arabia" },
          { "@type": "Country", "name": "United Arab Emirates" },
          { "@type": "Country", "name": "Kuwait" }
        ],
        "serviceType": "Next.js Custom Web Development & SEO Architecture",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "باقات وخدمات تطوير Next.js",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم وتطوير مواقع الشركات بـ Next.js & Sanity CMS"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "بناء المتاجر الإلكترونية الفائقة السرعة Headless E-Commerce"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "نقل وترحيل المواقع من ووردبريس إلى Next.js مع حفظ الأرشفة 301"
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
      <NextjsServiceClient />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
