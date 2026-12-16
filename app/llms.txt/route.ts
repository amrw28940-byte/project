import { client } from "@/sanity/lib/client";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import { CONTACT, SOCIAL_LINKS } from "@/lib/schema";
import { CONTACT_EMAIL } from "@/lib/nav";
import { AVAILABLE, LOCALE_NAMES, LOCALES, type Locale, type StaticPathname } from "@/i18n/routing";
import { localizedPath } from "@/i18n/seo";
import { getPathname } from "@/i18n/navigation";
import { loadPageContent } from "@/lib/page-content";
import { POST_DATE, PUBLISHED } from "@/lib/blog";
import { MARKETS } from "@/content/markets";

export const revalidate = 3600;

type PageEntry = { page: string; href: StaticPathname; fallback: { title: string; description: string } };

const SERVICES: PageEntry[] = [
  {
    page: "nextjs",
    href: "/services/nextjs",
    fallback: { title: "Next.js Web Development", description: "Fast websites and web apps built with Next.js and React." },
  },
  {
    page: "seo",
    href: "/services/seo",
    fallback: { title: "SEO", description: "Technical, local and content SEO to rank on Google's first page." },
  },
  {
    page: "shopify",
    href: "/services/shopify",
    fallback: { title: "Shopify Store Design", description: "Custom Liquid themes, Headless Shopify, payments and shipping integration." },
  },
  {
    page: "wordpress",
    href: "/services/wordpress",
    fallback: {
      title: "WordPress Website Design",
      description: "Professional WordPress websites, custom themes and WooCommerce stores, built for speed and SEO.",
    },
  },
  {
    page: "landing-pages",
    href: "/services/landing-pages",
    fallback: {
      title: "Marketing Landing Pages",
      description: "High-converting landing pages for ad campaigns, built to raise conversion rate and ROAS.",
    },
  },
  {
    page: "ai-video",
    href: "/services/ai-video",
    fallback: {
      title: "AI Video Production",
      description: "Professional AI-generated video ads and reels for brands and social media campaigns.",
    },
  },
];

const COMPANY: PageEntry[] = [
  {
    page: "about",
    href: "/about",
    fallback: { title: "About", description: "Amr Salem, web engineer and SEO specialist with 11 years of experience." },
  },
  {
    page: "projects",
    href: "/projects",
    fallback: { title: "Portfolio", description: "Live client projects: websites, online stores and landing pages." },
  },
  {
    page: "contact",
    href: "/contact",
    fallback: { title: "Contact", description: "Request a free consultation and a quote for your project." },
  },
];

const CITY_PAGES: { href: StaticPathname; title: string }[] = [
  { href: "/web-design-company-saudi-arabia", title: "Web design company in Saudi Arabia" },
  { href: "/web-design-company-riyadh", title: "Web design company in Riyadh" },
  { href: "/web-design-company-jeddah", title: "Web design company in Jeddah" },
  { href: "/web-design-company-uae", title: "Web design company in the UAE" },
  { href: "/web-design-company-dubai", title: "Web design company in Dubai" },
  { href: "/web-design-company-sharjah", title: "Web design company in Sharjah" },
  { href: "/web-design-company-kuwait", title: "Web design company in Kuwait" },
  { href: "/web-design-company-egypt", title: "Web design company in Egypt" },
  { href: "/web-design-company-cairo", title: "Web design company in Cairo" },
  { href: "/web-design-company-alexandria", title: "Web design company in Alexandria" },
];

const primaryLocale = (href: StaticPathname): Locale => (AVAILABLE[href].includes("en") ? "en" : AVAILABLE[href][0]);

const languageNote = (href: StaticPathname, primary: Locale) => {
  const others = AVAILABLE[href].filter((l) => l !== primary);
  if (!others.length) return primary === "en" ? "" : " (Arabic only)";
  return ` Also available in: ${others.map((l) => `[${LOCALE_NAMES[l]}](${absoluteUrl(localizedPath(l, href))})`).join(", ")}.`;
};

async function pageLine({ page, href, fallback }: PageEntry): Promise<string> {
  const locale = primaryLocale(href);
  let title = fallback.title;
  let description = fallback.description;
  if (locale === "en") {
    const { meta } = await loadPageContent(page, "en");
    title = meta.breadcrumb ?? title;
    description = meta.description;
  }
  return `- [${title}](${absoluteUrl(localizedPath(locale, href))}): ${description}${languageNote(href, locale)}`;
}

type Post = { title: string; slug: string; language: Locale; excerpt?: string };

async function getPosts(): Promise<Post[]> {
  try {
    return await client.fetch<Post[]>(
      `*[_type == "post" && defined(slug.current) && ${PUBLISHED}] | order(${POST_DATE} desc)[0...40] {
        title,
        "slug": slug.current,
        "language": coalesce(language, "ar"),
        excerpt
      }`
    );
  } catch (error) {
    console.error("llms.txt: failed to fetch posts", error);
    return [];
  }
}

const oneLine = (text?: string) => (text ?? "").replace(/\s+/g, " ").trim();

export async function GET() {
  const [services, company, posts] = await Promise.all([
    Promise.all(SERVICES.map(pageLine)),
    Promise.all(COMPANY.map(pageLine)),
    getPosts(),
  ]);

  const cities = CITY_PAGES.map(
    (c) => `- [${c.title}](${absoluteUrl(localizedPath("ar", c.href))}): Local landing page for clients in this area (Arabic).`
  );
  const markets = MARKETS.map((m) => {
    const url = absoluteUrl(
      getPathname({ locale: m.locale, href: { pathname: "/markets/[market]", params: { market: m.slug } } })
    );
    return `- [${m.metaTitle}](${url}): ${oneLine(m.metaDescription)}`;
  });
  const blog = posts.map((p) => {
    const excerpt = oneLine(p.excerpt);
    return `- [${oneLine(p.title)}](${absoluteUrl(`/${p.language}/blog/${encodeURIComponent(p.slug)}`)})${excerpt ? `: ${excerpt}` : ""}`;
  });
  const homes = LOCALES.map((l) => `- [${LOCALE_NAMES[l]}](${absoluteUrl(localizedPath(l, "/"))})`);

  const body = [
    `# ${SITE_NAME}`,
    "",
    "> Amr Salem (Amr Mohamed El-Sayed) is a web engineer and SEO specialist with 11 years of experience. His studio designs and builds fast websites, Shopify and WooCommerce stores, landing pages and AI video ads for businesses in Egypt, Saudi Arabia, the UAE, Kuwait and international markets, and ranks them on Google.",
    "",
    "Key facts:",
    "- Services: Next.js websites and web apps, SEO, Shopify stores (Liquid and Headless), WordPress and WooCommerce, marketing landing pages, AI video production.",
    "- Main markets: Egypt, Saudi Arabia, United Arab Emirates, Kuwait; remote work for clients worldwide.",
    "- Payments and shipping integrations in the region: Paymob, Fawry, ValU, Mada, Tabby, Tamara, KNET, Bosta, SMSA, Aramex.",
    `- Site languages: ${LOCALES.map((l) => LOCALE_NAMES[l]).join(", ")}. Arabic is the original language; not every page is translated yet.`,
    `- Contact: WhatsApp ${CONTACT.whatsapp}, phone ${CONTACT.telephone}, email ${CONTACT_EMAIL}.`,
    "",
    "## Services",
    "",
    ...services,
    "",
    "## About and contact",
    "",
    ...company,
    "",
    "## International markets",
    "",
    ...markets,
    "",
    "## Local pages (Egypt and the Gulf)",
    "",
    ...cities,
    ...(blog.length ? ["", "## Blog", "", ...blog] : []),
    "",
    "## Optional",
    "",
    "Home page in each language:",
    "",
    ...homes,
    "",
    `- [Sitemap](${absoluteUrl("/sitemap.xml")}): Every public URL with its language alternates.`,
    ...SOCIAL_LINKS.map((url) => `- [${new URL(url).hostname.replace(/^www\./, "")}](${url})`),
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
