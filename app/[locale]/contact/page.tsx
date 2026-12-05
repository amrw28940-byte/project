import type { Metadata } from 'next';
import { ORG_ID, organizationNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import ContactClient from './ContactClient';

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'اتصل بنا | اطلب عرض سعر واستشارة مجانية لمشروعك',
  description: 'تواصل الآن مع م. عمرو سالم لتصميم وتطوير المواقع الإلكترونية بـ Next.js وووردبريس، المتاجر الإلكترونية، صفحات الهبوط، وفيديوهات الـ AI، وخدمات الـ SEO في مصر، السعودية، الإمارات، والكويت. استشارة فورية عبر واتساب 01020347946.',
  keywords: [
    'اتصل بنا شركة تصميم مواقع',
    'تواصل مع مبرمج مواقع',
    'طلب عرض سعر تصميم موقع الكتروني',
    'استشارة مجانية تصميم متجر الكتروني',
    'رقم شركة تصميم مواقع الكترونية',
    'تواصل عبر واتساب لتصميم موقع',
    'عمرو سالم لتصميم وتطوير المواقع',
    'حجز استشارة سيو وتطوير ويب'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/contact',
  },
  openGraph: {
    title: 'تواصل معنا | ابدأ مشروعك الرقمي اليوم مع م. عمرو سالم',
    description: 'احصل على استشارة تقنية وتسويقية مجانية وعرض سعر مفصل لموقعك أو متجرك الإلكتروني في مصر والخليج.',
    url: '/ar/contact',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "ContactPage",
        "name": "صفحة اتصل بنا - استوديو م. عمرو سالم الرقمي",
        "description": "تواصل معنا لطلب خدمات تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية وتحسين محركات البحث SEO.",
        "url": `${SITE_URL}/ar/contact`,
        "mainEntity": { "@id": ORG_ID }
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
      <ContactClient />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
