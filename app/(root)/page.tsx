import type { Metadata } from "next";
import Image from "next/image";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { organizationNode, websiteNode } from "@/lib/schema";
import { LOCALES, LOCALE_NAMES, OG_LOCALE, dirOf, type Locale } from "@/i18n/routing";
import JsonLd from "@/components/JsonLd";
import ar from "@/messages/ar.json";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import de from "@/messages/de.json";
import es from "@/messages/es.json";
import it from "@/messages/it.json";
import ru from "@/messages/ru.json";

const MESSAGES: Record<Locale, { Meta: { ogTitle: string } }> = { ar, en, fr, de, es, it, ru };

const TITLE = `${SITE_NAME} — Web Design & SEO | تصميم مواقع وتحسين محركات البحث`;
const DESCRIPTION =
  "Web design, Next.js development, Shopify & WordPress, and SEO — in 7 languages. تصميم مواقع وتطوير Next.js ومتاجر شوبيفاي وتحسين محركات البحث.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])),
      "x-default": "/ar",
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: OG_LOCALE.en,
    alternateLocale: LOCALES.filter((l) => l !== "en").map((l) => OG_LOCALE[l]),
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    organizationNode(),
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export default function LanguageSelectorPage() {
  return (
    <main className="grain relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-16">
      <JsonLd data={jsonLd} />
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -top-48 left-1/2 -z-10 size-[44rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(16_185_129/0.16),transparent)]" />

      <div className="flex w-full max-w-3xl flex-col items-center gap-10 text-center">
        <span className="block size-16 overflow-hidden rounded-full bg-white ring-2 ring-brand-400/50">
          <Image src="/brand/mark.webp" alt="Amr Salem Studio" width={64} height={64} sizes="64px" className="size-full object-cover" priority={false} />
        </span>
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            {SITE_NAME}
          </h1>
          <p className="text-base leading-8 text-muted sm:text-lg">
            Web design · Next.js · Shopify · WordPress · SEO
          </p>
          <p lang="ar" dir="rtl" className="text-base leading-8 text-muted sm:text-lg">
            تصميم مواقع وتطوير Next.js ومتاجر إلكترونية وتحسين محركات البحث
          </p>
        </div>

        <nav aria-label="Choose your language" className="w-full">
          <ul className="grid gap-3 sm:grid-cols-2">
            {LOCALES.map((l) => (
              <li key={l}>
                <a
                  href={`/${l}`}
                  hrefLang={l}
                  lang={l}
                  dir={dirOf(l)}
                  className="group flex h-full flex-col gap-1.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 text-start transition hover:border-brand-400/40 hover:bg-white/[0.05]"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-lg font-semibold">{LOCALE_NAMES[l]}</span>
                    <span className="font-mono text-xs uppercase text-subtle">{l}</span>
                  </span>
                  <span className="text-sm leading-6 text-muted">{MESSAGES[l].Meta.ogTitle}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
