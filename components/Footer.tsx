import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { useLocale, useTranslations } from "next-intl";
import { CookieSettingsButton } from "./consent/Consent";
import { marketsFor } from "@/content/markets";
import { getPathname } from "@/i18n/navigation";
import { CONTACT_EMAIL, DISPLAY_PHONE, LOCATIONS, MAIN_NAV, SERVICES, SOCIALS, locationHref, whatsappLink } from "@/lib/nav";
import { LOCALES, LOCALE_NAMES, isAvailable, type StaticPathname as AppPathname, type Locale } from "@/i18n/routing";
import { localizedPath } from "@/i18n/seo";
import { HAS_OPTIONAL_SERVICES } from "@/components/consent/state";

const SOCIAL_ICONS = { whatsapp: FaWhatsapp, facebook: FaFacebookF, linkedin: FaLinkedinIn };

export default function Footer() {
  const year = new Date().getFullYear();
  const locale = useLocale() as Locale;
  const t = useTranslations("Footer");
  const tn = useTranslations("Nav");
  const tc = useTranslations("Common");
  const ts = useTranslations("Services.items");
  const tl = useTranslations("Locations");
  const tm = useTranslations("Markets");
  const tfl = useTranslations("FooterLegal");
  const tLegal = useTranslations("Legal");
  const tPrivacy = useTranslations("Privacy");
  const markets = marketsFor(locale);
  const home = localizedPath(locale, "/");
  const link = (href: AppPathname, anchor: string) =>
    isAvailable(href, locale) ? localizedPath(locale, href) : anchor ? `${home}${anchor}` : null;
  const studioLinks = [...MAIN_NAV.slice(1), { key: "pricing", href: "/pricing", anchor: "#pricing" } as const]
    .map((item) => ({ key: item.key, url: link(item.href, item.anchor) }))
    .filter((item): item is { key: (typeof item)["key"]; url: string } => item.url !== null);

  return (
    <footer className="grain relative overflow-hidden border-t border-white/[0.06] bg-night-950 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(16_185_129/0.12),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href={home} className="inline-flex items-center gap-3">
              <span className="relative block size-12 overflow-hidden rounded-full bg-white ring-2 ring-brand-400/40">
                <Image src="/brand/mark.webp" alt="Amr Salem Studio" width={48} height={48} sizes="48px" className="size-full object-cover" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-bold">{tc("brandName")}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300/80" dir="ltr">
                  Amr Salem Digital Studio
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
              {t("tagline")}
            </p>
            <ul className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.key];
                return (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label={t(`social.${s.key}`)}
                      className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-brand-400/50 hover:text-brand-300"
                    >
                      {/* An icon-only link has no anchor text; this names it for crawlers and screen readers alike. */}
                      <span className="sr-only">{t(`social.${s.key}`)}</span>
                      <Icon aria-hidden className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <h2 id="footer-services" className="mb-5 text-sm font-semibold text-white">
              {t("services")}
            </h2>
            <ul className="flex flex-col gap-3">
              {SERVICES.map((s) => (
                <li key={s.key}>
                  <Link href={link(s.href, "#services")!} className="text-sm text-muted transition hover:text-brand-300">
                    {ts(`${s.key}.name`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {locale === "ar" ? (
          <nav aria-labelledby="footer-markets" className="lg:col-span-3">
            <h2 id="footer-markets" className="mb-5 text-sm font-semibold text-white">
              {t("markets")}
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {LOCATIONS.map((l) => (
                <li key={l.key}>
                  <Link
                    href={localizedPath(locale, locationHref(l.key))}
                    title={t("marketTitle", { city: tl(l.key) })}
                    className="text-sm text-muted transition hover:text-brand-300"
                  >
                    {tl(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          ) : (
          <nav aria-labelledby="footer-languages" className="lg:col-span-3">
            {markets.length ? (
              <>
                <h2 className="mb-5 text-sm font-semibold text-white">{tm("title")}</h2>
                <ul className="mb-8 flex flex-col gap-3">
                  {markets.map((m) => (
                    <li key={m.slug}>
                      <Link
                        href={getPathname({ locale, href: { pathname: "/markets/[market]", params: { market: m.slug } } })}
                        className="text-sm text-muted transition hover:text-brand-300"
                      >
                        {m.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <h2 id="footer-languages" className="mb-5 text-sm font-semibold text-white">
              {t("languages")}
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {LOCALES.map((l) => (
                <li key={l}>
                  <a href={localizedPath(l, "/")} hrefLang={l} lang={l} className="text-sm text-muted transition hover:text-brand-300">
                    {LOCALE_NAMES[l]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          )}

          <nav aria-labelledby="footer-studio" className="lg:col-span-2">
            <h2 id="footer-studio" className="mb-5 text-sm font-semibold text-white">
              {t("studio")}
            </h2>
            <ul className="flex flex-col gap-3">
              {studioLinks.map((item) => (
                <li key={item.key}>
                  <Link href={item.url} className="text-sm text-muted transition hover:text-brand-300">
                    {tn(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="font-mono text-sm text-muted transition hover:text-brand-300"
                  dir="ltr"
                >
                  <span className="sr-only">WhatsApp: </span>
                  {DISPLAY_PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-muted transition hover:text-brand-300" dir="ltr">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-subtle sm:flex-row">
          <p>© {year} {t("rights")}</p>
          <nav aria-label={tfl("title")} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href={localizedPath(locale, "/legal")} className="transition hover:text-brand-300">
              {tLegal("title")}
            </Link>
            <Link href={localizedPath(locale, "/privacy")} className="transition hover:text-brand-300">
              {tPrivacy("title")}
            </Link>
            {HAS_OPTIONAL_SERVICES ? (
              <CookieSettingsButton label={tfl("cookies")} className="transition hover:text-brand-300" />
            ) : null}
          </nav>
          <p className="font-mono" dir="ltr">
            Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
