import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { findArea } from "@/content/areas";

export const alt = "Amr Salem Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ locale: string; area: string }> }) {
  const { area } = await params;
  const a = findArea(area);
  return renderOgImage({
    eyebrow: a ? `تصميم مواقع — ${a.name}` : "Amr Salem Studio",
    title: a ? `شركة تصميم مواقع الكترونية في ${a.name}` : "Amr Salem Studio",
    dir: "rtl",
  });
}
