import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — تصميم مواقع احترافية وتحسين محركات البحث SEO`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "Next.js • WordPress • Shopify • SEO",
    title: "تصميم مواقع احترافية سريعة تتصدر نتائج جوجل",
  });
}
