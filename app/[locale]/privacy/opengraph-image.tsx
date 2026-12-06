import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { dirOf, type Locale } from "@/i18n/routing";

export const alt = "Amr Salem Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const messages = (await import(`../../../messages/${locale}.json`)).default;
  return renderOgImage({ eyebrow: "Amr Salem Studio", title: messages.Privacy.title, dir: dirOf(locale) });
}
