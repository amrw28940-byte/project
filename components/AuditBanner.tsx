import Link from "next/link";
import type { Locale } from "@/i18n/routing";

/**
 * One-line strip that sits under the fixed header on the home page and points at
 * the Arabic site-audit tool.
 *
 * It is absolutely positioned in the band the hero already reserves for the
 * 68px fixed header, so it never moves the hero or causes a layout shift.
 *
 * The copy lives here as a per-locale map rather than in messages/*.json so all
 * seven languages sit side by side and the banner stays one file. Each line is
 * written in its own language and says the tool is in Arabic, because that is
 * the page the visitor lands on.
 */
const COPY: Record<Locale, string> = {
  ar: "أداة جديدة: افحص موقعك بالعربي مجانًا",
  en: "New: free site audit, in Arabic",
  fr: "Nouveau : audit de site gratuit, en arabe",
  de: "Neu: kostenloser Website-Check auf Arabisch",
  es: "Nuevo: auditoría web gratuita, en árabe",
  it: "Novità: audit del sito gratuito, in arabo",
  ru: "Новое: бесплатный аудит сайта на арабском",
};

const AUDIT_HREF = "/ar/audit";

export default function AuditBanner({ locale }: { locale: Locale }) {
  return (
    <div className="absolute inset-x-0 top-[68px] z-40 border-b border-brand-400/20 bg-night-900/90 backdrop-blur-md">
      <Link
        href={AUDIT_HREF}
        className="group mx-auto flex h-9 w-full max-w-6xl items-center justify-center gap-2 px-4 text-[12.5px] text-brand-100 transition hover:text-white"
      >
        <span className="size-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden />
        <span className="truncate underline decoration-brand-400/40 underline-offset-4 group-hover:decoration-brand-300">
          {COPY[locale]}
        </span>
      </Link>
    </div>
  );
}
