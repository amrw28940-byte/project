import Image from "next/image";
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
        <div className="reveal relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(52_211_153/0.22),transparent)]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white to-paper-2 p-6">
            <Image
              src="/logo.webp"
              alt={t("imageAlt")}
              width={896}
              height={1194}
              sizes="(min-width: 1024px) 420px, 90vw"
              className="h-auto w-full"
            />
          </div>
          <div className="absolute -bottom-5 start-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-night-900/90 px-4 py-3 shadow-2xl backdrop-blur">
            <span className="size-2.5 rounded-full bg-brand-400 shadow-[0_0_12px_2px_rgb(52_211_153/0.7)]" />
            <span className="text-sm font-medium">{t("badge")}</span>
          </div>
        </div>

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
