"use client";

import { IMAGE_WIDTHS } from "./imageWidths.mjs";

type LoaderProps = { src: string; width: number; quality?: number };

function sanityUrl(src: string, width: number, quality: number) {
  const url = new URL(src);
  const p = url.searchParams;
  const baseWidth = Number(p.get("w"));
  const baseHeight = Number(p.get("h"));
  const target = baseWidth ? Math.min(width, baseWidth) : width;
  p.set("w", String(target));
  if (baseWidth && baseHeight) p.set("h", String(Math.round((baseHeight * target) / baseWidth)));
  if (!p.has("fit")) p.set("fit", "max");
  // auto=format only negotiates WebP when the client asks for it; a crawler gets the
  // original PNG (up to 1.4 MB for a 1672x941 screenshot). Ask for WebP explicitly.
  if (!p.has("fm")) p.set("fm", "webp");
  p.set("q", String(quality));
  return url.toString();
}

export default function imageLoader({ src, width, quality = 75 }: LoaderProps) {
  if (src.startsWith("https://cdn.sanity.io/")) return sanityUrl(src, width, quality);
  if (!src.startsWith("/") || !/\.(webp|png|jpe?g)$/i.test(src)) return src;
  if (process.env.NODE_ENV !== "production") return `${src}?w=${width}`;
  // Nothing on the site shows a local image wider than 1200 CSS pixels, but the srcset still
  // offered a 1920 variant of every portfolio shot and of the brand mark, and those files are
  // the ones a crawl reports as over 100 KB. Cap the request rather than soften the picture.
  const MAX_LOCAL_WIDTH = 1200;
  const size = IMAGE_WIDTHS.find((w) => w >= Math.min(width, MAX_LOCAL_WIDTH)) ?? MAX_LOCAL_WIDTH;
  return `/_img/${size}${encodeURI(decodeURI(src))}.webp`;
}
