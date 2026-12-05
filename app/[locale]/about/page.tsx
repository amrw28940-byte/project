import type { Metadata } from 'next';
import { ORG_ID, PERSON_ID, SOCIAL_LINKS, organizationNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import AboutPageClient from './AboutPageClient';

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'من نحن | م. عمرو محمد السيد (عمرو سالم) | 11 عاماً في هندسة الويب والـ SEO',
  description: 'تعرف على م. عمرو محمد السيد (عمرو سالم)، مطور Full-Stack وباحث تقني وخبير تحسين محركات البحث (SEO) بخبرة تتجاوز 11 عاماً (منذ 2015). مؤسس استوديو عمرو سالم الرقمي لتطوير مواقع Next.js، ووردبريس، متاجر شوبيفاي، وحلول التجارة الإلكترونية في مصر، السعودية، الإمارات، والكويت.',
  keywords: [
    'عمرو محمد السيد',
    'عمرو سالم',
    'مطور مواقع عمرو محمد السيد',
    'خبير سيو عمرو سالم',
    'من نحن شركة تصميم مواقع',
    'أفضل مبرمج مواقع في مصر والسعودية والامارات',
    'مطور Next.js محترف',
    'خبير تحسين محركات البحث SEO',
    'شركة برمجة وتصميم متاجر الكترونية',
    'استوديو عمرو سالم الرقمي',
    'Amr Mohamed El-Sayed',
    'Amr Salem Web Developer'
  ],
  authors: [{ name: 'Amr Mohamed El-Sayed (Amr Salem)' }],
  alternates: {
    canonical: '/ar/about',
  },
  openGraph: {
    title: 'من نحن | م. عمرو محمد السيد — 11 عاماً من الريادة في هندسة الويب والـ SEO',
    description: 'قصة 11 عاماً من الخبرة التقنية وبناء أكثر من 180 مشروعاً رقمياً متصدراً في مصر، السعودية، الإمارات، والكويت بأحدث تقنيات Next.js و WordPress و Shopify.',
    url: '/ar/about',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'profile',
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/ar/about#profilepage`,
        "url": `${SITE_URL}/ar/about`,
        "name": "من نحن - م. عمرو محمد السيد (عمرو سالم) | استوديو هندسة الويب والـ SEO",
        "mainEntity": {
          "@type": "Person",
          "@id": PERSON_ID,
          "name": "عمرو محمد السيد",
          "alternateName": ["عمرو سالم", "Amr Mohamed El-Sayed", "Amr Salem"],
          "jobTitle": "Full-Stack Web Architect, E-Commerce Engineer & Senior SEO Specialist",
          "description": "مطور ويب وباحث تقني وخبير تحسين محركات البحث (SEO) بخبرة تزيد عن 11 عاماً في بناء منصات Next.js، WordPress، ومتاجر Shopify في مصر والخليج العربي.",
          "telephone": "+201020347946",
          "url": `${SITE_URL}/ar/about`,
          "knowsAbout": [
            "Next.js 15 App Router",
            "React & TypeScript",
            "Technical SEO & Semantic SEO",
            "Shopify Liquid & Headless Storefront API",
            "WordPress & WooCommerce Engineering",
            "Conversion Rate Optimization (CRO)",
            "AI Video Production & Digital Marketing"
          ],
          "worksFor": { "@id": ORG_ID },
          "sameAs": SOCIAL_LINKS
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
      <AboutPageClient />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
