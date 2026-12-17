"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { getPathname, usePathname } from "@/i18n/navigation";
import { LOCALES, LOCALE_NAMES, isAvailable, type AppPathname, type Locale } from "@/i18n/routing";
import { LOCALE_COOKIE } from "@/i18n/geo";

export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

function useHreflang() {
  const pathname = usePathname();
  const [map, setMap] = useState<Partial<Record<Locale, string>>>({});
  useEffect(() => {
    const next: Partial<Record<Locale, string>> = {};
    document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((link) => {
      const lang = link.getAttribute("hreflang") as Locale;
      if ((LOCALES as readonly string[]).includes(lang)) next[lang] = new URL(link.href).pathname;
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMap(next);
  }, [pathname]);
  return map;
}

const fallbackFor = (pathname: string) => (pathname === "/blog/[slug]" ? "/blog" : "/");

export function useLocaleHref() {
  const locale = useLocale() as Locale;
  const pathname = usePathname() as AppPathname;
  const params = useParams();
  const alternates = useHreflang();
  return (target: Locale) => {
    if (alternates[target]) return alternates[target]!;
    const dynamic = pathname.includes("[");
    if (dynamic ? target !== locale : !isAvailable(pathname, target)) {
      return getPathname({ locale: target, href: fallbackFor(pathname) });
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const href = (dynamic ? { pathname, params } : pathname) as any;
    return getPathname({ locale: target, href });
  };
}

export default function LanguageSwitcher({ variant = "menu" }: { variant?: "menu" | "list" }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Nav");
  const hrefFor = useLocaleHref();
  const pathname = usePathname() as AppPathname;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const items = LOCALES.map((l) => {
    const sameLocale = l === locale;
    const available = (!pathname.includes("[") && isAvailable(pathname, l)) || hrefFor(l) !== getPathname({ locale: l, href: fallbackFor(pathname) });
    return (
      <li key={l}>
        <a
          href={hrefFor(l)}
          hrefLang={l}
          lang={l}
          aria-current={sameLocale ? "true" : undefined}
          onClick={() => rememberLocale(l)}
          className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-sm transition ${
            sameLocale ? "bg-white/[0.06] text-white" : "text-white/75 hover:bg-white/[0.05] hover:text-white"
          }`}
        >
          <span className="flex flex-col">
            <span className="font-medium">{LOCALE_NAMES[l]}</span>
            {!available && !sameLocale ? <span className="text-[11px] text-subtle">{t("languageNotAvailable")}</span> : null}
          </span>
          {sameLocale ? <Check aria-hidden className="size-4 text-brand-300" /> : (
            <span className="font-mono text-[11px] uppercase text-subtle">{l}</span>
          )}
        </a>
      </li>
    );
  });

  if (variant === "list") {
    return (
      <div>
        <p className="mb-3 text-xs font-medium text-subtle">{t("language")}</p>
        <ul className="grid grid-cols-2 gap-1">{items}</ul>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="language-menu"
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-sm font-medium text-white/80 transition hover:text-white"
      >
        <Globe aria-hidden className="size-4" />
        <span className="sr-only">{`${t("language")}: ${LOCALE_NAMES[locale]}`}</span>
        <span className="font-mono text-xs uppercase">{locale}</span>
        <ChevronDown aria-hidden className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id="language-menu"
        hidden={!open}
        className="absolute end-0 top-full mt-3 w-60 rounded-2xl border border-white/10 bg-night-900/95 p-2 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.8)] backdrop-blur-2xl"
      >
        <ul className="flex flex-col gap-0.5">{items}</ul>
      </div>
    </div>
  );
}
