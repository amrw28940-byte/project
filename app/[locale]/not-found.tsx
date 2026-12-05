import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, Container, ForwardArrow } from "@/components/ui";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";

export default function LocaleNotFound() {
  const t = useTranslations("NotFound");
  const locale = useLocale() as Locale;
  return (
    <section className="grain relative isolate flex min-h-[80svh] items-center bg-night-950 pt-[68px] text-white">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_30%,transparent_75%)]" />
      <Container className="flex flex-col items-center gap-6 py-24 text-center">
        <p className="font-mono text-7xl font-semibold text-brand-300" dir="ltr">
          404
        </p>
        <h1 className="text-3xl font-bold sm:text-4xl">{t("title")}</h1>
        <p className="max-w-lg text-base leading-8 text-muted sm:text-lg">{t("text")}</p>
        <ButtonLink href={localizedPath(locale, "/")} size="lg">
          {t("back")}
          <ForwardArrow />
        </ButtonLink>
      </Container>
    </section>
  );
}
