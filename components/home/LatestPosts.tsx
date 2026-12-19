import Image from "next/image";
import { shortAlt } from "@/lib/alt";
import Link from "next/link";
import { getMessages, getTranslations } from "next-intl/server";
import { ButtonLink, Container, ForwardArrow, SectionHeading } from "@/components/ui";
import type { Locale } from "@/i18n/routing";
import { CATEGORY_FIELD, DATE_FIELD, LANG_FILTER, POST_DATE, PUBLISHED, categoryLabel, formatDate, postPath } from "@/lib/blog";
import { client, urlFor } from "@/sanity/lib/client";

type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  category?: string;
  publishedAt?: string;
  mainImage?: { alt?: string; asset?: unknown };
};

async function getPosts(lang: Locale): Promise<Post[]> {
  try {
    return await client.fetch<Post[]>(
      `*[_type == "post" && defined(slug.current) && ${PUBLISHED} && ${LANG_FILTER}]
        | order(${POST_DATE} desc)[0...3] {
          _id, title, "slug": slug.current, excerpt, ${CATEGORY_FIELD}, ${DATE_FIELD}, mainImage
        }`,
      { lang },
      { next: { revalidate: 3600 } }
    );
  } catch (error) {
    console.error("LatestPosts: failed to fetch posts", error);
    return [];
  }
}

export default async function LatestPosts({ locale }: { locale: Locale }) {
  const [t, messages, posts] = await Promise.all([getTranslations("Blog"), getMessages(), getPosts(locale)]);
  if (posts.length === 0) return null;
  const categories = messages.BlogCategories as unknown as Record<string, { value: string; label: string }>;

  return (
    <section aria-labelledby="blog-title" className="relative bg-night-950 py-24 text-white sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="blog-title"
            eyebrow={t("eyebrow")}
            title={
              <>
                {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
              </>
            }
          />
          <ButtonLink href={`/${locale}/blog`} variant="ghost" className="reveal self-start lg:self-auto">
            {t("all")}
            <ForwardArrow />
          </ButtonLink>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post._id} className="reveal">
              <Link
                href={postPath(locale, post.slug)}
                className="group flex h-full flex-col overflow-hidden rounded-card border border-white/[0.08] bg-white/[0.02] transition-colors duration-500 hover:border-brand-400/30"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  {post.mainImage?.asset ? (
                    <Image
                      src={urlFor(post.mainImage).width(720).height(450).auto("format").quality(75).url()}
                      alt={shortAlt(post.mainImage.alt, post.title)}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center gap-3 text-xs text-subtle">
                    {post.category ? <span className="text-brand-300">{categoryLabel(post.category, categories)}</span> : null}
                    {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time> : null}
                  </div>
                  <h3 className="text-lg font-semibold leading-8 text-white transition-colors group-hover:text-brand-200">{post.title}</h3>
                  {post.excerpt ? <p className="line-clamp-2 text-sm leading-7 text-muted">{post.excerpt}</p> : null}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
