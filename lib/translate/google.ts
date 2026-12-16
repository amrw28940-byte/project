import { BRAND_NAMES, type TargetLocale } from "./glossary";
import { toSlug, type Segment } from "./post";

const ENDPOINT = "https://translate.googleapis.com/translate_a/t";
const BATCH_CHARS = 4000;
const BATCH_ITEMS = 40;
const CONCURRENCY = 3;
const ATTEMPTS = 4;

const ARABIC = /[\u0600-\u06FF]/;
const INLINE = new Set(["a", "abbr", "b", "bdi", "cite", "del", "em", "font", "i", "ins", "label", "mark", "q", "s", "small", "span", "strong", "sub", "sup", "time", "u"]);
const ATOMIC = new Set(["code", "kbd", "samp", "var"]);
const TOKENS = /<!--[\s\S]*?-->|<(script|style|pre|svg|textarea|code|kbd|samp|var)\b(?:"[^"]*"|'[^']*'|[^'">])*>[\s\S]*?<\/\1\s*>|<!?\/?[a-zA-Z](?:"[^"]*"|'[^']*'|[^'">])*>/gi;
const TEXT_ATTRIBUTES = /(\s(?:alt|title|aria-label|placeholder)\s*=\s*)("([^"]*)"|'([^']*)')/gi;
const JSON_LD = /^(<script\b[^>]*application\/ld\+json[^>]*>)([\s\S]*)(<\/script\s*>)$/i;

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeAttribute = (s: string) => escapeHtml(s).replace(/"/g, "&quot;");
const unescapeHtml = (s: string) =>
  s
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, "\u00a0")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

function normalizeBrands(text: string) {
  let out = text;
  for (const [arabic, latin] of BRAND_NAMES)
    out = out.replace(new RegExp(`(?<![\\u0600-\\u06FF])([وفبلك]?)${arabic}(?![\\u0600-\\u06FF])`, "g"), (_, prefix) => (prefix ? `${prefix} ${latin}` : latin));
  return out;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(locale: TargetLocale, items: string[]): Promise<string[]> {
  const body = new URLSearchParams();
  for (const item of items) body.append("q", item);
  let status = 0;
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    if (attempt) await wait(1500 * 2 ** (attempt - 1));
    try {
      const res = await fetch(`${ENDPOINT}?client=gtx&sl=ar&tl=${locale}&format=html`, {
        method: "POST",
        body,
        cache: "no-store",
        signal: AbortSignal.timeout(20000),
      });
      status = res.status;
      if (!res.ok) continue;
      const data: unknown = await res.json();
      if (Array.isArray(data) && data.length === items.length && data.every((x) => typeof x === "string")) return data as string[];
    } catch {
      continue;
    }
  }
  throw new Error(status === 429 ? "خدمة الترجمة مشغولة، جرب تاني بعد شوية" : `خدمة الترجمة مردتش (${status || "network"})`);
}

class Translator {
  private cache = new Map<string, string>();
  private queue = new Set<string>();

  constructor(private locale: TargetLocale) {}

  get(markup: string): string {
    const source = normalizeBrands(markup);
    if (!ARABIC.test(source)) return source;
    const hit = this.cache.get(source);
    if (hit !== undefined) return hit;
    this.queue.add(source);
    return source;
  }

  async flush(): Promise<boolean> {
    const pending = [...this.queue];
    this.queue.clear();
    if (!pending.length) return false;
    const batches: string[][] = [];
    let size = Infinity;
    for (const item of pending) {
      if (size + item.length > BATCH_CHARS || batches[batches.length - 1].length >= BATCH_ITEMS) {
        batches.push([]);
        size = 0;
      }
      batches[batches.length - 1].push(item);
      size += item.length;
    }
    let next = 0;
    const worker = async () => {
      while (next < batches.length) {
        const batch = batches[next++];
        const result = await request(this.locale, batch);
        batch.forEach((source, i) => this.cache.set(source, this.tidy(result[i])));
      }
    };
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    return true;
  }

  private tidy(text: string) {
    const out = text.replace(/،/g, ",").replace(/؛/g, ";").replace(/؟/g, "?").trim();
    return this.locale === "fr" ? out.replace(/ +([.,])(?=\s|<|$)/g, "$1") : out.replace(/ +([.,!?;:])(?=\s|<|$)/g, "$1");
  }
}

type Piece = { type: "text" | "open" | "close" | "void" | "atomic"; raw: string };

function isBalanced(pieces: Piece[]) {
  let depth = 0;
  for (const p of pieces) {
    if (p.type === "open") depth++;
    if (p.type === "close" && --depth < 0) return false;
  }
  return depth === 0;
}

function translateText(t: Translator, raw: string) {
  if (!ARABIC.test(raw)) return raw;
  const [, before, core, after] = raw.match(/^(\s*)([\s\S]*?)(\s*)$/)!;
  return before + t.get(core.replace(/\s+/g, " ")) + after;
}

function translateRun(t: Translator, pieces: Piece[]): string {
  const separate = () => pieces.map((p) => (p.type === "text" ? translateText(t, p.raw) : p.raw)).join("");
  if (!pieces.some((p) => p.type === "text" && ARABIC.test(p.raw))) return separate();
  if (pieces.length === 1 || !isBalanced(pieces)) return separate();

  const closers = new Map<number, string>();
  const stack: number[] = [];
  let markup = "";
  pieces.forEach((p, i) => {
    if (p.type === "text") markup += p.raw.replace(/\s+/g, " ");
    else if (p.type === "open") {
      stack.push(i);
      markup += `<a i=${i}>`;
    } else if (p.type === "close") {
      closers.set(stack.pop()!, p.raw);
      markup += "</a>";
    } else if (p.type === "void") markup += `<br i=${i}>`;
    else markup += `<span translate="no" i=${i}>${escapeHtml(p.raw.replace(/<[^>]*>/g, "")).slice(0, 60)}</span>`;
  });

  const core = markup.trim();
  const translated = t.get(core);
  if (translated === normalizeBrands(core) && ARABIC.test(translated)) return separate();

  const seen = new Set<number>();
  const open: number[] = [];
  let valid = true;
  const restored = translated.replace(/<span[^>]*\bi=["']?(\d+)["']?[^>]*>[\s\S]*?<\/span>|<(a|br)\s+i=["']?(\d+)["']?\s*\/?>|<\/a>/g, (match, atomic, _name, tag) => {
    if (match === "</a>") {
      const index = open.pop();
      if (index === undefined) valid = false;
      return index === undefined ? "" : (closers.get(index) ?? "");
    }
    const index = Number(atomic ?? tag);
    if (seen.has(index) || !pieces[index]) valid = false;
    seen.add(index);
    if (pieces[index]?.type === "open") open.push(index);
    return pieces[index]?.raw ?? "";
  });
  const expected = pieces.filter((p) => p.type !== "text" && p.type !== "close").length;
  if (!valid || open.length || seen.size !== expected) return separate();
  return (markup.match(/^\s*/)![0] ? " " : "") + restored + (markup.match(/\s*$/)![0] ? " " : "");
}

function translatePlain(t: Translator, text: string) {
  return text
    .split(/(\r?\n)/)
    .map((line) => unescapeHtml(translateText(t, escapeHtml(line))))
    .join("");
}

function translateRich(t: Translator, text: string) {
  const pieces: Piece[] = text
    .split(/(<\/?m\d+>|\r?\n)/)
    .filter(Boolean)
    .map((raw) => {
      if (/^<m\d+>$/.test(raw)) return { type: "open", raw };
      if (/^<\/m\d+>$/.test(raw)) return { type: "close", raw };
      if (/^\r?\n$/.test(raw)) return { type: "void", raw };
      return { type: "text", raw: escapeHtml(raw) };
    });
  return unescapeHtml(translateRun(t, pieces));
}

function translateJson(t: Translator, value: unknown): unknown {
  if (typeof value === "string") return ARABIC.test(value) && !/^https?:/.test(value) ? translatePlain(t, value) : value;
  if (Array.isArray(value)) return value.map((v) => translateJson(t, v));
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === "inLanguage" ? v : translateJson(t, v)]));
  return value;
}

function flipCss(css: string) {
  return css
    .replace(/(direction\s*:\s*)rtl/gi, "$1ltr")
    .replace(/((?:text-align|float)\s*:\s*)(left|right)/gi, (_, property, side) => property + (side.toLowerCase() === "left" ? "right" : "left"))
    .replace(/((?:border|margin|padding)-)(left|right)(?=[\w-]*\s*:)/gi, (_, property, side) => property + (side.toLowerCase() === "left" ? "right" : "left"));
}

function translateTag(t: Translator, tag: string, locale: TargetLocale) {
  return tag
    .replace(TEXT_ATTRIBUTES, (match, name, _quoted, double, single) => {
      const value = double ?? single ?? "";
      return ARABIC.test(value) ? `${name}"${escapeAttribute(translatePlain(t, unescapeHtml(value)))}"` : match;
    })
    .replace(/(\sstyle\s*=\s*)("[^"]*"|'[^']*')/gi, (_, name, value) => name + flipCss(value))
    .replace(/(\sdir\s*=\s*)(["']?)rtl\2/gi, '$1"ltr"')
    .replace(/(\slang\s*=\s*)(["']?)ar(?:-[a-z]+)?\2(?=[\s>/])/gi, `$1"${locale}"`);
}

function translateHtml(t: Translator, html: string, locale: TargetLocale) {
  let out = "";
  let run: Piece[] = [];
  const endRun = () => {
    if (run.length) out += translateRun(t, run);
    run = [];
  };
  const text = (raw: string) => {
    if (raw) run.push({ type: "text", raw });
  };

  let last = 0;
  for (const m of html.matchAll(TOKENS)) {
    text(html.slice(last, m.index));
    last = m.index + m[0].length;
    const raw = m[0];
    const name = raw.match(/^<\/?([a-zA-Z][\w-]*)/)?.[1].toLowerCase() ?? "";
    if (ATOMIC.has(name)) run.push({ type: "atomic", raw });
    else if (name === "br") run.push({ type: "void", raw });
    else if (INLINE.has(name)) run.push({ type: raw.startsWith("</") ? "close" : "open", raw: translateTag(t, raw, locale) });
    else {
      endRun();
      const ld = raw.match(JSON_LD);
      if (ld) {
        try {
          const json = JSON.stringify(translateJson(t, JSON.parse(ld[2])), null, 2).replace(/</g, "\\u003c");
          out += ld[1] + json.replace(/("inLanguage":\s*")ar[^"]*"/g, `$1${locale}"`) + ld[3];
        } catch {
          out += raw;
        }
      } else if (name === "style") out += flipCss(raw);
      else out += m[1] || raw.startsWith("<!--") ? raw : translateTag(t, raw, locale);
    }
  }
  text(html.slice(last));
  endRun();
  return out;
}

function translateSegment(t: Translator, segment: Segment, locale: TargetLocale) {
  if (segment.kind === "html") return translateHtml(t, segment.text, locale);
  if (segment.kind === "rich") return translateRich(t, segment.text);
  return translatePlain(t, segment.text);
}

export async function translateSegments(locale: TargetLocale, segments: Segment[]): Promise<{ slug: string; translated: Map<string, string> }> {
  const t = new Translator(locale);
  const run = () => new Map(segments.map((s) => [s.id, translateSegment(t, s, locale)]));
  let translated = run();
  for (let pass = 0; pass < 4 && (await t.flush()); pass++) translated = run();
  return { slug: [...new Set(toSlug(translated.get("title") ?? "").split("-"))].slice(0, 10).join("-"), translated };
}
