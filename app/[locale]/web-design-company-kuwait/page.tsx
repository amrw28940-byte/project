import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import KuwaitDesignClient from './KuwaitDesignClient';
import AreaLinks from "@/components/AreaLinks";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في الكويت: مواقع ومتاجر سريعة بـ Next.js',
  description: 'شركة تصميم مواقع الكترونية في الكويت: مواقع شركات ومتاجر سريعة للعاصمة وحولي والسالمية والفروانية، مع ربط كي نت وماي فاتورة وتصدر نتائج جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في الكويت',
    'شركة تصميم مواقع بالكويت',
    'تصميم مواقع الكويت',
    'أفضل شركة تصميم مواقع في الكويت',
    'تصميم متجر الكتروني الكويت',
    'برمجة مواقع في الكويت',
    'ربط كي نت للمواقع الكويت',
    'تصميم مواقع شركات الكويت',
    'تطوير مواقع Next.js الكويت',
    'تصميم مواقع ووردبريس الكويت',
    'شركة سيو في الكويت',
    'تصميم مواقع حولي والسالمية',
    'تصميم مواقع الفروانية والجهراء',
    'عمرو سالم لتصميم المواقع الكويت'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-kuwait',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في الكويت | حلول رقمية بمعايير عالمية',
    description: 'نبتكر للشركات، العيادات، والمتاجر في دولة الكويت منصات رقمية فائقة السرعة والأمان، متكاملة مع الدفع عبر KNET وماي فاتورة ومهيأة لتصدر نتائج جوجل.',
    url: '/ar/web-design-company-kuwait',
    siteName: SITE_NAME,
    locale: 'ar_KW',
    type: 'website',
  },
};

export default function WebsiteDesignKuwaitPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "الكويت", path: "/ar/web-design-company-kuwait" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في الكويت - عمرو سالم",
        "description": "تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية للشركات والمؤسسات والعيادات في دولة الكويت بأحدث تقنيات الويب Next.js و WordPress مع ربط KNET وتهيئة كاملة لمحركات البحث SEO.",
        "url": `${SITE_URL}/ar/web-design-company-kuwait`,
        "areaServed": [
          { "@type": "Country", "name": "Kuwait" },
          { "@type": "City", "name": "Kuwait City" },
          { "@type": "AdministrativeArea", "name": "Hawalli" },
          { "@type": "AdministrativeArea", "name": "Salmiya" },
          { "@type": "AdministrativeArea", "name": "Farwaniya" },
          { "@type": "AdministrativeArea", "name": "Al Jahra" },
          { "@type": "AdministrativeArea", "name": "Al Ahmadi" },
          { "@type": "AdministrativeArea", "name": "Mubarak Al-Kabeer" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في الكويت",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات والمؤسسات والعيادات في الكويت"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "برمجة مواقع خاصة فائقة السرعة بتقنية Next.js في الكويت"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم المتاجر الإلكترونية وربط كي نت KNET وماي فاتورة في الكويت"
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
      <KuwaitDesignClient />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في الكويت" />
      <AreaLinks place="الكويت" regions={["kuwait"]} />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
