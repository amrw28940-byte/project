import { FaWhatsapp } from "react-icons/fa";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, Container, ForwardArrow } from "@/components/ui";
import { DISPLAY_PHONE, whatsappLink } from "@/lib/nav";
import { isAvailable, type Locale } from "@/i18n/routing";
import { localizedPath } from "@/i18n/seo";

export default function FinalCta() {
  const t = useTranslations("Cta");
  const tc = useTranslations("Common");
  const locale = useLocale() as Locale;
  const hasContactPage = isAvailable("/contact", locale);
  return (
    <section id="contact" aria-labelledby="cta-title" className="relative bg-night-950 pb-24 pt-8 text-white sm:pb-32">
      <Container>
        <div className="reveal grain relative overflow-hidden rounded-[2rem] border border-brand-400/20 bg-gradient-to-br from-night-800 via-night-900 to-night-950 px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
          <div aria-hidden className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(52_211_153/0.22),transparent)]" />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7">
            <h2 id="cta-title" className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-5xl sm:leading-[1.2]">
              {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
            </h2>
            <p className="max-w-xl text-base leading-8 text-muted sm:text-lg">
              {t("lead")}
            </p>
            <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href={whatsappLink(tc("consultMessage"))} external size="lg">
                <FaWhatsapp aria-hidden className="size-5" />
                {tc("bookConsult")}
              </ButtonLink>
              {hasContactPage ? (
                <ButtonLink href={localizedPath(locale, "/contact")} variant="ghost" size="lg">
                  {t("secondary")}
                  <ForwardArrow />
                </ButtonLink>
              ) : null}
            </div>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-white/50 transition hover:text-brand-300" dir="ltr">
              {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
