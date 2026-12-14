import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getTranslations } from "next-intl/server";
import type { Market } from "@/content/markets";
import { CITY_LABELS, findCity, type City } from "@/content/cities";
import { whatsappLink } from "@/lib/nav";
import { ButtonLink, Container, Eyebrow, ForwardArrow, SectionHeading } from "@/components/ui";
import Tilt3D from "@/components/Tilt3D";
import LocalShowcase from "@/components/LocalShowcase";
import Process from "@/components/home/Process";
import Contact from "@/components/Contact";
import FloatingSocials from "@/components/FloatingSocials";

type Props = { city: City; market: Market; cityPath: (c: City) => string; marketPath: string };

export default async function CityView({ city, market, cityPath, marketPath }: Props) {
  const [t, tc, tn] = await Promise.all([getTranslations("Markets"), getTranslations("Common"), getTranslations("Nav")]);
  const L = CITY_LABELS[city.locale];
  const nearby = city.nearby.map((s) => findCity(city.locale, s)).filter((c): c is City => Boolean(c));

  return (
    <div className="bg-night-950 text-white">
      <section className="grain relative isolate overflow-hidden pb-20 pt-[68px]">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
        <div aria-hidden className="absolute -top-48 start-1/4 -z-10 size-[42rem] bg-[radial-gradient(closest-side,rgb(16_185_129/0.16),transparent)]" />
        <Container className="grid items-end gap-10 pt-16 sm:pt-24 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="flex flex-col items-start gap-7">
            <nav aria-label="Breadcrumb" className="text-sm text-subtle">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href={`/${city.locale}`} className="hover:text-white">
                    {tn("home")}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href={marketPath} className="hover:text-white">
                    {market.navLabel}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-white/80">
                  {city.name}
                </li>
              </ol>
            </nav>
            <Eyebrow>{city.eyebrow}</Eyebrow>
            <h1 className="text-[2.3rem] font-bold leading-[1.15] tracking-tight text-balance sm:text-6xl">
              {city.h1} <span className="text-gradient">{city.h1Highlight}</span>
            </h1>
            <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg sm:leading-9">{city.lead}</p>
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
              preload
              className="object-contain object-bottom drop-shadow-[0_25px_35px_rgb(0_0_0/0.55)] [transform:translateZ(40px)]"
            />
          </Tilt3D>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid max-w-5xl gap-6 text-base leading-8 text-white/80 sm:text-lg sm:leading-9 lg:grid-cols-2">
          {city.intro.map((p) => (
            <p key={p} className="reveal">
              {p}
            </p>
          ))}
        </Container>
      </section>

      <section aria-labelledby="sectors-title" className="bg-night-900 py-20 sm:py-28">
        <Container>
          <SectionHeading id="sectors-title" title={L.sectorsTitle(city.name)} />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {city.sectors.map((s, i) => (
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

      <section aria-labelledby="why-title" className="py-16 sm:py-20">
        <Container>
          <SectionHeading id="why-title" title={t("whyTitle")} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {market.why.map((w) => (
              <li key={w.title} className="reveal rounded-card border border-white/[0.08] bg-white/[0.02] p-7">
                <h3 className="mb-3 text-lg font-semibold">{w.title}</h3>
                <p className="text-sm leading-7 text-muted">{w.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="local-title" className="pb-20 sm:pb-28">
        <Container className="max-w-4xl text-center">
          <SectionHeading id="local-title" align="center" title={L.localTitle(city.name)} lead={L.localLead(city.name)} />
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {city.landmarks.map((l) => (
              <li key={l} className="rounded-full border border-brand-400/25 bg-brand-400/[0.06] px-4 py-2 text-sm text-white/85">
                {l}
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
            {city.faq.map((f) => (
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

      <section aria-labelledby="nearby-title" className="border-t border-white/[0.06] py-16">
        <Container>
          <h2 id="nearby-title" className="mb-6 text-xl font-semibold">
            {L.nearbyTitle}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {nearby.map((c) => (
              <li key={c.slug}>
                <Link
                  href={cityPath(c)}
                  className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/80 transition hover:border-brand-400/50 hover:text-white"
                >
                  {c.eyebrow}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={marketPath}
                className="inline-flex rounded-full border border-brand-400/40 bg-brand-400/10 px-4 py-2 text-sm text-brand-200 transition hover:text-white"
              >
                {market.navLabel}
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      <Contact />
      <FloatingSocials />
    </div>
  );
}
