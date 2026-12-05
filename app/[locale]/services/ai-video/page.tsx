import type { Metadata } from 'next';
import { ORG_ID, organizationNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import AiVideoServiceClient from './AiVideoServiceClient';

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'تصميم فيديوهات الذكاء الاصطناعي AI | إنتاج إعلانات وريلز احترافية',
  description: 'خدمة تصميم وإنتاج فيديوهات الذكاء الاصطناعي (AI Video Production) للشركات والمتاجر والعقارات. نبتكر إعلانات فيديو سينمائية، متحدثين افتراضيين (AI Avatars)، وفيديوهات ريلز وتيك توك وسناب شات تضاعف مبيعاتك بتكلفة أقل وسرعة قياسية.',
  keywords: [
    'تصميم فيديوهات بالذكاء الاصطناعي',
    'تصميم فيديوهات AI',
    'انتاج فيديو بالذكاء الاصطناعي',
    'عمل اعلان فيديو AI',
    'شركة تصميم فيديوهات اعلانية',
    'تصميم فيديوهات ريلز وتيك توك AI',
    'فيديوهات UGC بالذكاء الاصطناعي',
    'تصميم فيديو موشن جرافيك وسينمائي AI',
    'تعليق صوتي بالذكاء الاصطناعي لهجة سعودية ومصرية',
    'تصميم فيديوهات عقارية ومنتجات AI',
    'عمرو سالم لتصميم فيديوهات الذكاء الاصطناعي'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/services/ai-video',
  },
  openGraph: {
    title: 'خدمة تصميم وإنتاج فيديوهات الذكاء الاصطناعي AI | ثورة الإعلانات المرئية',
    description: 'نحول أفكارك ومنتجاتك إلى إعلانات فيديو سينمائية خرافية ومقاطع Reels & TikTok عالية التحويل باستخدام أحدث محركات الذكاء الاصطناعي العالمية.',
    url: '/ar/services/ai-video',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function AiVideoServicePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "Service",
        "name": "خدمة تصميم وإنتاج فيديوهات الذكاء الاصطناعي (AI Video Production) - عمرو سالم",
        "description": "إنتاج وتصميم الفيديوهات الإعلانية والتسويقية وفيديوهات المنتجات والعقارات والمتحدثين الافتراضيين باستخدام تقنيات الذكاء الاصطناعي المتقدمة مع التعليق الصوتي الاحترافي والمونتاج السينمائي.",
        "provider": { "@id": ORG_ID },
        "areaServed": [
          { "@type": "Country", "name": "Egypt" },
          { "@type": "Country", "name": "Saudi Arabia" },
          { "@type": "Country", "name": "United Arab Emirates" },
          { "@type": "Country", "name": "Kuwait" }
        ],
        "serviceType": "AI Video Production & Commercial Advertising"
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
      <AiVideoServiceClient />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
