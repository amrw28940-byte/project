"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { whatsappLink } from "@/lib/nav";

export default function FloatingSocials() {
  const t = useTranslations("Common");
  const [pastFirstScreen, setPastFirstScreen] = useState(false);

  // On phones this button is fixed over the bottom of the first screen, where the
  // hero's full-width CTAs sit, so it covers the secondary button. Keep it out of
  // the way until the visitor scrolls past most of the first screen.
  useEffect(() => {
    const update = () => setPastFirstScreen(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href={whatsappLink(t("consultMessage"))}
      target="_blank"
      rel="noopener noreferrer nofollow"
      aria-label={t("whatsapp")}
      className={`group fixed bottom-5 end-5 z-40 grid size-14 place-items-center rounded-full bg-brand-400 text-night-950 shadow-[0_12px_40px_-8px_rgb(52_211_153/0.8)] ring-4 ring-night-950/10 transition-[transform,opacity] duration-300 hover:scale-105 sm:bottom-7 sm:end-7 ${
        pastFirstScreen ? "" : "max-sm:pointer-events-none max-sm:opacity-0"
      }`}
    >
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-400/40 [animation-duration:2.4s]" />
      <FaWhatsapp aria-hidden className="relative size-7" />
      {/* The icon carries no anchor text, so name the link for crawlers and screen readers. */}
      <span className="sr-only">{t("whatsapp")}</span>
    </a>
  );
}
