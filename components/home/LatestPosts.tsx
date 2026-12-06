import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ButtonLink, Container, ForwardArrow, SectionHeading } from "@/components/ui";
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

async function getPosts(): Promise<Post[]> {
  try {
    return await client.fetch<Post[]>(
      `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**")) && (!defined(language) || language == "ar")]
        | order(publishedAt desc)[0...3] {
          _id, title, "slug": slug.current, excerpt, category, publishedAt, mainImage
        }`,
      {},
      { next: { revalidate: 3600 } }
    );
  } catch (error) {
    console.error("LatestPosts: failed to fetch posts", error);
    return [];
  }
}

const dateFmt = new Intl.DateTimeFormat("ar-EG", { year: "numeric", month: "long", day: "numeric" });

export default async function LatestPosts() {
  const t = await getTranslations("Blog");
  const posts = await getPosts();
  if (posts.length === 0) return null;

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
          <ButtonLink href="/ar/blog" variant="ghost" className="reveal self-start lg:self-auto">
            {t("all")}
            <ForwardArrow />
          </ButtonLink>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post._id} className="reveal">
              <Link
                href={`/ar/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-card border border-white/[0.08] bg-white/[0.02] transition-colors duration-500 hover:border-brand-400/30"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  {post.mainImage?.asset ? (
                    <Image
                      src={urlFor(post.mainImage).width(720).height(450).auto("format").quality(75).url()}
                      alt={post.mainImage.alt || post.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center gap-3 text-xs text-subtle">
                    {post.category ? <span className="text-brand-300">{post.category}</span> : null}
                    {post.publishedAt ? <time dateTime={post.publishedAt}>{dateFmt.format(new Date(post.publishedAt))}</time> : null}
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
