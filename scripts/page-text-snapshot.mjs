import fs from "node:fs";

const [, , base = "http://localhost:3100", out = "page-text-snapshot.json", compare, only] = process.argv;

const PAGES = [
  "/ar/about",
  "/ar/contact",
  "/ar/projects",
  "/ar/services/nextjs",
  "/ar/services/seo",
  "/ar/services/shopify",
  "/ar/services/wordpress",
  "/ar/services/landing-pages",
  "/ar/services/ai-video",
  "/ar/web-design-company-saudi-arabia",
  "/ar/web-design-company-riyadh",
  "/ar/web-design-company-jeddah",
  "/ar/web-design-company-kuwait",
  "/ar/web-design-company-uae",
  "/ar/web-design-company-dubai",
  "/ar/web-design-company-sharjah",
  "/ar/web-design-company-egypt",
  "/ar/web-design-company-cairo",
  "/ar/web-design-company-alexandria",
];

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&");

function words(html) {
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html;
  const body = main
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  return decode(body)
    .split(/\s+/)
    .filter((w) => /[؀-ۿ]/.test(w));
}

const result = {};
const TARGET = only ? PAGES.filter((p) => only.split(",").some((o) => p.includes(o))) : PAGES;
for (const p of TARGET) {
  const html = await (await fetch(base + p)).text();
  result[p] = words(html);
}

if (compare) {
  const before = JSON.parse(fs.readFileSync(compare, "utf8"));
  let bad = 0;
  for (const p of TARGET) {
    const a = before[p] ?? [];
    const b = result[p] ?? [];
    const same = a.length === b.length && a.every((w, i) => w === b[i]);
    if (same) {
      console.log(`✓ ${p} (${b.length} words)`);
      continue;
    }
    bad++;
    let i = 0;
    while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++;
    console.log(`✗ ${p}: ${a.length} → ${b.length} words; first difference at word ${i}`);
    console.log(`   before: ${a.slice(i, i + 12).join(" ")}`);
    console.log(`   after:  ${b.slice(i, i + 12).join(" ")}`);
  }
  process.exit(bad ? 1 : 0);
} else {
  fs.writeFileSync(out, JSON.stringify(result));
  for (const p of PAGES) console.log(`${p}: ${result[p].length} words`);
}
