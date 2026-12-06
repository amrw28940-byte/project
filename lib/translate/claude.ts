import Anthropic from "@anthropic-ai/sdk";
import { GLOSSARY, KEEP_AS_IS, LANGUAGE_NAMES, type TargetLocale } from "./glossary";
import type { Segment } from "./post";

export const TRANSLATION_MODEL = "claude-opus-5-5";
const BATCH_CHARS = 24000;

const RULES = `You are a senior localization specialist for a web design, web development and SEO studio. You translate blog content written mostly in Arabic (sometimes mixed with English) for readers in a specific target market.

How to translate:
- Localize, don't transliterate: write the way a native professional copywriter in the target market would, with natural phrasing, local search vocabulary and idioms. Keep the meaning, tone, structure and level of detail of the source.
- Never add, remove or change facts, numbers, prices, statistics, names of clients, dates, promises or claims. If the source gives an Egyptian or Gulf example, keep it as is.
- Keep these names exactly as written: ${KEEP_AS_IS.join(", ")}. Keep code, file names, commands, URLs, email addresses and phone numbers unchanged.
- Use the glossary terms given for the target language whenever the concept appears.
- Headings and titles: concise and keyword-rich for that market. "seoTitle" should stay under about 60 characters and "seoDescription" under about 160 characters when the source allows it. Translate "seoKeywords" items into the phrases people in that market actually search for.

Segment kinds:
- "text": plain text. Return plain text.
- "rich": a paragraph whose formatted runs (bold, links, etc.) are wrapped in tags like <m0>...</m0>, <m3>...</m3>. Return the translated paragraph with every tag pair from the source exactly once, wrapped around the translated words that correspond to the original run. Do not invent new tags, do not drop tags, do not add any other markup.
- "html": an HTML fragment or document. Translate only human-visible text and the values of alt, title, aria-label and placeholder attributes. Keep every tag, attribute name, class, id, style, href/src URL, <code>/<pre> content and <style>/<script> code unchanged, except: inside <script type="application/ld+json"> translate only human-readable string values (name, headline, description, text, question and answer text) and keep keys, @-fields and URLs; change dir="rtl" to dir="ltr" and lang="ar" to the target language code when the target language is written left to right. Return the full fragment, not a summary.

Output: return every segment id from the input exactly once with its translation, plus "slug": a short SEO URL slug for the article in the target language (lowercase Latin letters a-z, digits and hyphens only, 3 to 8 words, Russian transliterated to Latin), built from the translated title and its main keyword.`;

const SCHEMA = {
  type: "object",
  properties: {
    slug: { type: "string" },
    segments: {
      type: "array",
      items: {
        type: "object",
        properties: { id: { type: "string" }, text: { type: "string" } },
        required: ["id", "text"],
        additionalProperties: false,
      },
    },
  },
  required: ["slug", "segments"],
  additionalProperties: false,
};

type Result = { slug: string; segments: { id: string; text: string }[] };

export type TranslationUsage = { input: number; output: number; cacheRead: number; cacheWrite: number };

function batches(segments: Segment[]): Segment[][] {
  const out: Segment[][] = [];
  let current: Segment[] = [];
  let size = 0;
  for (const s of segments) {
    if (current.length && size + s.text.length > BATCH_CHARS) {
      out.push(current);
      current = [];
      size = 0;
    }
    current.push(s);
    size += s.text.length;
  }
  if (current.length) out.push(current);
  return out;
}

function glossaryBlock(locale: TargetLocale) {
  const lines = GLOSSARY[locale].map(([src, dst]) => `- ${src} → ${dst}`).join("\n");
  return `Target language: ${LANGUAGE_NAMES[locale]} (code "${locale}").\nGlossary (source → target):\n${lines}`;
}

async function translateBatch(
  client: Anthropic,
  locale: TargetLocale,
  segments: Segment[],
  usage: TranslationUsage
): Promise<Result> {
  const stream = client.beta.messages.stream({
    model: TRANSLATION_MODEL,
    max_tokens: 64000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "medium", format: { type: "json_schema", schema: SCHEMA } },
    system: [
      { type: "text", text: RULES, cache_control: { type: "ephemeral" } },
      { type: "text", text: glossaryBlock(locale), cache_control: { type: "ephemeral" } },
    ],
    messages: [
      {
        role: "user",
        content: `Translate these segments into ${LANGUAGE_NAMES[locale]}.\n\n${JSON.stringify({ segments }, null, 1)}`,
      },
    ],
  });
  const message = await stream.finalMessage();

  usage.input += message.usage.input_tokens;
  usage.output += message.usage.output_tokens;
  usage.cacheRead += message.usage.cache_read_input_tokens ?? 0;
  usage.cacheWrite += message.usage.cache_creation_input_tokens ?? 0;

  if (message.stop_reason === "refusal") throw new Error(`The model declined to translate (${message.stop_details?.category ?? "no category"})`);
  if (message.stop_reason === "max_tokens") throw new Error("Translation output was cut off (max_tokens)");

  const text = message.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  return JSON.parse(text) as Result;
}

export async function translateSegments(
  locale: TargetLocale,
  segments: Segment[],
  client = new Anthropic()
): Promise<{ slug: string; translated: Map<string, string>; usage: TranslationUsage }> {
  const usage: TranslationUsage = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
  const translated = new Map<string, string>();
  let slug = "";

  for (const batch of batches(segments)) {
    let pending = batch;
    for (let attempt = 0; attempt < 2 && pending.length; attempt++) {
      const result = await translateBatch(client, locale, pending, usage);
      if (!slug && result.slug) slug = result.slug;
      const wanted = new Set(pending.map((s) => s.id));
      for (const s of result.segments) if (wanted.has(s.id) && s.text.trim()) translated.set(s.id, s.text);
      pending = pending.filter((s) => !translated.has(s.id));
    }
    if (pending.length) throw new Error(`Missing translations for: ${pending.map((s) => s.id).join(", ")}`);
  }

  return { slug, translated, usage };
}
