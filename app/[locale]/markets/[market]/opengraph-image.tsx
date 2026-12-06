import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { findMarket } from "@/content/markets";

export const alt = "Amr Salem Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ locale: string; market: string }> }) {
  const { locale, market } = await params;
  const m = findMarket(locale, market);
  return renderOgImage({
    eyebrow: m?.eyebrow ?? "Amr Salem Studio",
    title: m ? `${m.h1} ${m.h1Highlight}` : "Amr Salem Studio",
    dir: "ltr",
  });
}
