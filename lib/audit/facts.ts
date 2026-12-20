import type { PageFacts } from "./types";
import type { FetchResult } from "./http";
import {
  anchors, arabicRatio, attrs, collectJsonLdTypes, countWords, decodeEntities, firstParagraph,
  headings, images, jsonLdBlocks, linkRels, looksLikeQuestion, metaContent,
  scripts, stripTags, tagText, timeTags, visibleText,
} from "./html";

const TRACKER_HOSTS = /(?:google-analytics|googletagmanager|doubleclick|facebook\.net|hotjar|clarity\.ms|segment\.|mixpanel|tiktok|snapchat|twitter\.com\/i\/ads|linkedin\.com\/px)/i;

export function buildPageFacts(requestedUrl: string, result: FetchResult): PageFacts {
  const html = result.body || "";
  const finalUrl = result.finalUrl;
  const text = visibleText(html);
  const pageHost = safeHost(finalUrl);
  const headingList = headings(html);
  const imgList = images(html);
  const anchorList = anchors(html);
  const scriptList = scripts(html);
  const links = linkRels(html);
  const jsonLd = jsonLdBlocks(html).map((raw) => {
    const types: string[] = [];
    try {
      collectJsonLdTypes(JSON.parse(raw), types);
      return { ok: true, types, raw };
    } catch {
      return { ok: false, types, raw };
    }
  });
  // Only hosts the browser actually connects to (scripts, styles, fonts, images, frames).
  // Outbound links in the text do not cost a request, so they must not count here.
  const externalDomains = new Set<string>();
  for (const script of scriptList) {
    const host = script.src ? safeHost(script.src, finalUrl) : null;
    if (host && host !== pageHost) externalDomains.add(host);
  }
  for (const link of links) {
    if (!link.href) continue;
    const rel = link.rel;
    if (!(rel.includes("stylesheet") || rel.includes("preload") || rel.includes("icon") || rel.includes("manifest"))) continue;
    const host = safeHost(link.href, finalUrl);
    if (host && host !== pageHost) externalDomains.add(host);
  }
  for (const img of imgList) {
    const raw = img.src || (img.srcset ? img.srcset.split(",")[0]?.trim().split(" ")[0] : "") || "";
    const host = raw ? safeHost(raw, finalUrl) : null;
    if (host && host !== pageHost) externalDomains.add(host);
  }
  for (const frame of html.match(/<iframe\b[^>]*>/gi) ?? []) {
    const src = attrs(frame).src ?? "";
    const host = src ? safeHost(src, finalUrl) : null;
    if (host && host !== pageHost) externalDomains.add(host);
  }

  const internalList = anchorList
    .filter((a) => {
      const host = safeHost(a.href, finalUrl);
      return host === pageHost && !a.href.startsWith("#") && !a.href.startsWith("mailto:") && !a.href.startsWith("tel:");
    })
    .map((a) => {
      try {
        return new URL(a.href, finalUrl).toString();
      } catch {
        return "";
      }
    })
    .filter(Boolean);
  const internalLinks = internalList.length;
  const hreflangLinks = links
    .filter((l) => l.rel === "alternate" && l.hreflang && l.href)
    .map((l) => ({ lang: l.hreflang as string, href: l.href }));
  const externalLinks = anchorList.length - internalLinks;

  // next/image and similar optimizers serve WebP/AVIF from an endpoint, so the URL alone
  // does not carry the extension. data-nimg / _next/image means the image is optimized.
  const modernImages = imgList.filter((img) => {
    const raw = `${img.src ?? ""} ${img.srcset ?? ""}`;
    return /\.(?:webp|avif)(?:[?#\s]|$)/i.test(raw) || /_next\/image|\/cdn-cgi\/image|format=(?:webp|avif)/i.test(raw) || "data-nimg" in img;
  }).length;
  const httpResources = (html.match(/<(?:img|script|link|iframe)\b[^>]*(?:src|href)\s*=\s*["']http:\/\/[^"']+/gi) ?? []).length;
  const fontFiles = links.filter((l) => /\.(?:woff2?|ttf|otf)(?:[?#]|$)/i.test(l.href)).length;
  const htmlTag = attrs(html.match(/<html\b[^>]*>/i)?.[0] ?? "");
  const lang = htmlTag.lang ?? null;
  const dir = htmlTag.dir ?? null;
  const stylesheetHrefs = links
    .filter((link) => link.rel.includes("stylesheet") && link.href)
    .map((link) => {
      try {
        return new URL(link.href, finalUrl).toString();
      } catch {
        return "";
      }
    })
    .filter(Boolean)
    .slice(0, 3);
  const wordCount = countWords(text);
  const hasFaqSchema = jsonLd.some((block) => block.types.includes("FAQPage"));
  const sameAs: string[] = [];
  for (const block of jsonLd) {
    try {
      const parsed = JSON.parse(block.raw) as unknown;
      const walk = (value: unknown): void => {
        if (Array.isArray(value)) return value.forEach(walk);
        if (value && typeof value === "object") {
          const record = value as Record<string, unknown>;
          if (Array.isArray(record.sameAs)) for (const item of record.sameAs) if (typeof item === "string") sameAs.push(item);
          Object.values(record).forEach(walk);
        }
      };
      walk(parsed);
    } catch {
      /* ignore */
    }
  }
  const authorInSchema = jsonLd.some((block) => block.types.some((t) => /Author|Person/i.test(t)));

  return {
    requestedUrl,
    finalUrl,
    httpStatus: result.status,
    ok: result.ok,
    contentType: result.headers["content-type"] ?? null,
    redirects: result.redirects,
    ttfbMs: result.ttfbMs,
    totalMs: result.totalMs,
    htmlBytes: result.htmlBytes,
    transferBytes: result.transferBytes,
    encoding: result.encoding,
    headers: result.headers,
    title: tagText(html, "title"),
    metaDescription: metaContent(html, "name", "description"),
    canonical: links.find((l) => l.rel === "canonical")?.href ?? null,
    robotsMeta: metaContent(html, "name", "robots") ?? result.headers["x-robots-tag"] ?? null,
    lang,
    dir,
    stylesheetHrefs,
    viewport: metaContent(html, "name", "viewport"),
    h1: headingList.filter((h) => h.level === 1).map((h) => h.text),
    headingOutline: headingList,
    jsonLd,
    images: imgList.length,
    imageUrls: imgList
      .map((img) => img.src || (img.srcset ? img.srcset.split(",")[0]?.trim().split(" ")[0] : "") || "")
      .filter(Boolean)
      .map((src) => {
        try {
          return new URL(src, finalUrl).toString();
        } catch {
          return "";
        }
      })
      .filter((src) => src.startsWith("http")),
    imagesMissingAlt: imgList.filter((img) => !("alt" in img)).length,
    imagesNoDimensions: imgList.filter((img) => !(img.width && img.height)).length,
    imagesLazy: imgList.filter((img) => (img.loading ?? "").toLowerCase() === "lazy").length,
    modernImages,
    internalLinks,
    internalLinkList: [...new Set(internalList)],
    hreflangLinks,
    externalLinks,
    externalDomains: [...externalDomains].filter((host) => !TRACKER_HOSTS.test(host)),
    scripts: {
      total: scriptList.length,
      external: scriptList.filter((s) => s.src).length,
      blocking: scriptList.filter((s) => s.blocking && s.inHead).length,
      inlineBytes: scriptList.reduce((sum, s) => sum + s.inline, 0),
    },
    stylesheets: links.filter((l) => l.rel === "stylesheet").length,
    preloads: links.filter((l) => l.rel === "preload" || l.rel === "modulepreload").length,
    wordCount,
    textRatio: result.htmlBytes ? Math.round(((text.length * 2) / result.htmlBytes) * 100) : 0,
    firstParagraph: firstParagraph(html),
    questionHeadings: headingList.filter((h) => h.level > 1 && looksLikeQuestion(h.text)).length,
    timeTags: timeTags(html),
    hasMain: /<main\b/i.test(html),
    hasArticle: /<article\b/i.test(html),
    hasNav: /<nav\b/i.test(html),
    hasFaqSchema,
    hasMixedContent: false,
    httpResourceCount: httpResources,
    fontFiles,
    phoneOnPage: /(?:\+|00)\d[\d\s\-()]{7,}\d/.test(text),
    sameAsLinks: [...new Set(sameAs)],
    hasAuthorSignal: authorInSchema || Boolean(metaContent(html, "name", "author")) || /\brel=["']?author/i.test(html) || /\b(?:كتب|بقلم|بقلمه|author)\b/i.test(text.slice(0, 3000)),
    og: ogValues(html),
    error: result.error,
    arabicRatio: arabicRatio(text),
  };
}

function ogValues(html: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const a = attrs(tag);
    const key = (a.property ?? a.name ?? "").toLowerCase();
    if (key.startsWith("og:") || key.startsWith("twitter:")) out[key] = a.content ?? "";
  }
  return out;
}

function safeHost(href: string, base?: string): string | null {
  try {
    const url = new URL(href, base ?? "https://example.invalid");
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return null;
  }
}

export function htmlSnippet(html: string, limit = 160): string {
  return decodeEntities(stripTags(html)).slice(0, limit);
}
