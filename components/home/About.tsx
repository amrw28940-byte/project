import Image from "next/image";
import { ArrowLeft, Check } from "lucide-react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

const POINTS = [
  "تعامل مباشر مع المطور بدون وسطاء لضمان أعلى دقة وسرعة",
  "دمج معايير الـ SEO ومعدل التحويل (CRO) في كل سطر كود",
  "ملكية كاملة 100% للعميل مع تدريب شامل ودعم فني مستمر",
  "حلول مخصصة تناسب طبيعة السوق المصري والخليجي",
];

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
  return (
    <section aria-labelledby="about-title" className="relative bg-night-950 py-24 text-white sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="reveal relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-400/25 via-transparent to-tide-500/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white to-paper-2 p-6">
            <Image
              src="/logo.webp"
              alt="م. عمرو سالم — مطور Full-Stack وخبير SEO"
              width={896}
              height={1194}
              sizes="(min-width: 1024px) 420px, 90vw"
              className="h-auto w-full"
            />
          </div>
          <div className="absolute -bottom-5 start-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-night-900/90 px-4 py-3 shadow-2xl backdrop-blur">
            <span className="size-2.5 rounded-full bg-brand-400 shadow-[0_0_12px_2px_rgb(52_211_153/0.7)]" />
            <span className="text-sm font-medium">مطور Full-Stack & خبير SEO</span>
          </div>
        </div>

        <div className="reveal flex flex-col items-start gap-6">
          <Eyebrow>من أنا</Eyebrow>
          <h2 id="about-title" className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
            الهندسة البرمجية تلتقي <span className="text-gradient">بذكاء التسويق والـ SEO</span>
          </h2>
          <p className="text-base leading-8 text-muted sm:text-lg sm:leading-9">
            أنا عمرو سالم، مطور متخصص في تصميم وتطوير المواقع وتطبيقات الويب (Next.js وWordPress) وحلول المتاجر الإلكترونية
            (Shopify وWooCommerce)، بالإضافة إلى تحسين محركات البحث التقني والدلالي. خبرة تتجاوز عشر سنوات في تحويل التحديات
            البرمجية إلى منصات رقمية سريعة وعالية العائد.
          </p>
          <ul className="grid w-full gap-3 sm:grid-cols-2">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-sm leading-6 text-white/85">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-400/15 text-brand-300">
                  <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <ul aria-label="التقنيات" className="flex flex-wrap gap-2" dir="ltr">
            {STACK.map((s) => (
              <li key={s} className="rounded-full border border-white/[0.08] px-3 py-1 font-mono text-xs text-white/60">
                {s}
              </li>
            ))}
          </ul>
          <ButtonLink href="/about" variant="ghost" className="mt-2">
            اعرف أكثر عني
            <ArrowLeft aria-hidden className="size-4 transition-transform group-hover/btn:-translate-x-1" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
