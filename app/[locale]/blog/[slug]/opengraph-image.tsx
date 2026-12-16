import { renderCoverOgImage, renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { client, urlFor } from "@/sanity/lib/client";
import { stripBrandSuffix } from "@/lib/site";
import { CATEGORY_FIELD, LANG_FILTER, categoryLabel } from "@/lib/blog";
import { dirOf, type Locale } from "@/i18n/routing";

export const alt = "Amr Salem Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const revalidate = 3600;

type OgPost = { title?: string; seoTitle?: string; category?: string; mainImage?: unknown } | null;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug, locale: raw } = await params;
  const locale = raw as Locale;
  const messages = (await import(`../../../../messages/${locale}.json`)).default;
  let post: OgPost = null;
  try {
    post = await client.fetch<OgPost>(
      `*[_type == "post" && slug.current == $slug && ${LANG_FILTER}][0]{ title, seoTitle, ${CATEGORY_FIELD}, mainImage }`,
      { slug: decodeURIComponent(slug), lang: locale }
    );
  } catch (error) {
    console.error("og-image: failed to fetch post", error);
  }

  // The article cover already carries the headline, so it is used as the share
  // image as-is. Stamping the title over it printed the headline twice.
  if (post?.mainImage) {
    return renderCoverOgImage(
      urlFor(post.mainImage).width(1200).height(630).fit("crop").format("jpg").quality(80).url()
    );
  }

  const title = stripBrandSuffix(post?.title || post?.seoTitle || messages.BlogPost.ogFallback);

  return renderOgImage({
    eyebrow: categoryLabel(post?.category, messages.BlogCategories) || messages.BlogPost.ogEyebrow,
    title,
    dir: dirOf(locale),
  });
}
