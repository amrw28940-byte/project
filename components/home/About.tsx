import Image from "next/image";
import Tilt3D from "@/components/Tilt3D";
import { Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, Container, Eyebrow, ForwardArrow } from "@/components/ui";
import { isAvailable, type Locale } from "@/i18n/routing";
import { localizedPath } from "@/i18n/seo";

const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "WordPress",
  "WooCommerce",
  "Shopify",
  "Sanity CMS",
  "Vercel",
  "Technical SEO",
  "Schema / JSON-LD",
  "Core Web Vitals",
];

export default function About() {
  const t = useTranslations("About");
  const locale = useLocale() as Locale;
  const points = t.raw("points") as string[];
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-night-950 py-24 text-white sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Tilt3D className="reveal relative mx-auto w-full max-w-lg">
          <div aria-hidden className="absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(52_211_153/0.25),transparent)]" />
          <div
            aria-hidden
            className="bg-grid absolute inset-x-0 bottom-0 top-[18%] rounded-[2rem] border border-brand-400/20 bg-gradient-to-b from-night-800/80 to-night-900 [transform:translateZ(-50px)]"
          />
          <div className="relative [transform:translateZ(40px)]">
            <Image
              src="/amr/amr-desk.webp"
              alt={t("imageAlt")}
              width={1192}
              height={1000}
              sizes="(min-width: 1024px) 512px, 92vw"
              className="h-auto w-full drop-shadow-[0_30px_40px_rgb(0_0_0/0.55)]"
            />
          </div>
          <div className="absolute -bottom-4 start-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-night-900/90 px-4 py-3 shadow-2xl backdrop-blur [transform:translateZ(90px)]">
            <span className="size-2.5 rounded-full bg-brand-400 shadow-[0_0_12px_2px_rgb(52_211_153/0.7)]" />
            <span className="text-sm font-medium">{t("badge")}</span>
          </div>
          <div
            aria-hidden
            dir="ltr"
            className="absolute end-2 top-[12%] rounded-xl border border-brand-400/30 bg-night-950/85 px-3 py-2 font-mono text-[11px] text-brand-300 shadow-xl backdrop-blur [transform:translateZ(110px)]"
          >
            {"<Next.js /> · SEO · 100%"}
          </div>
        </Tilt3D>

        <div className="reveal flex flex-col items-start gap-6">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 id="about-title" className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h2>
          <p className="text-base leading-8 text-muted sm:text-lg sm:leading-9">
            {t("bio")}
          </p>
          <ul className="grid w-full gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-sm leading-6 text-white/85">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-400/15 text-brand-300">
                  <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <ul aria-label={t("stack")} className="flex flex-wrap gap-2" dir="ltr">
            {STACK.map((s) => (
              <li key={s} className="rounded-full border border-white/[0.08] px-3 py-1 font-mono text-xs text-white/60">
                {s}
              </li>
            ))}
          </ul>
          {isAvailable("/about", locale) ? (
            <ButtonLink href={localizedPath(locale, "/about")} variant="ghost" className="mt-2">
              {t("more")}
              <ForwardArrow />
            </ButtonLink>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
