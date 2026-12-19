import { defineRouting } from "next-intl/routing";

export const LOCALES = ["ar", "en", "fr", "de", "es", "it", "ru"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ar";

export const RTL_LOCALES: readonly Locale[] = ["ar"];
export const dirOf = (locale: Locale) => (RTL_LOCALES.includes(locale) ? "rtl" : "ltr");

export const OG_LOCALE: Record<Locale, string> = {
  ar: "ar_SA",
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
  es: "es_ES",
  it: "it_IT",
  ru: "ru_RU",
};

export const LOCALE_NAMES: Record<Locale, string> = {
  ar: "العربية",
  en: "English",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
  ru: "Русский",
};

export const PATHNAMES = {
  "/": "/",
  "/about": {
    ar: "/about",
    en: "/about",
    fr: "/a-propos",
    de: "/ueber-mich",
    es: "/sobre-mi",
    it: "/chi-sono",
    ru: "/obo-mne",
  },
  "/contact": {
    ar: "/contact",
    en: "/contact",
    fr: "/contact",
    de: "/kontakt",
    es: "/contacto",
    it: "/contatti",
    ru: "/kontakty",
  },
  "/projects": {
    ar: "/projects",
    en: "/work",
    fr: "/realisations",
    de: "/referenzen",
    es: "/proyectos",
    it: "/progetti",
    ru: "/portfolio",
  },
  "/blog": "/blog",
  "/audit": "/audit",
  "/blog/[slug]": "/blog/[slug]",
  "/services/nextjs": {
    ar: "/services/nextjs",
    en: "/services/nextjs-development",
    fr: "/services/developpement-nextjs",
    de: "/leistungen/nextjs-entwicklung",
    es: "/servicios/desarrollo-nextjs",
    it: "/servizi/sviluppo-nextjs",
    ru: "/uslugi/razrabotka-nextjs",
  },
  "/services/seo": {
    ar: "/services/seo",
    en: "/services/seo",
    fr: "/services/referencement-seo",
    de: "/leistungen/seo",
    es: "/servicios/posicionamiento-seo",
    it: "/servizi/posizionamento-seo",
    ru: "/uslugi/seo-prodvizhenie",
  },
  "/services/shopify": {
    ar: "/services/shopify",
    en: "/services/shopify-development",
    fr: "/services/creation-boutique-shopify",
    de: "/leistungen/shopify-shop-erstellen",
    es: "/servicios/tienda-shopify",
    it: "/servizi/negozio-shopify",
    ru: "/uslugi/magazin-shopify",
  },
  "/services/wordpress": {
    ar: "/services/wordpress",
    en: "/services/wordpress-development",
    fr: "/services/creation-site-wordpress",
    de: "/leistungen/wordpress-webseite",
    es: "/servicios/diseno-web-wordpress",
    it: "/servizi/siti-wordpress",
    ru: "/uslugi/sajt-na-wordpress",
  },
  "/services/landing-pages": {
    ar: "/services/landing-pages",
    en: "/services/landing-pages",
    fr: "/services/landing-pages",
    de: "/leistungen/landingpages",
    es: "/servicios/landing-pages",
    it: "/servizi/landing-page",
    ru: "/uslugi/lendingi",
  },
  "/services/ai-video": {
    ar: "/services/ai-video",
    en: "/services/ai-video",
    fr: "/services/videos-ia",
    de: "/leistungen/ki-videos",
    es: "/servicios/videos-ia",
    it: "/servizi/video-ai",
    ru: "/uslugi/ii-video",
  },
  "/web-design-company-saudi-arabia": "/web-design-company-saudi-arabia",
  "/web-design-company-riyadh": "/web-design-company-riyadh",
  "/web-design-company-jeddah": "/web-design-company-jeddah",
  "/web-design-company-kuwait": "/web-design-company-kuwait",
  "/web-design-company-uae": "/web-design-company-uae",
  "/web-design-company-dubai": "/web-design-company-dubai",
  "/web-design-company-sharjah": "/web-design-company-sharjah",
  "/web-design-company-egypt": "/web-design-company-egypt",
  "/web-design-company-cairo": "/web-design-company-cairo",
  "/web-design-company-alexandria": "/web-design-company-alexandria",
  "/markets/[market]": {
    ar: "/markets/[market]",
    en: "/web-design/[market]",
    fr: "/creation-site-web/[market]",
    de: "/webdesign/[market]",
    es: "/diseno-web/[market]",
    it: "/realizzazione-siti-web/[market]",
    ru: "/razrabotka-sajtov/[market]",
  },
  "/case-studies/the-light-house-hurghada": "/case-studies/the-light-house-hurghada",
  "/pricing": {
    ar: "/pricing",
    en: "/pricing",
    fr: "/tarifs",
    de: "/preise",
    es: "/precios",
    it: "/prezzi",
    ru: "/ceny",
  },
  "/privacy": {
    ar: "/privacy",
    en: "/privacy-policy",
    fr: "/politique-de-confidentialite",
    de: "/datenschutz",
    es: "/politica-de-privacidad",
    it: "/privacy-policy",
    ru: "/politika-konfidencialnosti",
  },
  "/legal": {
    ar: "/legal",
    en: "/imprint",
    fr: "/mentions-legales",
    de: "/impressum",
    es: "/aviso-legal",
    it: "/note-legali",
    ru: "/pravovaya-informaciya",
  },
} as const;

export type AppPathname = keyof typeof PATHNAMES;
export type StaticPathname = Exclude<AppPathname, `${string}[${string}`>;

export const TRANSLATED: Partial<Record<AppPathname, readonly Locale[]>> = {
  "/services/nextjs": LOCALES,
  "/contact": LOCALES,
  "/projects": LOCALES,
  "/about": LOCALES,
  "/services/seo": LOCALES,
  "/services/shopify": LOCALES,
  "/services/wordpress": LOCALES,
  "/services/landing-pages": LOCALES,
  "/services/ai-video": LOCALES,
  "/blog": LOCALES,
  "/case-studies/the-light-house-hurghada": LOCALES,
  "/pricing": LOCALES,
};

export const AVAILABLE: Record<AppPathname, readonly Locale[]> = Object.fromEntries(
  Object.keys(PATHNAMES).map((p) => [
    p,
    TRANSLATED[p as AppPathname] ??
      (p === "/" || p === "/privacy" || p === "/legal" ? LOCALES : p === "/markets/[market]" ? ([] as const) : (["ar"] as const)),
  ])
) as unknown as Record<AppPathname, readonly Locale[]>;

export const isAvailable = (href: AppPathname, locale: Locale) => AVAILABLE[href]?.includes(locale) ?? false;

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "always",
  pathnames: PATHNAMES,
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});
