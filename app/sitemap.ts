import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { absoluteUrl } from "@/lib/site";

// يتجدد كل ساعة علشان المقالات الجديدة تظهر من غير build جديد
export const revalidate = 3600;

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: Freq }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "daily" },

  { path: "/services/nextjs", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/seo", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/shopify", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/wordpress", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/landing-pages", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/vidioai", priority: 0.8, changeFrequency: "monthly" },

  { path: "/websitedesigncompanysaudiarabia", priority: 0.9, changeFrequency: "monthly" },
  { path: "/websitedesigncompanyriyadh", priority: 0.8, changeFrequency: "monthly" },
  { path: "/websitedesigncompanyjeddah", priority: 0.8, changeFrequency: "monthly" },
  { path: "/websitedesigncompanykuwait", priority: 0.9, changeFrequency: "monthly" },
  { path: "/websitedesigncompanyuae", priority: 0.9, changeFrequency: "monthly" },
  { path: "/websitedesigncompanydubai", priority: 0.8, changeFrequency: "monthly" },
  { path: "/websitedesigncompanysharjah", priority: 0.8, changeFrequency: "monthly" },
  { path: "/websitedesigncompanyegypt", priority: 0.9, changeFrequency: "monthly" },
  { path: "/websitedesigncompanycairo", priority: 0.8, changeFrequency: "monthly" },
  { path: "/websitedesigncompanyalexandria", priority: 0.8, changeFrequency: "monthly" },
];

type PostEntry = { slug: string; updatedAt: string };

async function getPosts(): Promise<PostEntry[]> {
  try {
    return await client.fetch<PostEntry[]>(
      `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))]
        | order(publishedAt desc) { "slug": slug.current, "updatedAt": _updatedAt }`
    );
  } catch (error) {
    console.error("sitemap: failed to fetch posts", error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: absoluteUrl(r.path),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: absoluteUrl(`/blog/${encodeURIComponent(p.slug)}`),
    lastModified: p.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
