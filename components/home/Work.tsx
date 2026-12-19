import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, Container, ForwardArrow, OutArrow, SectionHeading, cx } from "@/components/ui";
import { PROJECTS } from "@/lib/nav";
import { isAvailable, type Locale } from "@/i18n/routing";
import { localizedPath } from "@/i18n/seo";

const FEATURED = PROJECTS.slice(0, 6);

export default function Work() {
  const t = useTranslations("Work");
  const locale = useLocale() as Locale;
  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-night-950 py-24 text-white sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="work-title"
            eyebrow={t("eyebrow")}
            title={
              <>
                {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
              </>
            }
            lead={t("lead")}
          />
          {isAvailable("/projects", locale) ? (
            <ButtonLink href={localizedPath(locale, "/projects")} variant="ghost" className="reveal self-start lg:self-auto">
              {t("all")}
              <ForwardArrow />
            </ButtonLink>
          ) : null}
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((p, i) => (
            <li key={p.slug} className={cx("reveal", i % 3 === 1 && "lg:translate-y-10")}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="group relative block overflow-hidden rounded-card border border-white/[0.08] bg-surface transition-[border-color,box-shadow] duration-500 hover:border-brand-400/40 hover:shadow-[0_30px_80px_-30px_rgb(52_211_153/0.45)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={`/work/${p.slug}.webp`}
                    alt={t("imageAlt", { name: p.name, tag: t(`tags.${p.slug}`) })}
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
                    <p className="mt-1 text-sm text-muted">{t(`tags.${p.slug}`)}</p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors duration-300 group-hover:border-brand-400 group-hover:bg-brand-400 group-hover:text-night-950">
                    <OutArrow className="size-4" />
                    <span className="sr-only">{t("visit", { name: p.name })}</span>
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
