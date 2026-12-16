import { NextResponse } from "next/server";
import { client } from "../../../../sanity/lib/client";
import { CATEGORY_FIELD, POST_DATE } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || "";

  try {
    const query = q
      ? `*[_type == "post" && (!defined(language) || language == "ar") && (title match $q || excerpt match $q || category match $q)] | order(${POST_DATE} desc)[0...6] {
          title,
          "slug": slug.current,
          excerpt,
          ${CATEGORY_FIELD},
          publishedAt
        }`
      : `*[_type == "post" && (!defined(language) || language == "ar")] | order(${POST_DATE} desc)[0...6] {
          title,
          "slug": slug.current,
          excerpt,
          ${CATEGORY_FIELD},
          publishedAt
        }`;

    const posts = await client.fetch(query, q ? { q: `*${q}*` } : {});

    return NextResponse.json({
      count: posts.length,
      posts: posts.map((p: any) => ({
        title: p.title,
        category: p.category || "عام",
        excerpt: p.excerpt || "",
        url: `${SITE_URL}/ar/blog/${p.slug}`,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      { error: "حدث خطأ أثناء البحث في المقالات" },
      { status: 500 }
    );
  }
}