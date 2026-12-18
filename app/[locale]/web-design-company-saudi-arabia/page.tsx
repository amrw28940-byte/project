import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import SaudiDesignClient from './SaudiDesignClient';
import AreaLinks from "@/components/AreaLinks";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في السعودية: مواقع ومتاجر سريعة بـ Next.js',
  description: 'شركة تصميم مواقع الكترونية في السعودية: مواقع شركات ومتاجر سريعة للرياض وجدة والدمام وكل المدن، مع ربط مدى وتابي وتمارا وتصدر نتائج جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في السعودية',
    'تصميم مواقع الرياض',
    'شركة تصميم مواقع جدة',
    'تصميم مواقع الدمام',
    'تصميم متجر الكتروني السعودية',
    'برمجة مواقع خاصة السعودية',
    'تطوير مواقع Next.js السعودية',
    'شركة تصميم مواقع ووردبريس السعودية',
    'ربط بوابات الدفع مدى وتابي وتمارا',
    'تحسين محركات البحث في السعودية',
    'أفضل شركة برمجة مواقع في المملكة',
    'عمرو سالم لتصميم المواقع'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-saudi-arabia',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في السعودية | تصدر السوق السعودي',
    description: 'نحول رؤيتك التجارية في المملكة إلى منصة رقمية فائقة السرعة والأمان، متوافقة مع أنظمة الدفع والشحن السعودية ومعايير السيو القياسية.',
    url: '/ar/web-design-company-saudi-arabia',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function WebsiteDesignSaudiArabiaPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "السعودية", path: "/ar/web-design-company-saudi-arabia" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في السعودية - عمرو سالم",
        "description": "تصميم وتطوير المواقع الإلكترونية والمتاجر الرقمية للشركات والمؤسسات في المملكة العربية السعودية بأحدث تقنيات الويب وNext.js.",
        "url": `${SITE_URL}/ar/web-design-company-saudi-arabia`,
        "areaServed": [
          { "@type": "Country", "name": "Saudi Arabia" },
          { "@type": "City", "name": "Riyadh" },
          { "@type": "City", "name": "Jeddah" },
          { "@type": "City", "name": "Dammam" },
          { "@type": "City", "name": "Mecca" },
          { "@type": "City", "name": "Medina" },
          { "@type": "City", "name": "Khobar" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في السعودية",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات والمؤسسات في السعودية"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تطوير المواقع المخصصة باستخدام Next.js"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم متاجر شوبيفاي وووردبريس في المملكة"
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
      <SaudiDesignClient />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في السعودية" />
      <AreaLinks place="السعودية" regions={["riyadh", "jeddah", "saudi"]} cities={[{ name: "الرياض", href: "/ar/web-design-company-riyadh" }, { name: "جدة", href: "/ar/web-design-company-jeddah" }]} />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
