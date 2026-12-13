import type { Area, RegionKey } from "./types";
import { CAIRO_AREAS } from "./cairo";
import { GIZA_AREAS } from "./giza";
import { ALEX_AREAS } from "./alex";
import { DELTA_AREAS } from "./delta";
import { UPPER_AREAS } from "./upper";

export type { Area, RegionKey };

export const AREA_PREFIX = "web-design-company-";

export const REGIONS: Record<RegionKey, { label: string; parentName: string; parentPath: string }> = {
  cairo: { label: "القاهرة وأحيائها", parentName: "القاهرة", parentPath: "/ar/web-design-company-cairo" },
  giza: { label: "الجيزة وأكتوبر وزايد", parentName: "مصر", parentPath: "/ar/web-design-company-egypt" },
  alex: { label: "الإسكندرية والساحل", parentName: "الإسكندرية", parentPath: "/ar/web-design-company-alexandria" },
  delta: { label: "الدلتا والقناة والمدن الصناعية", parentName: "مصر", parentPath: "/ar/web-design-company-egypt" },
  upper: { label: "الصعيد والبحر الأحمر وسيناء", parentName: "مصر", parentPath: "/ar/web-design-company-egypt" },
};

export const AREAS: Area[] = [...CAIRO_AREAS, ...GIZA_AREAS, ...ALEX_AREAS, ...DELTA_AREAS, ...UPPER_AREAS];

export const areaSegment = (a: Area) => `${AREA_PREFIX}${a.slug}`;
export const areaPath = (a: Area) => `/ar/${areaSegment(a)}`;

export function findArea(segment: string) {
  if (!segment.startsWith(AREA_PREFIX)) return undefined;
  const slug = segment.slice(AREA_PREFIX.length);
  return AREAS.find((a) => a.slug === slug);
}

export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug);

export type AreaLink = { title: string; href: string; category: RegionKey; area: string };

export const AREA_LINKS: AreaLink[] = [
  { title: "شركة تصميم مواقع الكترونية في القاهرة", href: "/ar/web-design-company-cairo", category: "cairo", area: "القاهرة" },
  { title: "شركة تصميم مواقع الكترونية في اسكندرية", href: "/ar/web-design-company-alexandria", category: "alex", area: "الإسكندرية" },
  ...AREAS.map((a) => ({ title: `شركة تصميم مواقع الكترونية في ${a.name}`, href: areaPath(a), category: a.region, area: a.name })),
];
