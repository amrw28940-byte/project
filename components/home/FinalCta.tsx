import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import Tilt3D from "@/components/Tilt3D";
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
    <section aria-labelledby="cta-title" className="relative bg-night-950 pb-24 pt-8 text-white sm:pb-32">
      <Container>
        <div className="reveal relative mt-16 rounded-[2rem] border border-brand-400/20 bg-gradient-to-br from-night-800 via-night-900 to-night-950 px-6 pb-16 pt-10 text-center sm:px-12 sm:pb-24 lg:mt-24 lg:pt-24 lg:text-start">
          <div aria-hidden className="grain absolute inset-0 overflow-hidden rounded-[2rem]">
            <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
            <div className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(52_211_153/0.22),transparent)]" />
          </div>

          <Tilt3D className="relative mx-auto -mt-28 mb-4 h-64 w-48 lg:absolute lg:bottom-0 lg:end-10 lg:m-0 lg:h-[118%] lg:w-auto lg:aspect-[463/900]" max={8}>
            <div aria-hidden className="absolute inset-x-[10%] bottom-[8%] top-[20%] rounded-full bg-[radial-gradient(closest-side,rgb(52_211_153/0.35),transparent)] [transform:translateZ(-40px)]" />
            <Image
              src="/amr/amr-thinking.webp"
              alt={t("imageAlt")}
              fill
              sizes="(min-width: 1024px) 300px, 192px"
              className="object-contain object-bottom drop-shadow-[0_20px_30px_rgb(0_0_0/0.5)] [mask-image:linear-gradient(to_top,transparent,#000_12%)] [transform:translateZ(40px)]"
            />
          </Tilt3D>

          <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7 lg:mx-0 lg:max-w-[58%] lg:items-start">
            <h2 id="cta-title" className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-5xl sm:leading-[1.2]">
              {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
            </h2>
            <p className="max-w-xl text-base leading-8 text-muted sm:text-lg">
              {t("lead")}
            </p>
            <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row lg:justify-start">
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
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer nofollow" className="font-mono text-sm text-white/50 transition hover:text-brand-300" dir="ltr">
              <span className="sr-only">WhatsApp: </span>
              {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
