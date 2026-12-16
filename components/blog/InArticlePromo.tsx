import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { LANG_FILTER, POST_DATE, PUBLISHED, postPath } from "@/lib/blog";
import type { Locale } from "@/i18n/routing";

const SERVICE_URL = "https://amrsalm.com";

type PromoStrings = { sentence: string; linkPhrase: string; heading: string };

// Only locales with approved copy render the block. The remaining locales are
// added here once their wording exists; until then nothing is shown for them
// rather than English text on a non-English page.
const STRINGS: Partial<Record<Locale, PromoStrings>> = {
  ar: {
    sentence: "أصمم وأطوّر المواقع الإلكترونية، وتفاصيل خدمات تصميم المواقع موجودة على موقعي.",
    linkPhrase: "تصميم المواقع",
    heading: "اقرأ أيضاً",
  },
  en: {
    sentence: "I design and build websites, and the details of my web design services are on my site.",
    linkPhrase: "web design services",
    heading: "Read more",
  },
  fr: {
    sentence: "Je conçois et développe des sites web, et le détail de mes services de création de sites figure sur mon site.",
    linkPhrase: "services de création de sites",
    heading: "À lire aussi",
  },
  de: {
    sentence: "Ich entwerfe und entwickle Websites, und die Details meiner Webdesign-Leistungen stehen auf meiner Website.",
    linkPhrase: "Webdesign-Leistungen",
    heading: "Weiterlesen",
  },
  es: {
    sentence: "Diseño y desarrollo sitios web, y los detalles de mis servicios de diseño web están en mi sitio.",
    linkPhrase: "servicios de diseño web",
    heading: "Lee también",
  },
  it: {
    sentence: "Realizzo e sviluppo siti web, e i dettagli dei miei servizi di web design sono sul mio sito.",
    linkPhrase: "servizi di web design",
    heading: "Leggi anche",
  },
  ru: {
    sentence: "Я проектирую и разрабатываю сайты, а подробности моих услуг по веб-дизайну есть на моём сайте.",
    linkPhrase: "услуг по веб-дизайну",
    heading: "Читайте также",
  },
};

type RecentPost = { _id: string; title?: string; slug?: string };

async function recentPosts(locale: Locale, currentId: string): Promise<RecentPost[]> {
  try {
    return await client.fetch<RecentPost[]>(
      `*[_type == "post" && ${PUBLISHED} && ${LANG_FILTER} && _id != $currentId && defined(slug.current)] | order(${POST_DATE} desc)[0...3]{
        _id,
        title,
        "slug": slug.current
      }`,
      { lang: locale, currentId }
    );
  } catch (error) {
    console.error("in-article promo: failed to load recent posts", error);
    return [];
  }
}

export default async function InArticlePromo({ locale, currentId }: { locale: Locale; currentId: string }) {
  const strings = STRINGS[locale];
  if (!strings) return null;

  const posts = await recentPosts(locale, currentId);
  const [before, after] = strings.sentence.split(strings.linkPhrase);

  return (
    <aside
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="my-10 rounded-2xl border-2 border-emerald-300 bg-[#f3f7f4] p-5 sm:p-6"
    >
      <p className="text-slate-800 font-bold text-sm sm:text-base leading-relaxed">
        {after === undefined ? (
          strings.sentence
        ) : (
          <>
            {before}
            <a
              href={SERVICE_URL}
              className="text-emerald-800 font-black underline decoration-emerald-500 decoration-2 underline-offset-4 hover:text-emerald-600"
            >
              {strings.linkPhrase}
            </a>
            {after}
          </>
        )}
      </p>

      {posts.length > 0 && (
        <nav aria-label={strings.heading} className="mt-4 pt-4 border-t-2 border-emerald-200">
          <p className="text-xs font-black text-slate-500 mb-2">{strings.heading}</p>
          <ul className="space-y-2">
            {posts.map((post) => (
              <li key={post._id}>
                <Link
                  href={postPath(locale, post.slug || "")}
                  className="text-emerald-900 font-bold text-sm sm:text-base hover:text-emerald-600 hover:underline"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </aside>
  );
}
