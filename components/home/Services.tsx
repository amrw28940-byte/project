import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Container, ForwardArrow, SectionHeading, cx } from "@/components/ui";
import { ServiceIcon } from "@/components/ServiceIcon";
import { SERVICES, type ServiceKey } from "@/lib/nav";
import { isAvailable, type Locale } from "@/i18n/routing";
import { localizedPath } from "@/i18n/seo";

const LAYOUT: Record<ServiceKey, string> = {
  nextjs: "lg:col-span-2",
  seo: "lg:row-span-2",
  shopify: "",
  wordpress: "",
  landing: "",
  ai: "lg:col-span-2",
};

const VISUALS: Record<ServiceKey, { src: string; width: number; height: number }> = {
  nextjs: { src: "/nextjs.webp", width: 640, height: 360 },
  seo: { src: "/seo-animated.webp", width: 360, height: 640 },
  shopify: { src: "/shopify.webp", width: 640, height: 360 },
  wordpress: { src: "/wordpress.webp", width: 640, height: 360 },
  landing: { src: "/landing.webp", width: 640, height: 360 },
  ai: { src: "/ai-video.webp", width: 640, height: 360 },
};

function Visual({ k }: { k: ServiceKey }) {
  const t = useTranslations("Services");
  const v = VISUALS[k];
  const portrait = v.height > v.width;
  return (
    <div className={cx("overflow-hidden rounded-xl border border-white/[0.07] bg-night-950/70", portrait && "relative h-full min-h-48")}>
      <Image
        src={v.src}
        alt={t(`items.${k}.name`)}
        width={v.width}
        height={v.height}
        unoptimized
        sizes={LAYOUT[k].includes("col-span-2") ? "(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        className={portrait ? "h-full w-full object-cover" : "h-auto w-full"}
      />
    </div>
  );
}

export default function Services() {
  const t = useTranslations("Services");
  const locale = useLocale() as Locale;
  const extras = t.raw("extras") as string[];
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-night-950 py-24 text-white sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow={t("eyebrow")}
            title={
              <>
                {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
              </>
            }
            lead={t("lead")}
          />
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const linked = isAvailable(s.href, locale);
            const className = "group border-glow relative flex h-full flex-col gap-6 overflow-hidden rounded-card p-6 transition-transform duration-500 ease-out-expo hover:-translate-y-1 sm:p-7";
            const content = (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 end-0 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(52_211_153/0.18),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
                <div className="flex-1">
                  <Visual k={s.key} />
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-brand-300">
                      <ServiceIcon k={s.key} className="size-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-white sm:text-xl">{t(`items.${s.key}.name`)}</h3>
                  </div>
                  <p className="text-sm leading-7 text-muted">{t(`items.${s.key}.description`)}</p>
                  {linked ? (
                    <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-brand-300">
                      {t("details")}
                      <ForwardArrow group="card" />
                    </span>
                  ) : null}
                </div>
              </>
            );
            return (
              <li key={s.key} className={cx("reveal", LAYOUT[s.key])}>
                {linked ? (
                  <Link href={localizedPath(locale, s.href)} className={className}>
                    {content}
                  </Link>
                ) : (
                  <div className={className}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="reveal mt-10 flex flex-wrap items-center gap-2.5">
          <span className="me-2 text-sm text-subtle">{t("extrasLabel")}</span>
          {extras.map((e) => (
            <span key={e} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/70">
              {e}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
