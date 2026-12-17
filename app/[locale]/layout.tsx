import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { fontVariables } from "@/lib/fonts";
import { LOCALES, OG_LOCALE, dirOf, routing } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VideoTicker from "@/components/VideoTicker";
import WebMCPProvider from "@/components/WebMCPProvider";
import LanguageBanner from "@/components/LanguageBanner";
import Consent from "@/components/consent/Consent";
import { HAS_OPTIONAL_SERVICES } from "@/components/consent/state";
import { VERIFICATION } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#040b17",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: {
      default: t("homeTitle"),
      template: "%s",
    },
    description: t("homeDescription"),
    openGraph: {
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
    },
    verification: VERIFICATION,
  };
}

const CLIENT_NAMESPACES = ["Common", "Nav", "Services", "Locations", "Consent"] as const;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [messages, t] = await Promise.all([getMessages(), getTranslations("Common")]);
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]));

  return (
    <html lang={locale} dir={dirOf(locale)} className={`${fontVariables} h-full antialiased`}>
      <body className="relative min-h-full flex flex-col overflow-x-clip bg-white font-sans">
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-brand-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-night-950"
          >
            {t("skip")}
          </a>
          <WebMCPProvider />
          <Header />
          <main id="main" className="flex-1 w-full">
            {children}
          </main>
          <VideoTicker locale={locale} />
          <Footer />
          <LanguageBanner />
          {HAS_OPTIONAL_SERVICES ? <Consent /> : null}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
