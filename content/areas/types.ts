export type RegionKey =
  | "cairo"
  | "giza"
  | "alex"
  | "delta"
  | "upper"
  | "riyadh"
  | "jeddah"
  | "saudi"
  | "dubai"
  | "sharjah"
  | "uae"
  | "kuwait";

export type CountryKey = "eg" | "sa" | "ae" | "kw";

type Item = { title: string; text: string };

export type Area = {
  slug: string;
  name: string;
  nameEn: string;
  region: RegionKey;
  lead: string;
  intro: [string, string];
  sectors: Item[];
  landmarks: string[];
  faq: { q: string; a: string }[];
  nearby: string[];
};
