import type { Locale } from "@/i18n/routing";

export type PackageKey = "basic" | "business" | "advanced";
export const PACKAGES: PackageKey[] = ["basic", "business", "advanced"];

type Currency = "USD" | "EUR";

export const PRICES: Record<Locale, { currency: Currency } & Record<PackageKey, number>> = {
  ar: { currency: "USD", basic: 120, business: 240, advanced: 420 },
  en: { currency: "USD", basic: 160, business: 320, advanced: 550 },
  de: { currency: "EUR", basic: 165, business: 330, advanced: 580 },
  fr: { currency: "EUR", basic: 155, business: 310, advanced: 540 },
  it: { currency: "EUR", basic: 150, business: 295, advanced: 510 },
  es: { currency: "EUR", basic: 145, business: 290, advanced: 495 },
  ru: { currency: "USD", basic: 135, business: 270, advanced: 460 },
};

export function formatPrice(locale: Locale, amount: number) {
  const { currency } = PRICES[locale];
  if (currency === "USD") return `$${amount}`;
  return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
}
