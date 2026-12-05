import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { SITE_NAME } from "@/lib/site";
import { dirOf, type Locale } from "@/i18n/routing";

export const alt = `${SITE_NAME} — Web design & SEO`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const messages = (await import(`../../messages/${locale}.json`)).default;
  return renderOgImage({
    eyebrow: "Next.js • WordPress • Shopify • SEO",
    title: messages.Meta.ogTitle,
    dir: dirOf(locale),
  });
}
