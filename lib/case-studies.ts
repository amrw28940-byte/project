import type { Locale } from "@/i18n/routing";
import type en from "@/content/case-studies/the-light-house/en.json";

export type CaseStudyContent = typeof en;

export type ScoreSet = { performance: number; accessibility: number; bestPractices: number; seo: number; agentic: string };
export type MetricSet = { fcp: number; lcp: number; tbt: number; cls: number };

export const LIGHT_HOUSE = {
  href: "/case-studies/the-light-house-hurghada",
  url: "https://www.thelighthousee.com/en",
  published: "2026-12-18",
  image: { src: "/case-studies/the-light-house/home.webp", width: 1008, height: 518 },
  shots: {
    mobile: { src: "/case-studies/the-light-house/pagespeed-mobile.webp", width: 636, height: 474 },
    desktop: { src: "/case-studies/the-light-house/pagespeed-desktop.webp", width: 637, height: 490 },
  },
  scores: {
    mobile: { performance: 97, accessibility: 100, bestPractices: 100, seo: 100, agentic: "3/3" },
    desktop: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100, agentic: "3/3" },
  } satisfies Record<"mobile" | "desktop", ScoreSet>,
  metrics: {
    mobile: { fcp: 0.9, lcp: 2.6, tbt: 20, cls: 0 },
    desktop: { fcp: 0.3, lcp: 0.5, tbt: 10, cls: 0 },
  } satisfies Record<"mobile" | "desktop", MetricSet>,
} as const;

export async function loadLightHouse(locale: Locale): Promise<CaseStudyContent> {
  return (await import(`@/content/case-studies/the-light-house/${locale}.json`)).default as CaseStudyContent;
}
