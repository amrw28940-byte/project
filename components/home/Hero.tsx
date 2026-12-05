import { ArrowLeft } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { CONSULT_MESSAGE, PROJECTS, whatsappLink } from "@/lib/nav";
import HeroVisual from "./HeroVisual";

const TEXTURES = PROJECTS.slice(0, 10).map((p) => `/work/${p.slug}-tex.webp`);
const STILLS = [PROJECTS[2], PROJECTS[0], PROJECTS[1]].map((p) => ({
  src: `/work/${p.slug}-tex.webp`,
  alt: `مشروع ${p.name} — ${p.tag}`,
}));

const HIGHLIGHTS = [
  { value: "+10", label: "سنوات خبرة" },
  { value: "+150", label: "موقع ومتجر" },
  { value: "4", label: "أسواق: مصر والخليج" },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-hidden bg-night-950 pt-[68px] text-white"
    >
      {/* الخلفية */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -top-48 start-1/4 -z-10 size-[42rem] rounded-full bg-brand-500/[0.13] blur-[120px]" />
      <div aria-hidden className="absolute -bottom-40 end-0 -z-10 size-[36rem] rounded-full bg-night-600/40 blur-[120px]" />

      <Container className="grid min-h-[calc(100svh-68px)] items-center gap-6 pb-16 pt-10 lg:grid-cols-[1.08fr_1fr] lg:gap-4 lg:pb-20 lg:pt-6">
        <div className="relative z-10 flex flex-col items-start gap-7">
          <Eyebrow className="animate-fade-up">متاح لاستقبال مشاريع جديدة</Eyebrow>

          <h1
            id="hero-title"
            className="animate-fade-up text-[2.35rem] font-bold leading-[1.2] tracking-tight text-balance [animation-delay:80ms] sm:text-6xl lg:text-[4.1rem] lg:leading-[1.15]"
          >
            تصميم مواقع ومتاجر إلكترونية <span className="text-gradient">تتصدّر جوجل</span> وتضاعف مبيعاتك
          </h1>

          <p className="animate-fade-up max-w-xl text-base leading-8 text-muted [animation-delay:160ms] sm:text-lg sm:leading-9">
            استوديو عمرو سالم يبني مواقع ومتاجر فائقة السرعة بـ Next.js وWordPress وShopify، مع تأسيس SEO احترافي من أول
            سطر كود — للشركات والمتاجر في مصر والسعودية والإمارات والكويت.
          </p>

          <div className="animate-fade-up flex w-full flex-col gap-3 [animation-delay:240ms] sm:w-auto sm:flex-row">
            <ButtonLink href={whatsappLink(CONSULT_MESSAGE)} external size="lg">
              <FaWhatsapp aria-hidden className="size-5" />
              احجز استشارة مجانية
            </ButtonLink>
            <ButtonLink href="#work" variant="ghost" size="lg">
              شاهد أعمالي
              <ArrowLeft aria-hidden className="size-4 transition-transform group-hover/btn:-translate-x-1" />
            </ButtonLink>
          </div>

          <dl className="animate-fade-up mt-4 grid w-full max-w-xl grid-cols-3 divide-x divide-x-reverse divide-white/[0.08] border-t border-white/[0.08] pt-6 [animation-delay:320ms]">
            {HIGHLIGHTS.map((h) => (
              <div key={h.label} className="flex flex-col gap-1 px-4 first:ps-0">
                <dt className="order-2 text-xs leading-5 text-muted sm:text-sm">{h.label}</dt>
                <dd className="order-1 font-mono text-2xl font-semibold text-white sm:text-3xl" dir="ltr">
                  {h.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative h-[340px] sm:h-[420px] lg:-me-24 lg:h-[680px] lg:w-[calc(100%+6rem)]">
          <HeroVisual textures={TEXTURES} stills={STILLS} />
        </div>
      </Container>

      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
