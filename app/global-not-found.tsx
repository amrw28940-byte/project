import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { LOCALES, LOCALE_NAMES, dirOf } from "@/i18n/routing";

export const metadata: Metadata = {
  title: "404 — Page not found | الصفحة غير موجودة",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full items-center justify-center bg-night-950 px-5 py-16 font-sans text-white">
        <main className="flex max-w-xl flex-col items-center gap-6 text-center">
          <p className="font-mono text-7xl font-semibold text-brand-300">404</p>
          <h1 className="text-2xl font-bold sm:text-3xl">Page not found</h1>
          <p lang="ar" dir="rtl" className="text-lg text-muted">
            الصفحة غير موجودة
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {LOCALES.map((l) => (
              <li key={l}>
                <a
                  href={`/${l}`}
                  hrefLang={l}
                  lang={l}
                  dir={dirOf(l)}
                  className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/80 transition hover:border-brand-400/50 hover:text-white"
                >
                  {LOCALE_NAMES[l]}
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
