import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChevronDown, GraduationCap, KeyRound, LifeBuoy, Smartphone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import JsonLd from "@/components/JsonLd";
import Pricing from "@/components/home/Pricing";
import { ButtonLink, Container, Eyebrow, ForwardArrow, SectionHeading } from "@/components/ui";
import { OG_LOCALE, isAvailable, type Locale } from "@/i18n/routing";
import { i18nAlternates, localizedPath } from "@/i18n/seo";
import { LIGHT_HOUSE } from "@/lib/case-studies";
import { contentStaticParams } from "@/lib/content-page";
import { whatsappLink } from "@/lib/nav";
import { PRICES, formatPrice } from "@/lib/pricing";
import { PRICING_HREF, loadPricingPage } from "@/lib/pricing-page";
import { ORG_ID, WEBSITE_ID, breadcrumbNode, offerCatalogNode, organizationNode } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import type { PackageKey } from "@/lib/pricing";

const INCLUDED_ICONS = [KeyRound, Smartphone, GraduationCap, LifeBuoy];

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(PRICING_HREF);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/pricing">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = await loadPricingPage(locale);
  const { alternates, openGraph } = i18nAlternates(locale, PRICING_HREF);
  return {
    title: c.meta.title,
    description: c.meta.description,
    authors: [{ name: "Amr Salem" }],
    alternates,
    openGraph: { ...openGraph, title: c.meta.ogTitle, description: c.meta.ogDescription, type: "website", locale: OG_LOCALE[locale] },
    twitter: { card: "summary_large_image", title: c.meta.ogTitle, description: c.meta.ogDescription },
  };
}

export default async function PricingPage({ params }: PageProps<"/[locale]/pricing">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [c, tn, tp] = await Promise.all([loadPricingPage(locale), getTranslations("Nav"), getTranslations("Pricing")]);
  const path = localizedPath(locale, PRICING_HREF);
  const url = absoluteUrl(path);
  const caseHref = isAvailable(LIGHT_HOUSE.href, locale) ? localizedPath(locale, LIGHT_HOUSE.href) : null;
  const prices = PRICES[locale];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: c.meta.title,
        description: c.meta.description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        mainEntity: { "@id": `${url}#pricing` },
      },
      offerCatalogNode(locale, `${url}#pricing`, c.meta.catalogName, (k) => ({
        name: tp(`packages.${k}.name`),
        description: (tp.raw(`packages.${k}.features`) as string[]).join(", "),
      })),
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: locale,
        mainEntity: c.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      breadcrumbNode([
        { name: tn("home"), path: `/${locale}` },
        { name: c.meta.breadcrumb, path },
      ]),
    ],
  };

  return (
    <div className="bg-night-950 text-white">
      <JsonLd data={jsonLd} />

      <header className="grain relative isolate overflow-hidden pb-6 pt-[68px]">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
        <div aria-hidden className="absolute -top-48 left-1/2 -z-10 size-[42rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(16_185_129/0.16),transparent)]" />
        <Container className="pt-14 sm:pt-20">
          <nav aria-label={c.meta.breadcrumb} className="mb-8 flex flex-wrap items-center justify-center gap-2 text-xs text-subtle">
            <a href={`/${locale}`} className="hover:text-white">{tn("home")}</a>
            <span aria-hidden>/</span>
            <span className="text-white/70">{c.meta.breadcrumb}</span>
          </nav>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center">
            <Eyebrow>{c.hero.eyebrow}</Eyebrow>
            <h1 className="text-[2.1rem] font-bold leading-[1.2] tracking-tight text-balance sm:text-5xl">
              {c.hero.title} <span className="text-gradient">{c.hero.highlight}</span>
            </h1>
            <p className="text-base leading-8 text-muted sm:text-lg sm:leading-9">{c.hero.lead}</p>
            <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href={whatsappLink(c.cta.message)} external size="lg">
                <FaWhatsapp aria-hidden className="size-5" />
                {c.hero.cta}
              </ButtonLink>
              <ButtonLink href="#packages" variant="ghost" size="lg">
                {c.hero.compare}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </header>

      <Pricing id="packages" />

      <section aria-labelledby="choose" className="bg-night-900 py-16 sm:py-24">
        <Container>
          <SectionHeading id="choose" title={c.choose.title} lead={c.choose.lead} />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {c.choose.items.map((item) => {
              const key = item.pkg as PackageKey;
              return (
                <li key={key} className="reveal flex flex-col gap-4 rounded-card border border-white/[0.08] bg-night-950/60 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-brand-300">{tp(`packages.${key}.name`)}</span>
                    <span className="font-mono text-lg font-semibold text-white" dir="ltr">{formatPrice(locale, prices[key])}</span>
                  </div>
                  <h3 className="text-xl font-semibold leading-8">{item.title}</h3>
                  <p className="text-sm leading-7 text-muted">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="included" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="included" title={c.included.title} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.included.items.map((item, i) => {
              const Icon = INCLUDED_ICONS[i % INCLUDED_ICONS.length];
              return (
                <li key={item.title} className="reveal flex flex-col gap-4 rounded-card border border-white/[0.08] bg-white/[0.02] p-6">
                  <span className="grid size-11 place-items-center rounded-2xl border border-brand-400/25 bg-brand-400/[0.08] text-brand-300">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm leading-7 text-muted">{item.text}</p>
                </li>
              );
            })}
          </ul>
          {caseHref ? (
            <div className="reveal mt-10 flex flex-col items-start gap-5 rounded-card border border-brand-400/20 bg-brand-400/[0.05] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold">{c.proof.title}</h3>
                <p className="max-w-2xl text-sm leading-7 text-white/80">{c.proof.text}</p>
              </div>
              <ButtonLink href={caseHref} variant="ghost" size="lg" className="shrink-0">
                {c.proof.link}
                <ForwardArrow />
              </ButtonLink>
            </div>
          ) : null}
        </Container>
      </section>

      <section aria-labelledby="pricing-faq" className="bg-night-900 py-16 sm:py-24">
        <Container className="max-w-4xl">
          <SectionHeading id="pricing-faq" align="center" title={c.faq.title} />
          <div className="mt-10 flex flex-col gap-3">
            {c.faq.items.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-white/[0.08] bg-night-950/60 open:border-brand-400/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold transition hover:text-brand-300 sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <ChevronDown aria-hidden className="size-5 shrink-0 text-brand-300 transition-transform group-open:rotate-180" />
                </summary>
                <p className="border-t border-white/[0.06] px-5 pb-6 pt-4 leading-8 text-white/80 sm:px-6">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="pricing-cta" className="py-24 sm:py-32">
        <Container>
          <div className="reveal relative overflow-hidden rounded-[2rem] border border-brand-400/20 bg-gradient-to-br from-night-800 via-night-900 to-night-950 px-6 py-14 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(52_211_153/0.2),transparent)]" />
            <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7">
              <h2 id="pricing-cta" className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-5xl sm:leading-[1.2]">
                {c.cta.title} <span className="text-gradient">{c.cta.highlight}</span>
              </h2>
              <p className="max-w-xl text-base leading-8 text-muted sm:text-lg">{c.cta.lead}</p>
              <ButtonLink href={whatsappLink(c.cta.message)} external size="lg">
                <FaWhatsapp aria-hidden className="size-5" />
                {c.cta.primary}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
