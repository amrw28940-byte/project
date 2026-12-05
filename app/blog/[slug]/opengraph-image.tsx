import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { client, urlFor } from "@/sanity/lib/client";
import { stripBrandSuffix } from "@/lib/site";

export const alt = "صورة المقال";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const revalidate = 3600;

type OgPost = { title?: string; seoTitle?: string; category?: string; mainImage?: unknown } | null;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post: OgPost = null;
  try {
    post = await client.fetch<OgPost>(
      `*[_type == "post" && slug.current == $slug][0]{ title, seoTitle, category, mainImage }`,
      { slug: decodeURIComponent(slug) }
    );
  } catch (error) {
    console.error("og-image: failed to fetch post", error);
  }

  const title = stripBrandSuffix(post?.title || post?.seoTitle || "مدونة Amr Salem Studio");
  const backgroundUrl = post?.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).format("jpg").quality(75).url()
    : null;

  return renderOgImage({
    eyebrow: post?.category || "المدونة",
    title,
    backgroundUrl,
  });
}
