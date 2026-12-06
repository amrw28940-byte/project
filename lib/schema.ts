import { SITE_NAME, SITE_URL, absoluteUrl } from "./site";
import { CONTACT_EMAIL, OWNER_CITY, OWNER_COUNTRY_CODE } from "./nav";
import { PACKAGES, PRICES, type PackageKey } from "./pricing";
import type { Locale } from "@/i18n/routing";

export const ORG_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const CONTACT = {
  telephone: "+201020347946",
  whatsapp: "https://wa.me/201020347946",
};

export const SOCIAL_LINKS = [
  "https://www.facebook.com/nadersalm123",
  "https://www.linkedin.com/in/amr-salem-5765b0401/",
];

const AREA_SERVED = [
  { "@type": "Country", name: "Egypt" },
  { "@type": "Country", name: "Saudi Arabia" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "Kuwait" },
];

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["استوديو عمرو سالم", "Amr Salem Digital Studio"],
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: absoluteUrl("/logo.webp"),
      caption: SITE_NAME,
    },
    image: { "@id": `${SITE_URL}/#logo` },
    description:
      "استوديو لتصميم وتطوير المواقع بـ Next.js وووردبريس ومتاجر شوبيفاي وتحسين محركات البحث SEO.",
    foundingDate: "2015",
    founder: { "@id": PERSON_ID },
    telephone: CONTACT.telephone,
    email: CONTACT_EMAIL,
    address: { "@type": "PostalAddress", addressLocality: OWNER_CITY, addressCountry: OWNER_COUNTRY_CODE },
    areaServed: AREA_SERVED,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT.telephone,
        contactType: "sales",
        areaServed: ["EG", "SA", "AE", "KW"],
        availableLanguage: ["Arabic", "English"],
      },
    ],
    sameAs: SOCIAL_LINKS,
  };
}

export function personNode(extra: Record<string, unknown> = {}) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "عمرو سالم",
    alternateName: ["Amr Salem", "عمرو محمد السيد", "Amr Mohamed El-Sayed"],
    url: absoluteUrl("/ar/about"),
    jobTitle: "Full-Stack Web Developer & SEO Specialist",
    worksFor: { "@id": ORG_ID },
    sameAs: SOCIAL_LINKS,
    ...extra,
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: ["ar", "en", "fr", "de", "es", "it", "ru"],
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function offerCatalogNode(
  locale: Locale,
  id: string,
  name: string,
  describe: (key: PackageKey) => { name: string; description: string }
) {
  const prices = PRICES[locale];
  return {
    "@type": "OfferCatalog",
    "@id": id,
    name,
    itemListElement: PACKAGES.map((key) => {
      const d = describe(key);
      return {
        "@type": "Offer",
        name: d.name,
        description: d.description,
        price: prices[key],
        priceCurrency: prices.currency,
        seller: { "@id": ORG_ID },
      };
    }),
  };
}
