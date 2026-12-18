import type { Metadata } from 'next';
import { ORG_ID, organizationNode, breadcrumbNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import LocalShowcase from "@/components/LocalShowcase";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import RiyadhDesignClient from './RiyadhDesignClient';
import AreaLinks from "@/components/AreaLinks";

import { FAQS } from "./faqs";
export const metadata: Metadata = {
  title: 'شركة تصميم مواقع في الرياض: مواقع ومتاجر سريعة بـ Next.js',
  description: 'شركة تصميم مواقع الكترونية في الرياض: مواقع شركات ومتاجر سريعة لأحياء العليا والملقا والياسمين والنرجس، مع ربط مدى وتابي وتمارا وتصدر نتائج جوجل.',
  keywords: [
    'شركة تصميم مواقع الكترونية في الرياض',
    'تصميم مواقع الرياض',
    'أفضل شركة تصميم مواقع في الرياض',
    'شركة برمجة مواقع بالرياض',
    'تصميم متجر الكتروني الرياض',
    'تصميم مواقع شركات الرياض',
    'تطوير مواقع Next.js الرياض',
    'تصميم مواقع ووردبريس الرياض',
    'شركة سيو في الرياض',
    'تحسين محركات البحث الرياض',
    'تصميم صفحات هبوط الرياض',
    'ربط بوابات الدفع مدى وتابي وتمارا الرياض',
    'عمرو سالم لتصميم المواقع الرياض'
  ],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/ar/web-design-company-riyadh',
  },
  openGraph: {
    title: 'شركة تصميم مواقع الكترونية في الرياض | واجهات رقمية تليق بالعاصمة',
    description: 'نبتكر للشركات والمؤسسات والمتاجر في الرياض منصات رقمية فائقة السرعة والأمان، متوافقة مع أنظمة الدفع والشحن السعودية ومعايير السيو القياسية.',
    url: '/ar/web-design-company-riyadh',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function WebsiteDesignRiyadhPage() {
  setRequestLocale("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      breadcrumbNode([
        { name: "الرئيسية", path: "/ar" },
        { name: "الرياض", path: "/ar/web-design-company-riyadh" },
      ]),
      {
        "@type": "Service",
        "provider": { "@id": ORG_ID },
        "name": "شركة تصميم مواقع الكترونية في الرياض - عمرو سالم",
        "description": "تصميم وبرمجة المواقع الإلكترونية والمتاجر الرقمية للشركات والمؤسسات في مدينة الرياض بأحدث تقنيات الويب Next.js و WordPress مع تهيئة كاملة لمحركات البحث SEO.",
        "url": `${SITE_URL}/ar/web-design-company-riyadh`,
        "areaServed": [
          { "@type": "City", "name": "Riyadh" },
          { "@type": "AdministrativeArea", "name": "Al Malqa, Riyadh" },
          { "@type": "AdministrativeArea", "name": "Al Olaya, Riyadh" },
          { "@type": "AdministrativeArea", "name": "Al Yasmin, Riyadh" },
          { "@type": "AdministrativeArea", "name": "Al Narjis, Riyadh" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات تصميم وتطوير المواقع في الرياض",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم مواقع الشركات القابضة والمؤسسات في الرياض"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "برمجة مواقع خاصة بتقنية Next.js في الرياض"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "تصميم المتاجر الإلكترونية وربط مدى وتابي وتمارا في الرياض"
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
      <RiyadhDesignClient />
      <LocalShowcase pricingHeading="أسعار تصميم المواقع في الرياض" />
      <AreaLinks place="الرياض" regions={["riyadh"]} />
    </>
  );
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "ar" }];
}
