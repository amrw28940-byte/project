import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ORG_ID, WEBSITE_ID, organizationNode, websiteNode, personNode } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import FloatingSocials from "@/components/FloatingSocials";
import Hero from "@/components/home/Hero";
import ClientStrip from "@/components/home/ClientStrip";
import Services from "@/components/home/Services";
import Work from "@/components/home/Work";
import Stats from "@/components/home/Stats";
import Process from "@/components/home/Process";
import About from "@/components/home/About";
import Testimonials from "@/components/home/Testimonials";
import LatestPosts from "@/components/home/LatestPosts";
import FinalCta from "@/components/home/FinalCta";

const TITLE = `شركة تصميم مواقع وتحسين محركات البحث SEO | ${SITE_NAME}`;
const DESCRIPTION =
  "تصميم مواقع احترافية وتطوير مواقع Next.js سريعة ومتاجر إلكترونية متكاملة مع خدمات تحسين محركات البحث SEO لتصدّر نتائج جوجل في مصر والسعودية والإمارات والكويت.";

export const metadata: Metadata = {
  // الـ template مش بيتطبق على صفحة في نفس segment الـ root layout، فالعنوان هنا كامل
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: "نحول رؤيتك الرقمية إلى واقع ملموس بتصميم استثنائي وأداء فائق السرعة يضمن ظهورك في قمة محركات البحث.",
    url: "/",
    siteName: SITE_NAME,
    locale: "ar_SA",
    type: "website",
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    organizationNode(),
    websiteNode(),
    personNode(),
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "ar",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="bg-night-950">
      <JsonLd data={homeJsonLd} />
      <Hero />
      <ClientStrip />
      <Services />
      <Work />
      <Stats />
      <Process />
      <About />
      <Testimonials />
      <LatestPosts />
      <FinalCta />
      <FloatingSocials />
    </div>
  );
}
