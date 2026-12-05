import type { Metadata } from 'next';
import { ORG_ID, organizationNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import ShopifyServiceClient from './ShopifyServiceClient';

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'تصميم متاجر شوبيفاي احترافية | برمجة قوالب Liquid و Headless Shopify',
  description: 'أفضل شركة تصميم وتطوير متاجر شوبيفاي (Shopify & Shopify Plus) في مصر، السعودية، الإمارات، والكويت. نبرمج قوالب Liquid مخصصة فائقة السرعة، متاجر Headless بـ Next.js، مع ربط بوابات الدفع (مدى، تابي، تمارا، Paymob، فاليو، KNET) وشركات الشحن وتأسيس السيو.',
  keywords: [
    'تصميم متاجر شوبيفاي',
    'تصميم متجر شوبيفاي',
    'خبير شوبيفاي',
    'شركة تصميم متاجر شوبيفاي في مصر والسعودية والامارات',
    'تطوير متاجر Shopify',
    'برمجة قوالب شوبيفاي Liquid',
    'تعريب قوالب شوبيفاي RTL',
    'ربط بوابات الدفع في شوبيفاي Paymob و مدى و تابي وتمارا',
    'تصميم متجر الكتروني شوبيفاي',
    'تحسين سرعة متجر شوبيفاي',
    'سيو متاجر شوبيفاي Shopify SEO',
    'Headless Shopify Next.js',
    'عمرو سالم خبير شوبيفاي'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/services/shopify',
  },
  openGraph: {
    title: 'خدمة تصميم وبرمجة متاجر شوبيفاي (Shopify) | أطلق براندك العالمي اليوم',
    description: 'نبني لبراندك متجراً إلكترونياً على منصة شوبيفاي العالمية بتصميم فاخر، سرعة خارقة، وربط متكامل للدفع والتقسيط والشحن والـ SEO في مصر والخليج.',
    url: '/ar/services/shopify',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function ShopifyServicePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "Service",
        "name": "خدمة تصميم وبرمجة متاجر شوبيفاي الاحترافية (Shopify Development) - عمرو سالم",
        "description": "تصميم وتطوير وتخصيص متاجر شوبيفاي (Shopify & Headless Storefront API) للبراندات والشركات في مصر والسعودية والإمارات والكويت، شامل برمجة قوالب Liquid العربية RTL، ربط الدفع والشحن، وتهيئة محركات البحث SEO.",
        "provider": { "@id": ORG_ID },
        "areaServed": [
          { "@type": "Country", "name": "Egypt" },
          { "@type": "Country", "name": "Saudi Arabia" },
          { "@type": "Country", "name": "United Arab Emirates" },
          { "@type": "Country", "name": "Kuwait" }
        ],
        "serviceType": "Shopify E-Commerce Design & Development"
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
      <ShopifyServiceClient />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
