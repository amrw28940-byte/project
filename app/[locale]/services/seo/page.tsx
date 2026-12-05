import type { Metadata } from 'next';
import { ORG_ID, organizationNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import SeoServiceClient from './SeoServiceClient';

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تحسين محركات البحث SEO | تصدر نتائج جوجل الأولى ومضاعفة المبيعات',
  description: 'أفضل خدمة تحسين محركات البحث (SEO) ومضاعفة الزيارات المجانية في مصر، السعودية، الإمارات، والكويت. نقدم السيو التقني (Technical SEO)، السيو المحلي (Local SEO)، بناء الروابط (Backlinks)، وتهيئة متاجر سلة وزد وشوبيفاي وووردبريس ومواقع Next.js لتصدر الصفحة الأولى في جوجل.',
  keywords: [
    'تحسين محركات البحث',
    'شركة سيو',
    'خبير سيو',
    'تطوير سيو المواقع',
    'تصدر نتائج جوجل',
    'مسك كلمات في جوجل',
    'شركة SEO في مصر والسعودية والامارات',
    'السيو التقني Technical SEO',
    'السيو المحلي Local SEO',
    'تحسين سيو المتاجر الالكترونية',
    'بناء باك لينك قوي',
    'فحص سيو الموقع مجانا',
    'تحسين سرعة الموقع Core Web Vitals',
    'عمرو سالم خبير سيو'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/services/seo',
  },
  openGraph: {
    title: 'خدمة تحسين محركات البحث (SEO) | سيطر على الصفحة الأولى في جوجل',
    description: 'حول موقعك أو متجرك الإلكتروني إلى ماكينة مبيعات وزيارات مجانية مستدامة عبر استراتيجيات السيو التقني والتسويقي الحديثة والمتوافقة مع خوارزميات جوجل والذكاء الاصطناعي.',
    url: '/ar/services/seo',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function SeoServicePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "Service",
        "name": "خدمة تحسين محركات البحث وتصدر نتائج جوجل (SEO Services) - عمرو سالم",
        "description": "خدمات متكاملة في تحسين محركات البحث (SEO) تشمل الفحص التقني الشامل، دراسة الكلمات المفتاحية الشرائية، تحسين المحتوى والـ On-Page SEO، بناء الروابط الخارجية (Backlinks)، والسيو المحلي (Google Maps SEO) للشركات والمتاجر في مصر والخليج.",
        "provider": { "@id": ORG_ID },
        "areaServed": [
          { "@type": "Country", "name": "Egypt" },
          { "@type": "Country", "name": "Saudi Arabia" },
          { "@type": "Country", "name": "United Arab Emirates" },
          { "@type": "Country", "name": "Kuwait" }
        ],
        "serviceType": "Search Engine Optimization (SEO) & Organic Growth"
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
      <SeoServiceClient />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
