import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, SITE_NAME, SITE_LOCALE } from "@/lib/site";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WebMCPProvider from "../components/WebMCPProvider";

// خط واحد بيغطي العربي واللاتيني (IBM Plex Sans Arabic فيه حروف Plex Sans اللاتينية)
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// للأرقام والتفاصيل التقنية الصغيرة فقط — مش محتاج preload
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#040b17",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | تصميم مواقع وتصدر محركات البحث SEO`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "تطوير مواقع Next.js سريعة، مواقع ووردبريس، متاجر شوبيفاي، وتحسين محركات البحث (SEO & GEO) لتصدر نتائج جوجل والذكاء الاصطناعي.",
  openGraph: {
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${plexArabic.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col overflow-x-clip bg-white font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-brand-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-night-950"
        >
          تخطَّ إلى المحتوى
        </a>
        <WebMCPProvider />
        <Header />
        <main id="main" className="flex-1 w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
