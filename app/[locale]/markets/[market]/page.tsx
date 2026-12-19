import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MARKETS, findMarket, type Market } from "@/content/markets";
import { CITIES, CITY_LABELS, citiesOfMarket, findCity, type City } from "@/content/cities";
import Link from "next/link";
import CityView from "./CityView";
import { OG_LOCALE, type Locale } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { absoluteUrl } from "@/lib/site";
import { ORG_ID, WEBSITE_ID, breadcrumbNode, offerCatalogNode, organizationNode } from "@/lib/schema";
import { whatsappLink } from "@/lib/nav";
import { ButtonLink, Container, Eyebrow, ForwardArrow, SectionHeading } from "@/components/ui";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import Tilt3D from "@/components/Tilt3D";
import LocalShowcase from "@/components/LocalShowcase";
import Process from "@/components/home/Process";
import Contact from "@/components/Contact";
import FloatingSocials from "@/components/FloatingSocials";

export const dynamicParams = false;
export function generateStaticParams() {
  return [...MARKETS, ...CITIES].map((m) => ({ locale: m.locale, market: m.slug }));
}

const marketPath = (m: Market | City) => getPathname({ locale: m.locale, href: { pathname: "/markets/[market]", params: { market: m.slug } } });

export async function generateMetadata({ params }: PageProps<"/[locale]/markets/[market]">): Promise<Metadata> {
  const { locale, market: slug } = await params;
  const city = findCity(locale, slug);
  if (city) {
    const path = marketPath(city);
    return {
      title: { absolute: city.metaTitle },
      description: city.metaDescription,
      alternates: { canonical: path },
      openGraph: { title: city.metaTitle, description: city.metaDescription, url: path, locale: OG_LOCALE[city.locale], type: "website" },
    };
  }
  const m = findMarket(locale, slug);
  if (!m) return {};
  const siblings = MARKETS.filter((x) => x.locale === m.locale);
  const languages = siblings.length > 1 ? { ...Object.fromEntries(siblings.map((x) => [x.hreflang, marketPath(x)])), "x-default": marketPath(siblings[0]) } : undefined;
  const path = marketPath(m);
  return {
    title: m.metaTitle,
    description: m.metaDescription,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: { title: m.metaTitle, description: m.metaDescription, url: path, locale: OG_LOCALE[m.locale], type: "website" },
  };
}

export default async function MarketPage({ params }: PageProps<"/[locale]/markets/[market]">) {
  const { locale, market: slug } = await params;
  const city = findCity(locale, slug);
  if (city) {
    const parent = findMarket(locale, city.market);
    if (!parent) notFound();
    setRequestLocale(locale);
    return <CityPage city={city} market={parent} />;
  }
  const m = findMarket(locale, slug);
  if (!m) notFound();
  setRequestLocale(locale);
  const cities = citiesOfMarket(locale, m.slug);
  const [t, tc, tp, tn] = await Promise.all([
    getTranslations("Markets"),
    getTranslations("Common"),
    getTranslations("Pricing"),
    getTranslations("Nav"),
  ]);
  const url = absoluteUrl(marketPath(m));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: m.metaTitle,
        description: m.metaDescription,
        inLanguage: m.hreflang,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${m.h1} ${m.h1Highlight}`,
        serviceType: "Web design and development",
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: m.countryName },
        hasOfferCatalog: offerCatalogNode(locale as Locale, `${url}#pricing`, t("pricingTitle"), (k) => ({
          name: tp(`packages.${k}.name`),
          description: (tp.raw(`packages.${k}.features`) as string[]).join(", "),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: m.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      breadcrumbNode([
        { name: tn("home"), path: `/${locale}` },
        { name: m.navLabel, path: marketPath(m) },
      ]),
    ],
  };

  return (
    <div className="bg-night-950 text-white">
      <JsonLd data={jsonLd} />

      <section className="grain relative isolate overflow-hidden pb-20 pt-[68px]">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
        <div aria-hidden className="absolute -top-48 start-1/4 -z-10 size-[42rem] bg-[radial-gradient(closest-side,rgb(16_185_129/0.16),transparent)]" />
        <Container className="grid items-end gap-10 pt-16 sm:pt-24 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="flex flex-col items-start gap-7">
          <Eyebrow>{m.eyebrow}</Eyebrow>
          <h1 className="text-[2.3rem] font-bold leading-[1.15] tracking-tight text-balance sm:text-6xl">
            {m.h1} <span className="text-gradient">{m.h1Highlight}</span>
          </h1>
          <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg sm:leading-9">{m.lead}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href={whatsappLink(tc("consultMessage"))} external size="lg">
              <FaWhatsapp aria-hidden className="size-5" />
              {tc("bookConsult")}
            </ButtonLink>
            <ButtonLink href="#pricing" variant="ghost" size="lg">
              {t("pricingTitle")}
              <ForwardArrow />
            </ButtonLink>
          </div>
          </div>
          <Tilt3D className="relative mx-auto hidden h-[560px] w-[205px] sm:block lg:h-[600px] lg:w-[220px]" max={8}>
            <div aria-hidden className="absolute -inset-x-24 bottom-0 top-1/4 rounded-full bg-[radial-gradient(closest-side,rgb(52_211_153/0.28),transparent)] [transform:translateZ(-60px)]" />
            <div aria-hidden className="absolute -inset-x-16 bottom-6 h-10 rounded-[100%] border border-brand-400/30 [transform:rotateX(70deg)_translateZ(-10px)]" />
            <Image
              src="/amr/amr-standing.webp"
              alt={t("imageAlt")}
              fill
              sizes="230px"
              className="object-contain object-bottom drop-shadow-[0_25px_35px_rgb(0_0_0/0.55)] [transform:translateZ(40px)]"
            />
          </Tilt3D>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid max-w-5xl gap-6 text-base leading-8 text-white/80 sm:text-lg sm:leading-9 lg:grid-cols-2">
          {m.intro.map((p) => (
            <p key={p} className="reveal">
              {p}
            </p>
          ))}
        </Container>
      </section>

      <section aria-labelledby="why-title" className="py-16 sm:py-20">
        <Container>
          <SectionHeading id="why-title" title={t("whyTitle")} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {m.why.map((w) => (
              <li key={w.title} className="reveal rounded-card border border-white/[0.08] bg-white/[0.02] p-7">
                <h3 className="mb-3 text-lg font-semibold">{w.title}</h3>
                <p className="text-sm leading-7 text-muted">{w.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="specifics-title" className="bg-night-900 py-20 sm:py-28">
        <Container>
          <SectionHeading id="specifics-title" title={m.specificsTitle} />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {m.specifics.map((s, i) => (
              <li key={s.title} className="reveal flex gap-5 rounded-card border border-white/[0.08] bg-night-950/60 p-7">
                <span className="font-mono text-sm text-brand-300/80" dir="ltr">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                  <p className="text-sm leading-7 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <LocalShowcase pricingHeading={t("pricingTitle")} />
      <Process />

      <section aria-labelledby="faq-title" className="py-20 sm:py-28">
        <Container className="max-w-3xl">
          <SectionHeading id="faq-title" align="center" title={t("faqTitle")} />
          <div className="mt-10 flex flex-col gap-3">
            {m.faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 open:border-brand-400/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <ChevronDown aria-hidden className="size-5 shrink-0 text-brand-300 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {cities.length > 0 ? (
        <section aria-labelledby="cities-title" className="border-t border-white/[0.06] py-20 sm:py-24">
          <Container>
            <SectionHeading id="cities-title" title={CITY_LABELS[m.locale].citiesTitle(m.countryName)} lead={CITY_LABELS[m.locale].citiesLead} />
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={marketPath(c)}
                    className="group flex h-full flex-col gap-1 rounded-card border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-brand-400/40"
                  >
                    <span className="font-semibold group-hover:text-brand-200">{c.eyebrow}</span>
                    <span className="text-sm text-muted">{c.landmarks.slice(0, 2).join(" · ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <Contact />
      <FloatingSocials />
    </div>
  );
}

async function CityPage({ city, market }: { city: City; market: Market }) {
  const tn = await getTranslations("Nav");
  const url = absoluteUrl(marketPath(city));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: city.metaTitle,
        description: city.metaDescription,
        inLanguage: city.locale,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${city.h1} ${city.h1Highlight}`,
        serviceType: "Web design and development",
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "City", name: city.nameEn, containedInPlace: { "@type": "Country", name: market.countryName } },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: city.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      breadcrumbNode([
        { name: tn("home"), path: `/${city.locale}` },
        { name: market.navLabel, path: marketPath(market) },
        { name: city.name, path: marketPath(city) },
      ]),
    ],
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <CityView city={city} market={market} cityPath={marketPath} marketPath={marketPath(market)} />
    </>
  );
}
