import Image from "next/image";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { ButtonLink, Container, SectionHeading, cx } from "@/components/ui";
import { PROJECTS } from "@/lib/nav";

const FEATURED = PROJECTS.slice(0, 6);

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-night-950 py-24 text-white sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="work-title"
            eyebrow="سابقة الأعمال"
            title={
              <>
                مشاريع حقيقية، <span className="text-gradient">على الهواء الآن</span>
              </>
            }
            lead="مختارات من مواقع ومتاجر صممناها وطوّرناها لعملاء في مصر والخليج — كل مشروع مبني على أهداف عمل واضحة."
          />
          <ButtonLink href="/projects" variant="ghost" className="reveal self-start lg:self-auto">
            كل الأعمال
            <ArrowLeft aria-hidden className="size-4 transition-transform group-hover/btn:-translate-x-1" />
          </ButtonLink>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((p, i) => (
            <li key={p.slug} className={cx("reveal", i % 3 === 1 && "lg:translate-y-10")}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-card border border-white/[0.08] bg-surface transition-[border-color,box-shadow] duration-500 hover:border-brand-400/40 hover:shadow-[0_30px_80px_-30px_rgb(52_211_153/0.45)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={`/work/${p.slug}.webp`}
                    alt={`تصميم موقع ${p.name} — ${p.tag}`}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/10 to-transparent" />
                  <span className="absolute start-4 top-4 rounded-full border border-white/15 bg-night-950/60 px-3 py-1 font-mono text-[11px] text-white/80 backdrop-blur" dir="ltr">
                    {p.stack}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted">{p.tag}</p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors duration-300 group-hover:border-brand-400 group-hover:bg-brand-400 group-hover:text-night-950">
                    <ArrowUpLeft aria-hidden className="size-4" />
                    <span className="sr-only">زيارة موقع {p.name} (يفتح في نافذة جديدة)</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
