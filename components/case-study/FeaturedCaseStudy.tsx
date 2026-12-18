import { Check } from "lucide-react";
import { ButtonLink, Container, Eyebrow, ForwardArrow, OutArrow } from "@/components/ui";
import { isAvailable, type Locale } from "@/i18n/routing";
import { localizedPath } from "@/i18n/seo";
import { LIGHT_HOUSE, loadLightHouse } from "@/lib/case-studies";
import BrowserFrame from "./BrowserFrame";
import ScoreRing, { AgenticBadge } from "./ScoreRing";

export default async function FeaturedCaseStudy({ locale, className }: { locale: Locale; className?: string }) {
  if (!isAvailable(LIGHT_HOUSE.href, locale)) return null;
  const c = await loadLightHouse(locale);
  const s = LIGHT_HOUSE.scores.desktop;
  const rings = [
    { score: s.performance, label: c.scores.performance },
    { score: s.accessibility, label: c.scores.accessibility },
    { score: s.bestPractices, label: c.scores.bestPractices },
    { score: s.seo, label: c.scores.seo },
  ];

  return (
    <section aria-labelledby="case-study-title" className={className ?? "relative bg-night-950 py-24 text-white sm:py-32"}>
      <Container>
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-brand-400/20 bg-gradient-to-br from-night-800 via-night-900 to-night-950 p-6 sm:p-10 lg:p-14">
          <div aria-hidden className="pointer-events-none absolute -top-40 end-0 size-[34rem] bg-[radial-gradient(closest-side,rgb(52_211_153/0.16),transparent)]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="flex flex-col items-start gap-6">
              <Eyebrow>{c.feature.eyebrow}</Eyebrow>
              <h2 id="case-study-title" className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-4xl">
                {c.feature.title} <span className="text-gradient">{c.feature.highlight}</span>
              </h2>
              <dl className="grid w-full gap-4 sm:grid-cols-2">
                {[
                  { label: c.feature.challengeLabel, text: c.feature.challenge },
                  { label: c.feature.solutionLabel, text: c.feature.solution },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
                    <dt className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand-300">
                      <Check aria-hidden className="size-4" />
                      {item.label}
                    </dt>
                    <dd className="text-sm leading-7 text-white/80">{item.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="w-full">
                <p className="mb-4 text-xs font-medium text-subtle">{c.feature.scoresLabel}</p>
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-5">
                  {rings.map((r) => (
                    <ScoreRing key={r.label} score={r.score} label={r.label} size="sm" />
                  ))}
                  <AgenticBadge value={s.agentic} label={c.scores.agentic} />
                </div>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <ButtonLink href={localizedPath(locale, LIGHT_HOUSE.href)} size="lg">
                  {c.feature.read}
                  <ForwardArrow />
                </ButtonLink>
                <ButtonLink href={LIGHT_HOUSE.url} external variant="ghost" size="lg">
                  {c.feature.visit}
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
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
