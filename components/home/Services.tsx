import Link from "next/link";
import { Play } from "lucide-react";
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

function Visual({ k }: { k: ServiceKey }) {
  const t = useTranslations("Services");
  switch (k) {
    case "nextjs":
      return (
        <div dir="ltr" className="rounded-xl border border-white/[0.07] bg-night-950/70 p-4 font-mono text-[12px] leading-6 text-white/55 shadow-inner">
          <div className="mb-3 flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-brand-400/70" />
          </div>
          <p>
            <span className="text-tide-300">export default async function</span> <span className="text-white">Page</span>() {"{"}
          </p>
          <p className="ps-4">
            <span className="text-tide-300">const</span> data = <span className="text-tide-300">await</span> getProducts();
          </p>
          <p className="ps-4">
            <span className="text-tide-300">return</span> &lt;<span className="text-brand-300">Store</span> items={"{"}data{"}"} /&gt;;
          </p>
          <p>{"}"}</p>
        </div>
      );
    case "seo":
      return (
        <div className="flex h-full min-h-48 flex-col justify-end rounded-xl border border-white/[0.07] bg-night-950/70 p-4">
          <svg viewBox="0 0 200 110" className="w-full" aria-hidden>
            <defs>
              <linearGradient id="seo-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#34d399" stopOpacity="0.35" />
                <stop offset="1" stopColor="#34d399" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 45, 70, 95].map((y) => (
              <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="white" strokeOpacity="0.05" />
            ))}
            <path d="M0 98 C30 95 45 84 70 78 S110 60 130 46 S170 18 200 8 L200 110 L0 110Z" fill="url(#seo-fill)" />
            <path d="M0 98 C30 95 45 84 70 78 S110 60 130 46 S170 18 200 8" fill="none" stroke="#34d399" strokeWidth="2" />
            <circle cx="200" cy="8" r="4" fill="#34d399" />
          </svg>
        </div>
      );
    case "shopify":
      return (
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-night-950/70 p-3">
          <div className="size-14 shrink-0 rounded-lg bg-gradient-to-br from-brand-400/40 to-tide-500/30" />
          <div className="flex flex-1 flex-col gap-2">
            <span className="h-2 w-3/4 rounded-full bg-white/15" />
            <span className="h-2 w-1/2 rounded-full bg-white/10" />
          </div>
          <span className="rounded-full bg-brand-400 px-3 py-1 text-[11px] font-semibold text-night-950">{t("addToCart")}</span>
        </div>
      );
    case "wordpress":
      return (
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/[0.07] bg-night-950/70 p-3">
          <span className="col-span-3 h-6 rounded-md bg-white/[0.08]" />
          <span className="col-span-2 h-12 rounded-md bg-brand-400/20" />
          <span className="h-12 rounded-md bg-white/[0.06]" />
        </div>
      );
    case "landing":
      return (
        <div className="relative grid h-[76px] place-items-center rounded-xl border border-white/[0.07] bg-night-950/70">
          <span className="rounded-full bg-brand-400 px-5 py-2 text-xs font-semibold text-night-950 shadow-[0_8px_30px_-6px_rgb(52_211_153/0.8)]">
            {t("orderNow")}
          </span>
        </div>
      );
    case "ai":
      return (
        <div className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-night-950/70 p-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-400 text-night-950">
            <Play aria-hidden className="size-5 translate-x-[-1px] fill-current" />
          </span>
          <div className="flex h-10 flex-1 items-end justify-between" dir="ltr" aria-hidden>
            {[40, 70, 55, 90, 65, 80, 45, 95, 60, 75, 50, 85, 70, 40, 65, 90, 55, 80, 45, 70].map((h, i) => (
              <span key={i} className="w-1 rounded-full bg-brand-400/60" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      );
  }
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
