import { FaWhatsapp } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { ButtonLink, Container, Eyebrow, ForwardArrow } from "@/components/ui";
import { PROJECTS, whatsappLink } from "@/lib/nav";
import HeroVisual from "./HeroVisual";

const TEXTURES = PROJECTS.slice(0, 10).map((p) => `/work/${p.slug}-tex.webp`);
const STILL_PROJECTS = [PROJECTS[2], PROJECTS[0], PROJECTS[1]];

const HIGHLIGHTS = [
  { value: "+10", key: "years" },
  { value: "+150", key: "sites" },
  { value: "4", key: "markets" },
] as const;

export default function Hero() {
  const t = useTranslations("Hero");
  const tc = useTranslations("Common");
  const tags = useTranslations("Work.tags");
  const stills = STILL_PROJECTS.map((p) => ({
    src: `/work/${p.slug}-tex.webp`,
    alt: t("projectAlt", { name: p.name, tag: tags(p.slug) }),
  }));
  return (
    <section
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-hidden bg-night-950 pt-[68px] text-white"
    >
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -top-48 start-1/4 -z-10 size-[42rem] bg-[radial-gradient(closest-side,rgb(16_185_129/0.16),transparent)]" />
      <div aria-hidden className="absolute -bottom-40 end-0 -z-10 size-[36rem] bg-[radial-gradient(closest-side,rgb(24_72_96/0.45),transparent)]" />

      <Container className="grid min-h-[calc(100svh-68px)] items-center gap-6 pb-16 pt-10 lg:grid-cols-[1.08fr_1fr] lg:gap-4 lg:pb-20 lg:pt-6">
        <div className="relative z-10 flex flex-col items-start gap-7">
          <Eyebrow className="animate-fade-up">{t("eyebrow")}</Eyebrow>

          <h1
            id="hero-title"
            className="text-[2.35rem] font-bold leading-[1.2] tracking-tight text-balance sm:text-6xl lg:text-[4.1rem] lg:leading-[1.15]"
          >
            {t("titleStart")} <span className="text-gradient">{t("titleHighlight")}</span> {t("titleEnd")}
          </h1>

          <p className="max-w-xl text-base leading-8 text-muted sm:text-lg sm:leading-9">
            {t("lead")}
          </p>

          <div className="animate-fade-up flex w-full flex-col gap-3 [animation-delay:240ms] sm:w-auto sm:flex-row">
            <ButtonLink href={whatsappLink(tc("consultMessage"))} external size="lg">
              <FaWhatsapp aria-hidden className="size-5" />
              {tc("bookConsult")}
            </ButtonLink>
            <ButtonLink href="#work" variant="ghost" size="lg">
              {t("ctaSecondary")}
              <ForwardArrow />
            </ButtonLink>
          </div>

          <dl className="animate-fade-up mt-4 grid w-full max-w-xl grid-cols-3 divide-x rtl:divide-x-reverse divide-white/[0.08] border-t border-white/[0.08] pt-6 [animation-delay:320ms]">
            {HIGHLIGHTS.map((h) => (
              <div key={h.key} className="flex flex-col gap-1 px-4 first:ps-0">
                <dt className="order-2 text-xs leading-5 text-muted sm:text-sm">{t(h.key)}</dt>
                <dd className="order-1 font-mono text-2xl font-semibold text-white sm:text-3xl" dir="ltr">
                  {h.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative h-[340px] sm:h-[420px] lg:-me-24 lg:h-[680px] lg:w-[calc(100%+6rem)]">
          <HeroVisual
            textures={TEXTURES}
            stills={stills}
            portrait={{ src: "/amr/amr-hologram.webp", alt: t("portraitAlt"), width: 921, height: 1000 }}
          />
        </div>
      </Container>

      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
