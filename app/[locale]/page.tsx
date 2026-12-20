import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SITE_URL } from "@/lib/site";
import { ORG_ID, WEBSITE_ID, organizationNode, websiteNode, personNode } from "@/lib/schema";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { i18nAlternates, localizedPath } from "@/i18n/seo";
import JsonLd from "@/components/JsonLd";
import AuditBanner from "@/components/AuditBanner";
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
import Pricing from "@/components/home/Pricing";
import Contact from "@/components/Contact";
import FeaturedCaseStudy from "@/components/case-study/FeaturedCaseStudy";
import { offerCatalogNode } from "@/lib/schema";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!hasLocale(routing.locales, raw)) return {};
  const locale = raw as Locale;
  const t = await getTranslations({ locale, namespace: "Meta" });
  const { alternates, openGraph } = i18nAlternates(locale, "/");
  return {
    title: { absolute: t("homeTitle") },
    description: t("homeDescription"),
    alternates,
    openGraph: {
      ...openGraph,
      title: t("homeTitle"),
      description: t("ogDescription"),
      type: "website",
    },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale: raw } = await params;
  if (!hasLocale(routing.locales, raw)) notFound();
  const locale = raw as Locale;
  setRequestLocale(locale);
  const [t, tp] = await Promise.all([getTranslations("Meta"), getTranslations("Pricing")]);
  const url = `${SITE_URL}/${locale}`;

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      websiteNode(),
      personNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t("homeTitle"),
        description: t("homeDescription"),
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
      offerCatalogNode(locale, `${url}#pricing`, tp("eyebrow"), (k) => ({
        name: tp(`packages.${k}.name`),
        description: (tp.raw(`packages.${k}.features`) as string[]).join(", "),
      })),
    ],
  };

  return (
    <div className="bg-night-950">
      <JsonLd data={homeJsonLd} />
      <div className="relative">
        <AuditBanner locale={locale} />
        <Hero />
      </div>
      <ClientStrip />
      <Services />
      <Work />
      <FeaturedCaseStudy locale={locale} />
      <Stats />
      <Pricing moreHref={localizedPath(locale, "/pricing")} />
      <Process />
      <About />
      <Testimonials />
      <LatestPosts locale={locale} />
      <FinalCta />
      <Contact />
      <FloatingSocials />
    </div>
  );
}
