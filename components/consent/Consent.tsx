"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { useLocale, useTranslations } from "next-intl";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { CONSENT_COOKIE, GA_ID, GTM_ID, HAS_OPTIONAL_SERVICES, OPEN_EVENT, YM_ID, openCookieSettings, readConsent, type Choice } from "./state";

function saveConsent(choice: Choice) {
  document.cookie = `${CONSENT_COOKIE}=${choice}; path=/; max-age=31536000; samesite=lax`;
}

function Analytics() {
  return (
    <>
      {GTM_ID ? (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      ) : null}
      {GA_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {YM_ID ? (
        <Script id="ym-init" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${Number(YM_ID)},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true});`}
        </Script>
      ) : null}
    </>
  );
}

export default function Consent() {
  const t = useTranslations("Consent");
  const locale = useLocale() as Locale;
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!HAS_OPTIONAL_SERVICES) return;
    const saved = readConsent();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(saved);
    setOpen(saved === null);
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  if (!HAS_OPTIONAL_SERVICES) return null;

  const decide = (value: Choice) => {
    const revoked = choice === "all" && value === "necessary";
    saveConsent(value);
    setChoice(value);
    setOpen(false);
    if (revoked) window.location.reload();
  };

  return (
    <>
      {choice === "all" ? <Analytics /> : null}
      {open ? (
        <div
          role="dialog"
          aria-live="polite"
          aria-label={t("title")}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-white/10 bg-night-900/95 p-5 text-sm text-white shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:flex-row sm:items-center"
        >
          <div className="flex-1">
            <p className="mb-1 font-semibold">{t("title")}</p>
            <p className="leading-6 text-white/75">
              {t("text")}{" "}
              <a href={getPathname({ locale, href: "/privacy" })} className="text-brand-300 underline underline-offset-4">
                {t("privacy")}
              </a>
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => decide("necessary")}
              className="h-11 rounded-full bg-white/[0.08] px-5 font-semibold text-white ring-1 ring-inset ring-white/15 transition hover:bg-white/[0.12]"
            >
              {t("reject")}
            </button>
            <button
              type="button"
              onClick={() => decide("all")}
              className="h-11 rounded-full bg-brand-400 px-5 font-semibold text-night-950 transition hover:bg-brand-300"
            >
              {t("accept")}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  if (!HAS_OPTIONAL_SERVICES) return null;
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {label}
    </button>
  );
}
