import { Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, Container, ForwardArrow, SectionHeading, cx } from "@/components/ui";
import { whatsappLink } from "@/lib/nav";
import { PACKAGES, PRICES, formatPrice } from "@/lib/pricing";
import type { Locale } from "@/i18n/routing";

export default function Pricing({
  id = "pricing",
  heading,
  moreHref,
}: {
  id?: string;
  heading?: string;
  moreHref?: string;
}) {
  const t = useTranslations("Pricing");
  const locale = useLocale() as Locale;
  const prices = PRICES[locale];

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative bg-night-950 py-24 text-white sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <Container>
        <SectionHeading
          id={`${id}-title`}
          align="center"
          eyebrow={t("eyebrow")}
          title={
            heading ?? (
              <>
                {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
              </>
            )
          }
          lead={t("lead")}
        />

        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((key) => {
            const name = t(`packages.${key}.name`);
            const price = formatPrice(locale, prices[key]);
            const features = t.raw(`packages.${key}.features`) as string[];
            const featured = key === "business";
            return (
              <li
                key={key}
                className={cx(
                  "reveal relative flex flex-col gap-7 rounded-card border p-7 sm:p-8",
                  featured
                    ? "border-brand-400/40 bg-gradient-to-b from-brand-400/[0.08] to-white/[0.02] shadow-[0_30px_80px_-40px_rgb(52_211_153/0.6)]"
                    : "border-white/[0.08] bg-white/[0.02]"
                )}
              >
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg font-semibold text-white">{name}</h3>
                  <p className="font-mono text-5xl font-semibold tracking-tight text-white" dir="ltr">
                    {price}
                  </p>
                  <p className="text-sm text-brand-300">{t(`packages.${key}.delivery`)}</p>
                </div>
                <ul className="flex flex-1 flex-col gap-3 border-t border-white/[0.08] pt-6">
                  {features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm leading-6 text-white/85">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-400/15 text-brand-300">
                        <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(t("waMessage", { pkg: name, price }))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className={cx(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold transition",
                    featured
                      ? "bg-brand-400 text-night-950 hover:bg-brand-300"
                      : "bg-white/[0.06] text-white ring-1 ring-inset ring-white/12 hover:bg-white/[0.1]"
                  )}
                >
                  <FaWhatsapp aria-hidden className="size-4" />
                  {t("cta")}
                </a>
              </li>
            );
          })}
        </ul>
        {moreHref ? (
          <div className="mt-10 flex justify-center">
            <ButtonLink href={moreHref} variant="ghost" size="lg">
              {t("more")}
              <ForwardArrow />
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
