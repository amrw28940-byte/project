import type { Locale } from "@/i18n/routing";

export type City = {
  slug: string;
  locale: Exclude<Locale, "ar">;
  market: string;
  name: string;
  nameEn: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Highlight: string;
  lead: string;
  intro: [string, string];
  sectors: { title: string; text: string }[];
  landmarks: string[];
  faq: { q: string; a: string }[];
  nearby: string[];
};

export type CityLabels = {
  sectorsTitle: (city: string) => string;
  localTitle: (city: string) => string;
  localLead: (city: string) => string;
  citiesTitle: (country: string) => string;
  citiesLead: string;
  nearbyTitle: string;
};
