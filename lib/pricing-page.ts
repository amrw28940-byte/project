import type { Locale } from "@/i18n/routing";
import type en from "@/content/pricing/en.json";

export type PricingPageContent = typeof en;

export const PRICING_HREF = "/pricing" as const;

export async function loadPricingPage(locale: Locale): Promise<PricingPageContent> {
  return (await import(`@/content/pricing/${locale}.json`)).default as PricingPageContent;
}
