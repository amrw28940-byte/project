import type { StaticPathname as AppPathname } from "@/i18n/routing";

export const WHATSAPP_NUMBER = "201020347946";
export const DISPLAY_PHONE = "01020347946";
export const INTL_PHONE = "+20 102 034 7946";
export const CONTACT_EMAIL = "amrw28940@gmail.com";
export const OWNER_NAME = "Amr Salem";
export const OWNER_CITY = "Alexandria";
export const OWNER_COUNTRY_CODE = "EG";

export const TELEGRAM_URL = process.env.NEXT_PUBLIC_TELEGRAM_URL || "";
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || "";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export type ServiceKey = "nextjs" | "seo" | "shopify" | "wordpress" | "landing" | "ai";

export const SERVICES = [
  { key: "nextjs", short: "Next.js", href: "/services/nextjs" },
  { key: "seo", short: "SEO", href: "/services/seo" },
  { key: "shopify", short: "Shopify", href: "/services/shopify" },
  { key: "wordpress", short: "WordPress", href: "/services/wordpress" },
  { key: "landing", short: "Landing Pages", href: "/services/landing-pages" },
  { key: "ai", short: "AI Video", href: "/services/ai-video" },
] as const satisfies readonly { key: ServiceKey; short: string; href: AppPathname }[];

export const MAIN_NAV = [
  { key: "home", href: "/", anchor: "" },
  { key: "work", href: "/projects", anchor: "#work" },
  { key: "caseStudy", href: "/case-studies/the-light-house-hurghada", anchor: "" },
  { key: "blog", href: "/blog", anchor: "" },
  { key: "about", href: "/about", anchor: "#about" },
  { key: "contact", href: "/contact", anchor: "#contact" },
] as const satisfies readonly { key: string; href: AppPathname; anchor: string }[];

export const LOCATIONS = [
  { key: "saudi-arabia", group: "gulf" },
  { key: "riyadh", group: "gulf" },
  { key: "jeddah", group: "gulf" },
  { key: "uae", group: "gulf" },
  { key: "dubai", group: "gulf" },
  { key: "sharjah", group: "gulf" },
  { key: "kuwait", group: "gulf" },
  { key: "egypt", group: "egypt" },
  { key: "cairo", group: "egypt" },
  { key: "alexandria", group: "egypt" },
] as const;

export const locationHref = (key: (typeof LOCATIONS)[number]["key"]) => `/web-design-company-${key}` as AppPathname;

export const SOCIALS = [
  { key: "whatsapp", href: whatsappLink() },
  { key: "facebook", href: "https://www.facebook.com/nadersalm123" },
  { key: "linkedin", href: "https://www.linkedin.com/in/amr-salem-5765b0401/" },
] as const;

export const PROJECTS = [
  { slug: "pest-control-sa", name: "Pest Control SA", domain: "pest-control-sa.vercel.app", url: "https://pest-control-sa.vercel.app/", stack: "Next.js" },
  { slug: "thelighthousee", name: "The Light House", domain: "thelighthousee.com", url: "https://www.thelighthousee.com/en", stack: "Next.js" },
  { slug: "mdadak", name: "Mdadak", domain: "mdadak.com", url: "https://mdadak.com/", stack: "Web Platform" },
  { slug: "ahmtegypttravel", name: "AHMT Egypt Travel", domain: "ahmtegypttravel.com", url: "https://www.ahmtegypttravel.com/", stack: "Booking" },
  { slug: "purehuskgold", name: "Pure Husk Gold", domain: "purehuskgold.myeasyorders.com", url: "https://purehuskgold.myeasyorders.com/", stack: "E-commerce" },
  { slug: "amnkhaligi", name: "Amn Khaligi", domain: "amnkhaligi.com", url: "https://www.amnkhaligi.com/", stack: "Corporate" },
  { slug: "uniquee-ws", name: "Unique Web Solutions", domain: "uniquee-ws.com", url: "https://www.uniquee-ws.com/", stack: "Agency" },
  { slug: "adsagencymarketing", name: "Ads Agency Marketing", domain: "adsagencymarketing.com", url: "https://www.adsagencymarketing.com/", stack: "Agency" },
  { slug: "cobra-plast", name: "Cobra Plast", domain: "cobra-plast.com", url: "https://cobra-plast.com/", stack: "Corporate" },
  { slug: "elsubaie", name: "El Subaie", domain: "elsubaie.com", url: "https://elsubaie.com/", stack: "Corporate" },
  { slug: "halaselim", name: "Hala Selim", domain: "halaselim.com", url: "https://www.halaselim.com/", stack: "Personal Brand" },
  { slug: "travelfriend-ag", name: "Travel Friend AG", domain: "travelfriend-ag.com", url: "https://www.travelfriend-ag.com/", stack: "Tourism" },
  { slug: "kaiaabaya", name: "KAiA Abaya", domain: "kaiaabaya.com", url: "https://kaiaabaya.com/", stack: "E-commerce" },
  { slug: "magic-herbal", name: "Magic Partners", domain: "magic-herbal.com", url: "https://magic-herbal.com/", stack: "E-commerce" },
  { slug: "wajiharealestate", name: "Wajiha Real Estate", domain: "wajiharealestate.com", url: "https://wajiharealestate.com/", stack: "Real Estate" },
  { slug: "baytekforrealestate", name: "Baytek Real Estate", domain: "baytekforrealestate.com", url: "https://baytekforrealestate.com/", stack: "WordPress" },
  { slug: "language-albayt", name: "Language Al-Bayt", domain: "language-albayt.com", url: "https://www.language-albayt.com/", stack: "Next.js" },
  { slug: "tasli7shasht", name: "Tasli7 Shasht", domain: "tasli7shasht.com", url: "https://tasli7shasht.com/", stack: "Next.js" },
] as const;
