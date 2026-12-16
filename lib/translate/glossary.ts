export const TARGET_LOCALES = ["en", "fr", "de", "es", "it", "ru"] as const;
export type TargetLocale = (typeof TARGET_LOCALES)[number];

export const BRAND_NAMES: [string, string][] = [
  ["شات جي بي تي", "ChatGPT"],
  ["تشات جي بي تي", "ChatGPT"],
  ["عمرو سالم", "Amr Salem"],
  ["جوجل", "Google"],
  ["ووردبريس", "WordPress"],
  ["وردبريس", "WordPress"],
  ["ووكومرس", "WooCommerce"],
  ["شوبيفاي", "Shopify"],
  ["جيميني", "Gemini"],
  ["نيكست جي إس", "Next.js"],
  ["السيو", "SEO"],
  ["سيو", "SEO"],
];
