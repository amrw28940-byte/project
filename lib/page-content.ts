import type { Locale } from "@/i18n/routing";

export type PageMeta = {
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
  schemaName: string;
  schemaDescription: string;
  schemaServiceType?: string;
  offers?: string[];
  offerCatalog?: string;
  portraitAlt?: string;
  personName?: string;
  breadcrumb?: string;
};

export type PageContent = {
  meta: PageMeta;
  faq: { q: string; a: string }[];
  t: Record<string, string>;
};

export async function loadPageContent(page: string, locale: Locale): Promise<PageContent> {
  return (await import(`@/content/pages/${page}/${locale}.json`)).default as PageContent;
}

