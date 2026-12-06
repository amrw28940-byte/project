import { writeFileSync } from "node:fs";
import { createClient } from "@sanity/client";
import { TARGET_LOCALES, type TargetLocale } from "../lib/translate/glossary";
import { translatePost, writeClient, type LocaleResult } from "../lib/translate/sanity";
import { TRANSLATION_MODEL } from "../lib/translate/claude";

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const value = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const PRICE = { input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 };

function usage() {
  console.log(`Usage:
  npm run translate -- --sample <slug-or-id> [--locales en]      translate one post, print it, write nothing
  npm run translate -- --all [--locales en,fr,de,es,it,ru] [--force] [--limit N] [--apply]

  --apply   write drafts to Sanity (without it, --all only lists what would be translated)
  --force   re-translate locales that already have a translation (their drafts get replaced)`);
}

function cost(results: LocaleResult[]) {
  const u = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
  for (const r of results) if (r.ok) for (const k of Object.keys(u) as (keyof typeof u)[]) u[k] += r.usage[k];
  const usd = (u.input * PRICE.input + u.output * PRICE.output + u.cacheRead * PRICE.cacheRead + u.cacheWrite * PRICE.cacheWrite) / 1e6;
  return `${u.input} in / ${u.output} out / ${u.cacheRead} cache read tokens ≈ $${usd.toFixed(3)} (${TRANSLATION_MODEL})`;
}

function readClient() {
  if (process.env.SANITY_API_WRITE_TOKEN) return writeClient();
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "xcrcr109",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: "2025-01-01",
    useCdn: false,
    perspective: "published",
  });
}

async function main() {
  const locales = (value("locales")?.split(",") ?? (flag("sample") || value("sample") ? ["en"] : [...TARGET_LOCALES])) as TargetLocale[];
  if (locales.some((l) => !TARGET_LOCALES.includes(l))) throw new Error(`--locales must be among ${TARGET_LOCALES.join(",")}`);

  const sample = value("sample");
  if (sample) {
    if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY is not set");
    const client = readClient();
    const id = await client.fetch<string | null>(`*[_type == "post" && (_id == $s || slug.current == $s)][0]._id`, { s: sample });
    if (!id) throw new Error(`No post found for "${sample}"`);
    const results = await translatePost(id, locales, { dryRun: true, client });
    for (const r of results) {
      if (!r.ok) {
        console.error(`${r.locale}: ${r.error}`);
        continue;
      }
      const file = `translation-sample-${r.locale}.json`;
      writeFileSync(file, JSON.stringify(r.preview, null, 2));
      const p = r.preview!;
      console.log(`\n===== ${r.locale} · /${r.locale}/blog/${r.slug} =====`);
      console.log(`title:          ${p.title}`);
      console.log(`seoTitle:       ${p.seoTitle ?? ""}`);
      console.log(`seoDescription: ${p.seoDescription ?? ""}`);
      console.log(`excerpt:        ${p.excerpt ?? ""}`);
      console.log(`keywords:       ${(p.seoKeywords ?? []).join(" · ")}`);
      console.log(`full document:  ${file}`);
    }
    console.log(`\n${cost(results)}`);
    return;
  }

  if (!flag("all")) return usage();

  const client = writeClient();
  const limit = Number(value("limit") ?? Infinity);
  const posts = await client.fetch<{ _id: string; title: string; have: string[] | null }[]>(
    `*[_type == "post" && !(_id in path("drafts.**")) && (!defined(language) || language == "ar")] | order(publishedAt desc) {
      _id, title,
      "have": *[_type == "translation.metadata" && references(^._id)][0].translations[].language
    }`
  );
  const plan = posts
    .map((p) => ({ ...p, todo: locales.filter((l) => flag("force") || !(p.have ?? []).includes(l)) }))
    .filter((p) => p.todo.length)
    .slice(0, limit);

  console.log(`${plan.length} posts to translate:`);
  for (const p of plan) console.log(`- ${p.title} → ${p.todo.join(", ")}`);
  if (!flag("apply")) return console.log("\nDry run. Add --apply to translate and save drafts.");
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY is not set");

  const all: LocaleResult[] = [];
  for (const p of plan) {
    const results = await translatePost(p._id, p.todo, { client });
    all.push(...results);
    for (const r of results) console.log(r.ok ? `✓ ${p.title} [${r.locale}] → ${r.documentId} (${r.slug})` : `✗ ${p.title} [${r.locale}] ${r.error}`);
  }
  console.log(`\n${cost(all)}`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
