import type { Area, CountryKey, RegionKey } from "./types";
import { CAIRO_AREAS } from "./cairo";
import { GIZA_AREAS } from "./giza";
import { ALEX_AREAS } from "./alex";
import { DELTA_AREAS } from "./delta";
import { UPPER_AREAS } from "./upper";
import { RIYADH_AREAS } from "./riyadh";
import { JEDDAH_AREAS } from "./jeddah";
import { SAUDI_AREAS } from "./saudi";
import { DUBAI_AREAS } from "./dubai";
import { SHARJAH_AREAS } from "./sharjah";
import { UAE_AREAS } from "./uae";
import { KUWAIT_AREAS } from "./kuwait";

export type { Area, CountryKey, RegionKey };

export const AREA_PREFIX = "web-design-company-";

export const AREAS_UPDATED = "2026-12-13";

export const COUNTRIES: Record<
  CountryKey,
  { name: string; nameEn: string; path: string; payments: string; shipping: string; market: string }
> = {
  eg: {
    name: "مصر",
    nameEn: "Egypt",
    path: "/ar/web-design-company-egypt",
    payments: "Paymob وفوري وInstaPay والدفع عند الاستلام",
    shipping: "بوسطة وأرامكس",
    market: "السوق المصري",
  },
  sa: {
    name: "السعودية",
    nameEn: "Saudi Arabia",
    path: "/ar/web-design-company-saudi-arabia",
    payments: "مدى وApple Pay وSTC Pay وتابي وتمارا",
    shipping: "سمسا وأرامكس",
    market: "السوق السعودي",
  },
  ae: {
    name: "الإمارات",
    nameEn: "United Arab Emirates",
    path: "/ar/web-design-company-uae",
    payments: "البطاقات وApple Pay وتابي وتمارا",
    shipping: "أرامكس وشركات التوصيل المحلية",
    market: "السوق الإماراتي",
  },
  kw: {
    name: "الكويت",
    nameEn: "Kuwait",
    path: "/ar/web-design-company-kuwait",
    payments: "كي نت (KNET) والبطاقات وApple Pay عبر ماي فاتورة وتاب",
    shipping: "أرامكس وشركات التوصيل المحلية",
    market: "السوق الكويتي",
  },
};

export const REGIONS: Record<RegionKey, { label: string; parentName: string; parentPath: string; country: CountryKey }> = {
  cairo: { label: "القاهرة وأحيائها", parentName: "القاهرة", parentPath: "/ar/web-design-company-cairo", country: "eg" },
  giza: { label: "الجيزة وأكتوبر وزايد", parentName: "مصر", parentPath: "/ar/web-design-company-egypt", country: "eg" },
  alex: { label: "الإسكندرية والساحل", parentName: "الإسكندرية", parentPath: "/ar/web-design-company-alexandria", country: "eg" },
  delta: { label: "الدلتا والقناة والمدن الصناعية", parentName: "مصر", parentPath: "/ar/web-design-company-egypt", country: "eg" },
  upper: { label: "الصعيد والبحر الأحمر وسيناء", parentName: "مصر", parentPath: "/ar/web-design-company-egypt", country: "eg" },
  riyadh: { label: "أحياء الرياض", parentName: "الرياض", parentPath: "/ar/web-design-company-riyadh", country: "sa" },
  jeddah: { label: "أحياء جدة", parentName: "جدة", parentPath: "/ar/web-design-company-jeddah", country: "sa" },
  saudi: { label: "مدن المملكة العربية السعودية", parentName: "السعودية", parentPath: "/ar/web-design-company-saudi-arabia", country: "sa" },
  dubai: { label: "مناطق دبي", parentName: "دبي", parentPath: "/ar/web-design-company-dubai", country: "ae" },
  sharjah: { label: "مناطق الشارقة", parentName: "الشارقة", parentPath: "/ar/web-design-company-sharjah", country: "ae" },
  uae: { label: "إمارات الدولة", parentName: "الإمارات", parentPath: "/ar/web-design-company-uae", country: "ae" },
  kuwait: { label: "مناطق الكويت", parentName: "الكويت", parentPath: "/ar/web-design-company-kuwait", country: "kw" },
};

export const AREAS: Area[] = [
  ...CAIRO_AREAS,
  ...GIZA_AREAS,
  ...ALEX_AREAS,
  ...DELTA_AREAS,
  ...UPPER_AREAS,
  ...RIYADH_AREAS,
  ...JEDDAH_AREAS,
  ...SAUDI_AREAS,
  ...DUBAI_AREAS,
  ...SHARJAH_AREAS,
  ...UAE_AREAS,
  ...KUWAIT_AREAS,
];

export const EGYPT_AREAS = AREAS.filter((a) => REGIONS[a.region].country === "eg");

export const areaSegment = (a: Area) => `${AREA_PREFIX}${a.slug}`;
export const areaPath = (a: Area) => `/ar/${areaSegment(a)}`;

export function findArea(segment: string) {
  if (!segment.startsWith(AREA_PREFIX)) return undefined;
  const slug = segment.slice(AREA_PREFIX.length);
  return AREAS.find((a) => a.slug === slug);
}

export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug);

export const areasInRegions = (...regions: RegionKey[]) => AREAS.filter((a) => regions.includes(a.region));

export type AreaLink = { title: string; href: string; category: RegionKey; area: string };

export const AREA_LINKS: AreaLink[] = [
  { title: "شركة تصميم مواقع الكترونية في القاهرة", href: "/ar/web-design-company-cairo", category: "cairo", area: "القاهرة" },
  { title: "شركة تصميم مواقع الكترونية في اسكندرية", href: "/ar/web-design-company-alexandria", category: "alex", area: "الإسكندرية" },
  ...EGYPT_AREAS.map((a) => ({ title: `شركة تصميم مواقع الكترونية في ${a.name}`, href: areaPath(a), category: a.region, area: a.name })),
];
