"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { X } from "lucide-react";
import { COUNTRY_COOKIE, LOCALE_COOKIE, localeForCountry } from "@/i18n/geo";
import { dirOf, type Locale } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { rememberLocale, useLocaleHref } from "./LanguageSwitcher";
import { consentPending } from "./consent/Consent";

const COPY: Record<Locale, { q: string; yes: string; no: string }> = {
  ar: { q: "يبدو أنك في {country}. هل تريد عرض الموقع بالعربية؟", yes: "نعم، بالعربية", no: "لا، شكراً" },
  en: { q: "Looks like you're in {country}. View this site in English?", yes: "Switch to English", no: "No, thanks" },
  fr: { q: "Vous semblez être en/au {country}. Afficher le site en français ?", yes: "Passer en français", no: "Non, merci" },
  de: { q: "Sie scheinen in {country} zu sein. Website auf Deutsch anzeigen?", yes: "Auf Deutsch wechseln", no: "Nein, danke" },
  es: { q: "Parece que estás en {country}. ¿Ver el sitio en español?", yes: "Cambiar a español", no: "No, gracias" },
  it: { q: "Sembra che tu sia in {country}. Vuoi vedere il sito in italiano?", yes: "Passa all'italiano", no: "No, grazie" },
  ru: { q: "Похоже, вы находитесь в стране {country}. Открыть сайт на русском?", yes: "Перейти на русский", no: "Нет, спасибо" },
};

const DISMISS_KEY = "lang-banner-dismissed";

function readCookie(name: string) {
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`))
    ?.split("=")[1];
}

export default function LanguageBanner() {
  const locale = useLocale() as Locale;
  const hrefFor = useLocaleHref();
  const [suggest, setSuggest] = useState<{ locale: Locale; country: string } | null>(null);

  useEffect(() => {
    if (readCookie(LOCALE_COOKIE) || consentPending()) return;
    try {
      if (localStorage.getItem(DISMISS_KEY)) return;
    } catch {}
    const country = readCookie(COUNTRY_COOKIE);
    const target = localeForCountry(country, navigator.languages?.join(","));
    if (!country || !target || target === locale) return;
    let name = country;
    try {
      name = new Intl.DisplayNames([target], { type: "region" }).of(country) ?? country;
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- بيعتمد على الكوكيز (متاحة على المتصفح بس)
    setSuggest({ locale: target, country: name });
  }, [locale]);

  if (!suggest) return null;
  const copy = COPY[suggest.locale];

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
    rememberLocale(locale);
    setSuggest(null);
  };

  return (
    <div
      role="region"
      aria-label={copy.q.replace("{country}", suggest.country)}
      lang={suggest.locale}
      dir={dirOf(suggest.locale)}
      className="fixed inset-x-3 bottom-24 z-50 mx-auto flex max-w-xl flex-col gap-3 rounded-2xl border border-white/10 bg-night-900/95 p-4 text-sm text-white shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:bottom-6 sm:flex-row sm:items-center"
    >
      <p className="flex-1 leading-6 text-white/85">{copy.q.replace("{country}", suggest.country)}</p>
      <div className="flex shrink-0 items-center gap-2">
        <a
          href={hrefFor(suggest.locale) || getPathname({ locale: suggest.locale, href: "/" })}
          hrefLang={suggest.locale}
          onClick={() => rememberLocale(suggest.locale)}
          className="rounded-full bg-brand-400 px-4 py-2 font-semibold text-night-950 transition hover:bg-brand-300"
        >
          {copy.yes}
        </a>
        <button type="button" onClick={dismiss} className="rounded-full px-3 py-2 text-white/70 transition hover:text-white">
          {copy.no}
        </button>
        <button type="button" onClick={dismiss} aria-label={copy.no} className="hidden size-8 place-items-center rounded-full text-white/50 hover:text-white sm:grid">
          <X aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
