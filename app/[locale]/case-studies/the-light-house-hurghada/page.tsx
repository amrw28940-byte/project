import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check, Gauge, Layers, Monitor, Palette, Search, Smartphone, Target } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import JsonLd from "@/components/JsonLd";
import { ButtonLink, Container, Eyebrow, ForwardArrow, OutArrow, SectionHeading, cx } from "@/components/ui";
import BrowserFrame from "@/components/case-study/BrowserFrame";
import ScoreRing, { AgenticBadge } from "@/components/case-study/ScoreRing";
import { OG_LOCALE, isAvailable, type Locale } from "@/i18n/routing";
import { i18nAlternates, localizedPath } from "@/i18n/seo";
import { LIGHT_HOUSE, loadLightHouse, type MetricSet, type ScoreSet } from "@/lib/case-studies";
import { contentStaticParams } from "@/lib/content-page";
import { whatsappLink } from "@/lib/nav";
import { ORG_ID, PERSON_ID, breadcrumbNode, organizationNode, personNode } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

type Content = Awaited<ReturnType<typeof loadLightHouse>>;
type Device = "mobile" | "desktop";

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(LIGHT_HOUSE.href);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/case-studies/the-light-house-hurghada">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = await loadLightHouse(locale);
  const { alternates, openGraph } = i18nAlternates(locale, LIGHT_HOUSE.href);
  const image = { url: absoluteUrl(LIGHT_HOUSE.image.src), width: LIGHT_HOUSE.image.width, height: LIGHT_HOUSE.image.height, alt: c.meta.imageAlt };
  return {
    title: c.meta.title,
    description: c.meta.description,
    authors: [{ name: "Amr Salem" }],
    alternates,
    openGraph: {
      ...openGraph,
      title: c.meta.ogTitle,
      description: c.meta.ogDescription,
      type: "article",
      publishedTime: LIGHT_HOUSE.published,
      locale: OG_LOCALE[locale],
      images: [image],
    },
    twitter: { card: "summary_large_image", title: c.meta.ogTitle, description: c.meta.ogDescription, images: [image.url] },
  };
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-sm leading-7 text-white/85">
          <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand-300" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Story({
  id,
  icon: Icon,
  title,
  body,
  children,
  tinted,
}: {
  id: string;
  icon: typeof Target;
  title: string;
  body: readonly string[];
  children?: React.ReactNode;
  tinted?: boolean;
}) {
  return (
    <section aria-labelledby={id} className={cx("py-16 sm:py-24", tinted && "bg-night-900")}>
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="reveal flex flex-col items-start gap-4">
          <span className="grid size-12 place-items-center rounded-2xl border border-brand-400/25 bg-brand-400/[0.08] text-brand-300">
            <Icon aria-hidden className="size-6" />
          </span>
          <h2 id={id} className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="reveal flex flex-col gap-6">
          {body.map((p) => (
            <p key={p} className="text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
              {p}
            </p>
          ))}
          {children}
        </div>
      </Container>
    </section>
  );
}

function DeviceCard({ device, c }: { device: Device; c: Content }) {
  const s: ScoreSet = LIGHT_HOUSE.scores[device];
  const m: MetricSet = LIGHT_HOUSE.metrics[device];
  const shot = LIGHT_HOUSE.shots[device];
  const Icon = device === "mobile" ? Smartphone : Monitor;
  const metrics = [
    { label: c.scores.fcp, value: m.fcp, unit: c.scores.seconds },
    { label: c.scores.lcp, value: m.lcp, unit: c.scores.seconds },
    { label: c.scores.tbt, value: m.tbt, unit: c.scores.ms },
    { label: c.scores.cls, value: m.cls, unit: "" },
  ];
  return (
    <article className="reveal flex flex-col gap-7 rounded-card border border-white/[0.08] bg-night-950/60 p-6 sm:p-8">
      <h3 className="flex items-center gap-3 text-xl font-semibold">
        <Icon aria-hidden className="size-5 text-brand-300" />
        {c.scores[device]}
      </h3>
      <div className="grid grid-cols-3 gap-4 sm:grid-cols-5">
        <ScoreRing score={s.performance} label={c.scores.performance} size="sm" />
        <ScoreRing score={s.accessibility} label={c.scores.accessibility} size="sm" />
        <ScoreRing score={s.bestPractices} label={c.scores.bestPractices} size="sm" />
        <ScoreRing score={s.seo} label={c.scores.seo} size="sm" />
        <AgenticBadge value={s.agentic} label={c.scores.agentic} />
      </div>
      <div>
        <p className="mb-3 text-sm font-semibold text-white/90">{c.scores.metricsTitle}</p>
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.08]">
          {metrics.map((x, i) => (
            <div key={x.label} className={cx("flex flex-col gap-1 p-4", i % 2 === 1 && "border-s border-white/[0.08]", i > 1 && "border-t border-white/[0.08]")}>
              <dt className="font-mono text-[11px] text-subtle" dir="ltr">{x.label}</dt>
              <dd className="flex items-baseline gap-1.5 text-white" dir="ltr">
                <span className="font-mono text-xl font-semibold">{x.value}</span>
                {x.unit ? <span className="text-sm text-white/70" dir="auto">{x.unit}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Image
        src={shot.src}
        alt={device === "mobile" ? c.meta.mobileShotAlt : c.meta.desktopShotAlt}
        width={shot.width}
        height={shot.height}
        sizes="(min-width: 1024px) 560px, 100vw"
        className="h-auto w-full rounded-2xl border border-white/[0.08] bg-white"
      />
    </article>
  );
}

export default async function LightHouseCaseStudyPage({ params }: PageProps<"/[locale]/case-studies/the-light-house-hurghada">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [c, tn, tc] = await Promise.all([loadLightHouse(locale), getTranslations("Nav"), getTranslations("Common")]);
  const path = localizedPath(locale, LIGHT_HOUSE.href);
  const url = absoluteUrl(path);
  const projectsHref = isAvailable("/projects", locale) ? localizedPath(locale, "/projects") : null;
  const d = LIGHT_HOUSE.scores.desktop;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      personNode(),
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: c.meta.title,
        description: c.meta.description,
        image: absoluteUrl(LIGHT_HOUSE.image.src),
        datePublished: LIGHT_HOUSE.published,
        dateModified: LIGHT_HOUSE.published,
        inLanguage: locale,
        url,
        mainEntityOfPage: url,
        author: { "@id": PERSON_ID },
        publisher: { "@id": ORG_ID },
        about: { "@id": `${url}#work` },
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: "The Light House Diving Center website",
        url: LIGHT_HOUSE.url,
        image: absoluteUrl(LIGHT_HOUSE.image.src),
        creator: { "@id": PERSON_ID },
        inLanguage: ["en", "de", "fr", "pl"],
        keywords: "Next.js, Sanity CMS, next-intl, Technical SEO",
        sourceOrganization: { "@type": "Organization", name: "The Light House Diving Center", url: LIGHT_HOUSE.url },
        locationCreated: { "@type": "Place", name: "Hurghada, Egypt" },
      },
      breadcrumbNode([
        { name: tn("home"), path: `/${locale}` },
        ...(projectsHref ? [{ name: tn("work"), path: projectsHref }] : []),
        { name: c.meta.breadcrumb, path },
      ]),
    ],
  };

  return (
    <article className="bg-night-950 text-white">
      <JsonLd data={jsonLd} />

      <header className="grain relative isolate overflow-hidden pb-16 pt-[68px] sm:pb-24">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
        <div aria-hidden className="absolute -top-48 start-1/4 -z-10 size-[42rem] bg-[radial-gradient(closest-side,rgb(16_185_129/0.16),transparent)]" />
        <Container className="pt-14 sm:pt-20">
          <nav aria-label={c.meta.breadcrumb} className="mb-8 flex flex-wrap items-center gap-2 text-xs text-subtle">
            <a href={`/${locale}`} className="hover:text-white">{tn("home")}</a>
            <span aria-hidden>/</span>
            {projectsHref ? (
              <>
                <a href={projectsHref} className="hover:text-white">{tn("work")}</a>
                <span aria-hidden>/</span>
              </>
            ) : null}
            <span className="text-white/70">{c.meta.breadcrumb}</span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
            <div className="flex flex-col items-start gap-7">
              <Eyebrow>{c.hero.eyebrow}</Eyebrow>
              <h1 className="text-[2.1rem] font-bold leading-[1.2] tracking-tight text-balance sm:text-5xl">
                {c.hero.title} <span className="text-gradient">{c.hero.highlight}</span>
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg sm:leading-9">{c.hero.lead}</p>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <ButtonLink href={whatsappLink(c.cta.message)} external size="lg">
                  <FaWhatsapp aria-hidden className="size-5" />
                  {c.hero.cta}
                </ButtonLink>
                <ButtonLink href={LIGHT_HOUSE.url} external variant="ghost" size="lg">
                  {c.hero.visit}
                  <OutArrow className="size-4" />
                </ButtonLink>
              </div>
            </div>
            <BrowserFrame
              src={LIGHT_HOUSE.image.src}
              width={LIGHT_HOUSE.image.width}
              height={LIGHT_HOUSE.image.height}
              alt={c.meta.imageAlt}
              domain="thelighthousee.com"
              sizes="(min-width: 1024px) 600px, 100vw"
              priority
            />
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="reveal rounded-card border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
              <p className="mb-6 text-sm font-semibold text-white/90">{c.scores.title} · {c.scores.desktop}</p>
              <div className="grid grid-cols-3 gap-4 sm:grid-cols-5">
                <ScoreRing score={d.performance} label={c.scores.performance} />
                <ScoreRing score={d.accessibility} label={c.scores.accessibility} />
                <ScoreRing score={d.bestPractices} label={c.scores.bestPractices} />
                <ScoreRing score={d.seo} label={c.scores.seo} />
                <AgenticBadge value={d.agentic} label={c.scores.agentic} />
              </div>
            </div>
            <dl className="reveal grid gap-px overflow-hidden rounded-card border border-white/[0.08] bg-white/[0.08]">
              {c.hero.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-4 bg-night-950 px-5 py-3.5">
                  <dt className="text-xs text-subtle">{f.label}</dt>
                  <dd className="text-end text-sm font-medium text-white/90">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </header>

      <Story id="challenge" icon={Target} title={c.challenge.title} body={c.challenge.body} tinted>
        <BulletList items={c.challenge.points} />
      </Story>

      <Story id="research" icon={Search} title={c.research.title} body={c.research.body}>
        <BulletList items={c.research.points} />
      </Story>

      <Story id="nextjs" icon={Layers} title={c.nextjs.title} body={c.nextjs.body} tinted>
        <ul className="grid gap-4 sm:grid-cols-2">
          {c.nextjs.points.map((p) => (
            <li key={p.title} className="rounded-2xl border border-white/[0.08] bg-night-950/60 p-5">
              <h3 className="mb-2 font-semibold">{p.title}</h3>
              <p className="text-sm leading-7 text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Story>

      <Story id="identity" icon={Palette} title={c.identity.title} body={c.identity.body}>
        <BulletList items={c.identity.points} />
      </Story>

      <section aria-labelledby="seo" className="bg-night-900 py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="reveal flex flex-col items-start gap-4">
              <span className="grid size-12 place-items-center rounded-2xl border border-brand-400/25 bg-brand-400/[0.08] text-brand-300">
                <Gauge aria-hidden className="size-6" />
              </span>
              <h2 id="seo" className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-4xl">
                {c.seo.title}
              </h2>
            </div>
            <div className="reveal flex flex-col gap-6">
              {c.seo.body.map((p) => (
                <p key={p} className="text-base leading-8 text-white/80 sm:text-lg sm:leading-9">{p}</p>
              ))}
            </div>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <DeviceCard device="mobile" c={c} />
            <DeviceCard device="desktop" c={c} />
          </div>
          <p className="mt-6 text-xs text-subtle">{c.scores.source}</p>
        </Container>
      </section>

      <section aria-labelledby="features" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="features" title={c.features.title} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.features.items.map((f, i) => (
              <li key={f.title} className="reveal flex gap-5 rounded-card border border-white/[0.08] bg-white/[0.02] p-6">
                <span className="font-mono text-sm text-brand-300/80" dir="ltr">0{i + 1}</span>
                <div>
                  <h3 className="mb-2 font-semibold">{f.title}</h3>
                  <p className="text-sm leading-7 text-muted">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="case-cta" className="pb-24 sm:pb-32">
        <Container>
          <div className="reveal relative overflow-hidden rounded-[2rem] border border-brand-400/20 bg-gradient-to-br from-night-800 via-night-900 to-night-950 px-6 py-14 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(52_211_153/0.2),transparent)]" />
            <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7">
              <h2 id="case-cta" className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-5xl sm:leading-[1.2]">
                {c.cta.title} <span className="text-gradient">{c.cta.highlight}</span>
              </h2>
              <p className="max-w-xl text-base leading-8 text-muted sm:text-lg">{c.cta.lead}</p>
              <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <ButtonLink href={whatsappLink(c.cta.message)} external size="lg" aria-label={`${c.cta.primary} (${tc("newTab")})`}>
                  <FaWhatsapp aria-hidden className="size-5" />
                  {c.cta.primary}
                </ButtonLink>
                {projectsHref ? (
                  <ButtonLink href={projectsHref} variant="ghost" size="lg">
                    {c.cta.secondary}
                    <ForwardArrow />
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}
