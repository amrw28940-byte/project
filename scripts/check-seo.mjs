// فحص SEO سريع لكل صفحات الموقع على سيرفر شغال:
//   node scripts/check-seo.mjs http://localhost:3000
// بيتأكد من: canonical على الدومين الصح، عنوان بدون تكرار للاسم، og:image،
// JSON-LD سليم وفيه الحقول الأساسية، وأسئلة FAQPage موجودة فعلاً في نص الصفحة.

const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://amrsalm.com";

const sitemapXml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");

const REQUIRED = {
  Organization: ["name", "url", "logo"],
  WebSite: ["name", "url"],
  Person: ["name"],
  Service: ["name", "provider"],
  BlogPosting: ["headline", "datePublished", "author", "image"],
  BreadcrumbList: ["itemListElement"],
  FAQPage: ["mainEntity"],
};

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const norm = (s) => decode(s).replace(/\s+/g, " ").trim();

let errors = 0;
const fail = (path, msg) => {
  errors++;
  console.log(`  ✗ ${path}: ${msg}`);
};

function nodesOf(data) {
  const list = Array.isArray(data) ? data : [data];
  return list.flatMap((d) => (d["@graph"] ? d["@graph"] : [d]));
}

for (const path of paths) {
  const res = await fetch(BASE + encodeURI(decodeURI(path)));
  if (!res.ok) {
    fail(path, `HTTP ${res.status}`);
    continue;
  }
  const html = await res.text();

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const expected = SITE + (path === "/" ? "" : path);
  if (!canonical) fail(path, "مفيش canonical");
  else if (decodeURI(canonical).replace(/\/$/, "") !== decodeURI(expected).replace(/\/$/, ""))
    fail(path, `canonical غلط: ${canonical}`);

  const title = norm(html.match(/<title>([^<]*)<\/title>/)?.[1] || "");
  if (!title) fail(path, "مفيش title");
  if ((title.match(/Amr Salem Studio/g) || []).length > 1 || /عمرو سالم.*\|.*عمرو سالم/.test(title))
    fail(path, `الاسم مكرر في العنوان: ${title}`);

  if (!/<meta property="og:image" content="https:\/\/amrsalm\.com\//.test(html)) fail(path, "og:image مش موجودة أو مش على الدومين");
  if (/yourwebsite\.com/.test(html)) fail(path, "فيه yourwebsite.com");

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(path, `عدد h1 = ${h1s}`);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (blocks.length === 0) fail(path, "مفيش JSON-LD");

  // نص الصفحة الظاهر (تقريبي) للتحقق من أسئلة FAQ
  const visible = norm(
    html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<[^>]+>/g, " ")
  );

  for (const raw of blocks) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      fail(path, `JSON-LD مش valid: ${e.message}`);
      continue;
    }
    for (const node of nodesOf(data)) {
      const types = [].concat(node["@type"] || []);
      for (const t of types) {
        for (const key of REQUIRED[t] || []) if (node[key] == null) fail(path, `${t} ناقصه ${key}`);
      }
      if (types.includes("FAQPage")) {
        for (const q of node.mainEntity || []) {
          const text = norm(q.name || "");
          if (!text || !q.acceptedAnswer?.text) fail(path, "سؤال FAQ ناقص");
          else if (!visible.includes(text)) fail(path, `سؤال FAQ مش ظاهر في الصفحة: "${text.slice(0, 60)}…"`);
        }
      }
    }
  }
  console.log(`${path}  ✓ ${blocks.length} JSON-LD`);
}

console.log(errors ? `\n${errors} مشكلة` : "\nكل الصفحات سليمة ✓");
process.exit(errors ? 1 : 0);
