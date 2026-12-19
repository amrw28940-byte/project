const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—",
  hellip: "…", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", copy: "©", reg: "®", trade: "™",
  laquo: "«", raquo: "»", middot: "·", bull: "•", times: "×", euro: "€", pound: "£", yen: "¥",
};

export function decodeEntities(input: string): string {
  return input.replace(/&(#x?[0-9a-f]+|[a-z][a-z0-9]*);/gi, (whole, name: string) => {
    if (name.startsWith("#")) {
      const code = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) return whole;
      try {
        return String.fromCodePoint(code);
      } catch {
        return whole;
      }
    }
    const hit = ENTITIES[name.toLowerCase()];
    return hit ?? whole;
  });
}

export function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

/** Text a crawler sees when it does not run JavaScript. */
export function visibleText(html: string): string {
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<template\b[^>]*>[\s\S]*?<\/template>/gi, " ")
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, " ")
    .replace(/<head\b[^>]*>[\s\S]*?<\/head>/gi, " ");
  return stripTags(cleaned);
}

export function attrs(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  const body = tag.replace(/^<\s*[a-zA-Z0-9-]+/, "").replace(/\/?>$/, "");
  let match: RegExpExecArray | null;
  while ((match = re.exec(body))) {
    const name = match[1].toLowerCase();
    const value = match[3] ?? match[4] ?? match[5] ?? "";
    if (!(name in out)) out[name] = decodeEntities(value);
  }
  return out;
}

export function tagText(html: string, name: string): string | null {
  const re = new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)<\\/${name}>`, "i");
  const match = re.exec(html);
  if (!match) return null;
  const text = stripTags(match[1]);
  return text || null;
}

export function metaContent(html: string, key: string, value: string): string | null {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const a = attrs(tag);
    if ((a[key] ?? "").toLowerCase() === value.toLowerCase() && a.content) return a.content.trim();
  }
  return null;
}

export function metaContents(html: string, key: string, value: string): string[] {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  return tags
    .map(attrs)
    .filter((a) => (a[key] ?? "").toLowerCase() === value.toLowerCase() && a.content)
    .map((a) => a.content.trim());
}

export function linkRels(html: string): { rel: string; href: string; hreflang?: string }[] {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  return tags.map((tag) => {
    const a = attrs(tag);
    return { rel: (a.rel ?? "").toLowerCase(), href: a.href ?? "", hreflang: a.hreflang };
  });
}

export function headings(html: string): { level: number; text: string }[] {
  const out: { level: number; text: string }[] = [];
  const re = /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    const text = stripTags(match[2]);
    if (text) out.push({ level: Number(match[1]), text });
  }
  return out;
}

export function images(html: string): Record<string, string>[] {
  return (html.match(/<img\b[^>]*>/gi) ?? []).map(attrs);
}

export function anchors(html: string): { href: string; text: string; rel: string }[] {
  const out: { href: string; text: string; rel: string }[] = [];
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    const a = attrs(`<a${match[1]}>`);
    if (!a.href) continue;
    out.push({ href: a.href, text: stripTags(match[2]).slice(0, 120), rel: (a.rel ?? "").toLowerCase() });
  }
  return out;
}

export function scripts(html: string): { src: string | null; type: string; inline: number; blocking: boolean; inHead: boolean }[] {
  const headEnd = html.search(/<\/head>/i);
  const out: { src: string | null; type: string; inline: number; blocking: boolean; inHead: boolean }[] = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    const a = attrs(`<script${match[1]}>`);
    const type = (a.type ?? "").toLowerCase();
    if (type === "application/ld+json" || type === "application/json" || type === "application/navigation") continue;
    const src = a.src ?? null;
    const blocking = !src ? false : !(("async" in a) || ("defer" in a) || type === "module");
    out.push({
      src,
      type,
      inline: src ? 0 : Buffer.byteLength(match[2] ?? "", "utf8"),
      blocking,
      inHead: headEnd > 0 && match.index < headEnd,
    });
  }
  return out;
}

export function jsonLdBlocks(html: string): string[] {
  const out: string[] = [];
  const re = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) out.push(match[1].trim());
  return out;
}

export function collectJsonLdTypes(value: unknown, into: string[]): void {
  if (Array.isArray(value)) {
    for (const item of value) collectJsonLdTypes(item, into);
    return;
  }
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const type = record["@type"];
    if (typeof type === "string") into.push(type);
    else if (Array.isArray(type)) for (const t of type) if (typeof t === "string") into.push(t);
    for (const [key, child] of Object.entries(record)) {
      if (key === "@type" || key === "@context") continue;
      collectJsonLdTypes(child, into);
    }
  }
}

export function jsonLdObjects(html: string): unknown[] {
  const out: unknown[] = [];
  for (const raw of jsonLdBlocks(html)) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) out.push(...parsed);
      else out.push(parsed);
    } catch {
      /* invalid JSON-LD is reported separately */
    }
  }
  return out;
}

export function firstParagraph(html: string): string | null {
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    const text = stripTags(match[1]);
    if (text.split(/\s+/).filter(Boolean).length >= 8) return text;
  }
  return null;
}

export function timeTags(html: string): { datetime: string; text: string }[] {
  const out: { datetime: string; text: string }[] = [];
  const re = /<time\b([^>]*)>([\s\S]*?)<\/time>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    const a = attrs(`<time${match[1]}>`);
    out.push({ datetime: a.datetime ?? "", text: stripTags(match[2]) });
  }
  return out;
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => /\S/.test(w)).length;
}

const QUESTION_WORDS_AR = /^(كيف|كيفية|ما |ماذا|لماذا|ليه|هل |متى|أين|اين|من هو|من هي|كم |أي |اي )/;
const QUESTION_WORDS_EN = /^(how|what|why|when|where|who|which|is |are |do |does |can |should )/i;

export function looksLikeQuestion(text: string): boolean {
  const t = text.trim();
  if (t.endsWith("؟") || t.endsWith("?")) return true;
  return QUESTION_WORDS_AR.test(t) || QUESTION_WORDS_EN.test(t);
}

export function arabicRatio(text: string): number {
  const arabic = (text.match(/[\u0600-\u06ff]/g) ?? []).length;
  const letters = (text.match(/[A-Za-z\u0600-\u06ff]/g) ?? []).length;
  return letters ? arabic / letters : 0;
}

export function hostOf(href: string, base: string): string | null {
  try {
    return new URL(href, base).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function isAssetHref(href: string): boolean {
  return /\.(?:jpe?g|png|gif|webp|avif|svg|ico|pdf|zip|mp4|mp3|css|js|woff2?|ttf|xml|txt)(?:[?#]|$)/i.test(href);
}
