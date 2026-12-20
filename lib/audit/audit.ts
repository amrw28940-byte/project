import { buildProfile } from "./profile";
import type { AuditReport, CategoryScore, Issue, PageFacts, PageReport, SiteFacts, Snippet, Vitals } from "./types";
import { assertPublicUrl, fetchPage, fetchText, normalizeUrl } from "./http";
import { buildPageFacts } from "./facts";
import { loadVitals } from "./vitals";
import { isAssetHref } from "./html";
import { n, pageIssues, pl, secs, siteIssues } from "./checks";

const AI_BOTS = [
  "gptbot", "oai-searchbot", "chatgpt-user", "claudeBot".toLowerCase(), "claude-web", "anthropic-ai",
  "perplexitybot", "perplexity-user", "google-extended", "ccbot", "bingbot", "applebot-extended",
  "meta-externalagent", "amazonbot", "youbot", "bytespider", "cohere-ai", "diffbot", "timpibot",
];

const PAGE_LIMIT = 6;
const LINK_SAMPLE = 24;

export type AuditOptions = { maxPages?: number; timeoutMs?: number; preferredLocale?: string };

export async function runAudit(input: string, options: AuditOptions = {}): Promise<AuditReport> {
  const started = Date.now();
  const maxPages = Math.max(1, Math.min(options.maxPages ?? PAGE_LIMIT, 8));
  const url = normalizeUrl(input);
  if (!url) throw new Error("العنوان اللي كتبته مش شكل رابط صحيح. اكتب زي example.com");

  const guard = await assertPublicUrl(url);
  if (guard) throw new Error(guard);

  let home = await fetchPage(url, { timeoutMs: options.timeoutMs ?? 12_000 });
  if (!home.ok && !home.body) {
    const reason = home.error ?? `السيرفر رد بكود ${home.status ?? "غير معروف"}`;
    throw new Error(`${reason} اتأكد إن الموقع فاتح للزوار وإن الرابط صح.`);
  }

  // A bare domain often redirects by country or browser language, which can land on a
  // different language than the visitor is reading. When the visitor asked for a bare
  // domain and the site serves their language at a path, audit that version instead.
  if (options.preferredLocale) {
    const switched = await matchPreferredLocale(home, url, options.preferredLocale, options.timeoutMs ?? 12_000);
    if (switched) home = switched;
  }

  const finalUrl = new URL(home.finalUrl);
  const origin = `${finalUrl.protocol}//${finalUrl.host}`;
  const siteHost = finalUrl.hostname.replace(/^www\./, "");

  const homeFacts = buildPageFacts(url.toString(), home);
  const vitalsPromise = loadVitals(origin, home.finalUrl);
  const fontsPromise = analyzeFonts(homeFacts);

  const [robots, llms] = await Promise.all([loadRobots(origin), loadLlms(origin)]);
  const sitemap = await loadSitemap(origin, robots.sitemapLines);

  const site: SiteFacts = {
    origin,
    homeUrl: home.finalUrl,
    https: finalUrl.protocol === "https:",
    robots,
    sitemap,
    llmsTxt: llms,
    compression: home.encoding ?? null,
    cacheControl: home.headers["cache-control"] ?? null,
    server: home.headers["server"] ?? null,
    hsts: Boolean(home.headers["strict-transport-security"]),
    cdn: detectCdn(home.headers),
    httpToHttps: home.redirects.some((hop) => hop.from.startsWith("http://") && hop.to.startsWith("https://")) ? true : null,
    hreflang: homeFacts.hreflangLinks,
  };

  const targetUrls = pickPages(homeFacts, home.finalUrl, sitemap.urls ?? [], maxPages);
  const pageFacts: PageFacts[] = [homeFacts];
  const rest = await mapLimit(targetUrls, 3, async (target) => {
    // Secondary pages get a tighter budget so a slow site cannot run past the function limit.
    const result = await fetchPage(new URL(target), { timeoutMs: 9_000 });
    return buildPageFacts(target, result);
  });
  pageFacts.push(...rest);

  const [linkSample, heavyImages, profile] = await Promise.all([
    checkLinks(homeFacts, home.finalUrl),
    probeImages(homeFacts),
    buildProfile(home, pageFacts.map((page) => page.lang), finalUrl.hostname),
  ]);
  const titles = pageFacts.map((page) => ({ url: page.finalUrl, title: page.title?.trim() ?? null }));
  const descriptions = pageFacts.map((page) => ({ url: page.finalUrl, description: page.metaDescription?.trim() ?? null }));

  const pages: PageReport[] = pageFacts.map((facts, index) => {
    const issues = pageIssues(facts, {
      siteHost,
      auditedTitles: titles,
      auditedDescriptions: descriptions,
      brokenLinks: index === 0 ? linkSample.broken : [],
      linksChecked: index === 0 ? linkSample.checked : 0,
      linkRedirects: index === 0 ? linkSample.redirects : [],
      canonicalStatus: index === 0 ? linkSample.canonicalStatus : null,
      heavyImages: index === 0 ? heavyImages : [],
    });
    return {
      url: facts.requestedUrl,
      finalUrl: facts.finalUrl,
      label: pageLabel(facts, index),
      ok: facts.ok,
      httpStatus: facts.httpStatus,
      ttfbMs: facts.ttfbMs,
      htmlBytes: facts.htmlBytes,
      wordCount: facts.wordCount,
      issues,
      notes: pageNotes(facts),
    };
  });

  const anyPageOk = pages.some((page) => page.ok);
  const siteLevelIssues = siteIssues(site, await fontsPromise);
  const allIssues = [...pages.flatMap((page) => page.issues), ...siteLevelIssues];
  const empty: CategoryScore = { score: null, pass: 0, warn: 0, fail: 0, skip: 0, checked: 0 };
  const seo = anyPageOk ? scoreOf(allIssues.filter((i) => i.category === "seo")) : empty;
  const speed = anyPageOk ? scoreOf(allIssues.filter((i) => i.category === "speed")) : empty;
  const ai = anyPageOk ? scoreOf(allIssues.filter((i) => i.category === "ai")) : empty;
  const overall = weightedOverall({ seo, speed, ai });

  const counts = {
    fail: allIssues.filter((i) => i.status === "fail").length,
    warn: allIssues.filter((i) => i.status === "warn").length,
    pass: allIssues.filter((i) => i.status === "pass").length,
    skip: allIssues.filter((i) => i.status === "skip").length,
  };

  const vitals = await vitalsPromise;
  const limits = buildLimits(pages, site, pageFacts, vitals);
  if (!anyPageOk) limits.unshift(blockedNote(pages[0]));

  return {
    requestedUrl: url.toString(),
    siteUrl: home.finalUrl,
    host: siteHost,
    auditedPrefix: localePrefixOf(home.finalUrl),
    fetchedAt: new Date().toISOString(),
    durationMs: Date.now() - started,
    scores: { overall, seo, speed, ai },
    counts,
    pages,
    site,
    vitals,
    snippets: buildSnippets(homeFacts, site, siteHost),
    meta: {
      url: home.finalUrl,
      title: homeFacts.title,
      description: homeFacts.metaDescription,
      canonical: homeFacts.canonical,
      ogTitle: homeFacts.og["og:title"] ?? null,
      ogDescription: homeFacts.og["og:description"] ?? null,
      ogImage: homeFacts.og["og:image"] ?? null,
      twitterCard: homeFacts.og["twitter:card"] ?? null,
      lang: homeFacts.lang,
      dir: (/<html\b[^>]*\bdir\s*=\s*["']([^"']+)/i.exec(home.body ?? "")?.[1] ?? null),
      urlHasNonAscii: /[^\x00-\x7F]/.test(home.finalUrl),
      arabicRatio: homeFacts.arabicRatio,
      imagesWithoutAlt: homeFacts.imagesMissingAlt,
      imagesNotModern: Math.max(homeFacts.images - homeFacts.modernImages, 0),
      fontFiles: homeFacts.fontFiles,
    },
    siteIssues: siteLevelIssues,
    priorities: prioritiesOf(pages, siteLevelIssues),
    limits,
    profile,
    headline: anyPageOk ? headlineOf(overall, counts) : "مقدرناش نفحص الموقع ده، والسبب مكتوب تحت.",
  };
}

function blockedNote(page: PageReport): string {
  const status = page.httpStatus;
  if (status === 401 || status === 403) {
    return `الموقع رفض طلب الفحص (كود ${status}). ده بيحصل لما يكون فيه حماية من البوتات زي Cloudflare. جرّب تفتح الموقع من متصفحك: لو فتح عادي، يبقى الحماية دي بتمنع كمان الزواحف والمساعدات الذكية اللي بتقرا الموقع، وده في حد ذاته حاجة تستاهل مراجعة.`;
  }
  if (status === 429) return "الموقع رد بكود 429 (طلبات كتير)، فمعرفناش نكمّل. جرّب تاني بعد شوية.";
  if (status === 503) return "الموقع رد بكود 503 (الخدمة مش متاحة دلوقتي)، فمعرفناش نقرا الصفحة.";
  return page.notes[0] ?? "مقدرناش نقرا الصفحة الرئيسية.";
}

function detectCdn(headers: Record<string, string>): string | null {
  if (headers["cf-ray"]) return "Cloudflare";
  if (headers["x-vercel-id"]) return "Vercel";
  if (headers["x-amz-cf-id"]) return "Amazon CloudFront";
  if (headers["x-fastly-request-id"]) return "Fastly";
  if (headers["x-azure-ref"]) return "Azure";
  if (headers["x-nf-request-id"]) return "Netlify";
  return headers["server"] ?? null;
}

async function loadRobots(origin: string): Promise<SiteFacts["robots"]> {
  const url = `${origin}/robots.txt`;
  const result = await fetchText(new URL(url), 8_000);
  const found = result.ok && /user-agent/i.test(result.body);
  if (!found) {
    return { found: false, url, status: result.status, sitemapLines: [], blockedBots: [], blocksEverything: false };
  }
  const lines = result.body.split(/\r?\n/).map((line) => line.replace(/#.*$/, "").trim()).filter(Boolean);
  const sitemapLines = lines.filter((line) => /^sitemap:/i.test(line)).map((line) => line.replace(/^sitemap:\s*/i, ""));
  const groups: { agents: string[]; rules: { type: string; path: string }[] }[] = [];
  let current: { agents: string[]; rules: { type: string; path: string }[] } | null = null;
  for (const line of lines) {
    const [rawKey, ...rest] = line.split(":");
    const key = rawKey.trim().toLowerCase();
    const value = rest.join(":").trim();
    if (key === "user-agent") {
      if (!current || current.rules.length) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
    } else if ((key === "disallow" || key === "allow") && current) {
      current.rules.push({ type: key, path: value });
    }
  }
  const blockedBots: { bot: string; rule: string }[] = [];
  for (const group of groups) {
    for (const agent of group.agents) {
      const bot = AI_BOTS.find((name) => agent === name || agent.startsWith(name));
      if (!bot) continue;
      const blocksAll = group.rules.some((rule) => rule.type === "disallow" && (rule.path === "/" || rule.path === "/*"));
      if (blocksAll) blockedBots.push({ bot: agent, rule: `Disallow: ${group.rules.find((r) => r.type === "disallow" && (r.path === "/" || r.path === "/*"))?.path}` });
    }
  }
  const starGroup = groups.find((group) => group.agents.includes("*"));
  const blocksEverything = Boolean(starGroup?.rules.some((rule) => rule.type === "disallow" && (rule.path === "/" || rule.path === "/*")));
  return { found: true, url, status: result.status, sitemapLines, blockedBots, blocksEverything };
}

async function loadSitemap(origin: string, declared: string[]): Promise<SiteFacts["sitemap"]> {
  const candidates = [...declared, `${origin}/sitemap.xml`, `${origin}/sitemap_index.xml`];
  for (const candidate of candidates) {
    let target: URL;
    try {
      target = new URL(candidate, origin);
    } catch {
      continue;
    }
    if (target.origin !== new URL(origin).origin) continue;
    const result = await fetchText(target, 8_000);
    if (!result.ok || !/<(?:urlset|sitemapindex)/i.test(result.body)) continue;
    const isIndex = /<sitemapindex/i.test(result.body);
    let urls = extractLocs(result.body);
    if (isIndex && urls.length) {
      const first = await fetchText(new URL(urls[0]), 8_000);
      if (first.ok) urls = extractLocs(first.body);
    }
    return {
      found: true,
      url: target.toString(),
      status: result.status,
      isIndex,
      urlCount: urls.length,
      hasLastmod: /<lastmod>/i.test(result.body),
      urls,
    };
  }
  return { found: false, url: `${origin}/sitemap.xml`, status: null, isIndex: false, urlCount: 0, hasLastmod: false };
}

function extractLocs(xml: string): string[] {
  const out: string[] = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(xml))) out.push(match[1].replace(/&amp;/g, "&"));
  return out;
}

async function loadLlms(origin: string): Promise<SiteFacts["llmsTxt"]> {
  const url = `${origin}/llms.txt`;
  const result = await fetchText(new URL(url), 8_000);
  const found = result.ok && result.body.trim().length > 0 && !/^\s*<!doctype html/i.test(result.body);
  if (!found) return { found: false, url, status: result.status, bytes: 0, hasTitle: false, linkCount: 0 };
  const linkCount = (result.body.match(/\[[^\]]+\]\([^)]+\)/g) ?? []).length;
  return { found: true, url, status: result.status, bytes: result.htmlBytes, hasTitle: /^#\s+\S/m.test(result.body), linkCount };
}

const IMPORTANT_HINTS = [
  "about", "contact", "services", "service", "pricing", "price", "blog", "products", "product", "shop",
  "portfolio", "work", "team", "faq", "اتصل", "تواصل", "خدمات", "من-نحن", "اسعار", "أسعار", "مدونة", "اعمال",
];

function pickPages(home: PageFacts, homeUrl: string, sitemapUrls: string[], limit: number): string[] {
  const homeHost = new URL(homeUrl).hostname.replace(/^www\./, "");
  const homePath = new URL(homeUrl).pathname.replace(/\/+$/, "");
  const homeLocale = /^\/[a-z]{2}(?:\/|$)/.test(homePath) ? homePath.split("/")[1] : "";
  const candidates = new Map<string, number>();
  const seenPaths = new Set<string>();
  const isLocale = (value: string) => /^[a-z]{2}$/.test(value);

  const consider = (rawUrl: string, bonus: number) => {
    let parsed: URL;
    try {
      parsed = new URL(rawUrl, homeUrl);
    } catch {
      return;
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return;
    if (parsed.hostname.replace(/^www\./, "") !== homeHost) return;
    if (isAssetHref(parsed.pathname)) return;
    parsed.hash = "";
    parsed.search = "";
    const path = parsed.pathname.replace(/\/+$/, "") || "/";
    if (path === (homePath || "/")) return;
    if (/^\/(?:tag|tags|author|search|page)\b/i.test(path)) return;
    if (/\/(?:tag|tags|author|page)\//i.test(path)) return;
    const segments = path.split("/").filter(Boolean);
    if (segments.length > 3) return;
    const locale = isLocale(segments[0]) ? segments[0] : "";
    const bare = (locale ? `/${segments.slice(1).join("/")}` : path).toLowerCase();
    if (seenPaths.has(bare)) return;
    let score = bonus - segments.length;
    if (locale && locale === homeLocale) score += 3;
    const lower = path.toLowerCase();
    if (IMPORTANT_HINTS.some((hint) => lower.includes(hint))) score += 6;
    const key = parsed.toString();
    if (!candidates.has(key) || candidates.get(key)! < score) candidates.set(key, score);
    seenPaths.add(bare);
  };

  for (const [index, url] of sitemapUrls.entries()) consider(url, 8 - Math.min(index, 6) * 0.1);
  for (const link of home.internalLinkList) consider(link, 6);

  const sorted = [...candidates.entries()].sort((a, b) => b[1] - a[1]);
  const chosen: string[] = [];
  const otherLocales = new Set<string>();
  for (const [url] of sorted) {
    if (chosen.length >= Math.max(0, limit - 1)) break;
    const segments = new URL(url).pathname.split("/").filter(Boolean);
    const locale = isLocale(segments[0] ?? "") ? segments[0] : "";
    if (locale && locale !== homeLocale) {
      if (otherLocales.has(locale)) continue;
      otherLocales.add(locale);
    }
    chosen.push(url);
  }
  return chosen;
}

function pageNotes(facts: PageFacts): string[] {
  const notes: string[] = [];
  if (!facts.ok) notes.push(facts.error ?? `الصفحة ردّت بكود ${facts.httpStatus ?? "غير معروف"}.`);
  if (facts.redirects.length) {
    const first = facts.redirects[0];
    notes.push(`الرابط بيحوّل: ${first.from} ← ${first.to} (${facts.redirects.length} تحويل).`);
  }
  return notes;
}

function pageLabel(facts: PageFacts, index: number): string {
  if (index === 0) return "الصفحة الرئيسية";
  try {
    const path = new URL(facts.finalUrl).pathname.replace(/\/+$/, "");
    return path === "" ? "صفحة" : path;
  } catch {
    return "صفحة";
  }
}

async function checkLinks(
  home: PageFacts,
  homeUrl: string
): Promise<{ checked: number; broken: { url: string; status: number | null }[]; redirects: { url: string; status: number }[]; canonicalStatus: number | null }> {
  const host = new URL(homeUrl).hostname.replace(/^www\./, "");
  const targets: string[] = [];
  for (const anchor of home.internalLinkList) {
    let parsed: URL;
    try {
      parsed = new URL(anchor, homeUrl);
    } catch {
      continue;
    }
    if (parsed.hostname.replace(/^www\./, "") !== host) continue;
    if (isAssetHref(parsed.pathname)) continue;
    parsed.hash = "";
    const href = parsed.toString();
    if (href === homeUrl) continue;
    if (!targets.includes(href)) targets.push(href);
    if (targets.length >= LINK_SAMPLE) break;
  }

  const broken: { url: string; status: number | null }[] = [];
  const redirects: { url: string; status: number }[] = [];

  await mapLimit(targets, 6, async (target) => {
    const result = await probe(new URL(target));
    if (result.status === null || result.status >= 400) broken.push({ url: target, status: result.status });
    else if (result.status >= 300 && result.status < 400) redirects.push({ url: target, status: result.status });
    return null;
  });

  let canonicalStatus: number | null = null;
  if (home.canonical) {
    try {
      const result = await probe(new URL(home.canonical, homeUrl));
      canonicalStatus = result.status;
    } catch {
      canonicalStatus = null;
    }
  }

  return { checked: targets.length, broken, redirects, canonicalStatus };
}

/** HEAD first, then GET when the server does not answer HEAD properly. */
async function probe(url: URL): Promise<{ status: number | null }> {
  const guard = await assertPublicUrl(url);
  if (guard) return { status: null };
  for (const method of ["HEAD", "GET"] as const) {
    try {
      const response = await fetch(url, {
        method,
        redirect: "manual",
        signal: AbortSignal.timeout(6_000),
        headers: { "user-agent": "Mozilla/5.0 (compatible; AmrSalemAudit/1.0; +https://amrsalm.com/audit)" },
      });
      if (method === "HEAD" && (response.status === 405 || response.status === 501)) continue;
      return { status: response.status };
    } catch {
      if (method === "GET") return { status: null };
    }
  }
  return { status: null };
}

async function mapLimit<T, R>(items: T[], limit: number, worker: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    for (;;) {
      const index = cursor++;
      if (index >= items.length) return;
      out[index] = await worker(items[index]);
    }
  });
  await Promise.all(runners);
  return out;
}

function scoreOf(issues: Issue[]): CategoryScore {
  let pass = 0, warn = 0, fail = 0, skip = 0, earned = 0, possible = 0;
  for (const issue of issues) {
    if (issue.status === "skip" || issue.weight <= 0) { skip += 1; continue; }
    possible += issue.weight;
    if (issue.status === "pass") { pass += 1; earned += issue.weight; }
    else if (issue.status === "warn") { warn += 1; earned += issue.weight * 0.5; }
    else { fail += 1; }
  }
  return { score: possible ? Math.round((earned / possible) * 100) : null, pass, warn, fail, skip, checked: pass + warn + fail };
}

function weightedOverall(scores: { seo: CategoryScore; speed: CategoryScore; ai: CategoryScore }): number | null {
  const parts: { score: number; weight: number }[] = [];
  if (scores.seo.score !== null) parts.push({ score: scores.seo.score, weight: 0.35 });
  if (scores.speed.score !== null) parts.push({ score: scores.speed.score, weight: 0.25 });
  if (scores.ai.score !== null) parts.push({ score: scores.ai.score, weight: 0.4 });
  if (!parts.length) return null;
  const total = parts.reduce((sum, part) => sum + part.weight, 0);
  return Math.round(parts.reduce((sum, part) => sum + part.score * part.weight, 0) / total);
}

type FontFacts = { faces: number; withoutDisplay: number; subsetted: number; files: number };

/** Reads the site's own stylesheets to see how the webfonts are declared. */
async function analyzeFonts(facts: PageFacts): Promise<FontFacts | null> {
  const host = new URL(facts.finalUrl).hostname.replace(/^www\./, "");
  const hrefs = facts.stylesheetHrefs.filter((href) => {
    try {
      return new URL(href).hostname.replace(/^www\./, "") === host;
    } catch {
      return false;
    }
  });
  if (!hrefs.length) return null;

  let css = "";
  for (const href of hrefs.slice(0, 2)) {
    const result = await fetchText(new URL(href), 6_000);
    if (result.ok) css += result.body;
  }
  if (!css.includes("@font-face")) return null;

  const faces = css.match(/@font-face\s*{[^}]*}/gi) ?? [];
  return {
    faces: faces.length,
    withoutDisplay: faces.filter((face) => !/font-display\s*:/i.test(face)).length,
    subsetted: faces.filter((face) => /unicode-range\s*:/i.test(face)).length,
    files: facts.fontFiles,
  };
}

function buildSnippets(home: PageFacts, site: SiteFacts, host: string): Snippet[] {
  const origin = site.origin;
  const titleParts = (home.title ?? "").split(/[|·–—]/).map((part) => part.trim()).filter(Boolean);
  const brandPart = titleParts.length > 1 ? titleParts[titleParts.length - 1] : "";
  const siteName = home.og["og:site_name"] || (brandPart && brandPart.length <= 40 ? brandPart : host);
  const logo = home.og["og:image"] || `${origin}/logo.png`;
  const sameAs = home.sameAsLinks.slice(0, 5);
  const snippets: Snippet[] = [];

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: origin,
    logo,
    ...(sameAs.length ? { sameAs } : {}),
  };
  snippets.push({
    id: "organization",
    label: "بيانات المؤسسة (Organization) — عدّل الاسم واللوجو",
    language: "json",
    code: JSON.stringify(organization, null, 2),
  });

  const published = home.timeTags.map((tag) => tag.datetime).find(Boolean) ?? "2026-01-01";
  snippets.push({
    id: "article",
    label: "بيانات المقال (Article) — لو الصفحة مقال",
    language: "json",
    code: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: home.title ?? "عنوان المقال",
        datePublished: published,
        dateModified: published,
        author: { "@type": "Person", name: "اسم الكاتب", url: `${origin}/about` },
        publisher: { "@type": "Organization", name: siteName, logo: { "@type": "ImageObject", url: logo } },
        mainEntityOfPage: home.canonical ?? home.finalUrl,
      },
      null,
      2
    ),
  });

  if (home.phoneOnPage) {
    snippets.push({
      id: "localbusiness",
      label: "بيانات النشاط المحلي (LocalBusiness) — املأ العنوان والرقم",
      language: "json",
      code: JSON.stringify(
        {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: siteName,
          url: origin,
          image: logo,
          telephone: "+20 1XX XXX XXXX",
          address: {
            "@type": "PostalAddress",
            streetAddress: "اسم الشارع والرقم",
            addressLocality: "المدينة",
            addressCountry: "EG",
          },
          openingHoursSpecification: [
            { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "10:00", closes: "18:00" },
          ],
        },
        null,
        2
      ),
    });
  }

  snippets.push({
    id: "faq",
    label: "الأسئلة الشائعة (FAQPage) — املأ الأسئلة",
    language: "json",
    code: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "السؤال الأول؟",
            acceptedAnswer: { "@type": "Answer", text: "الجواب في سطرين." },
          },
          {
            "@type": "Question",
            name: "السؤال الثاني؟",
            acceptedAnswer: { "@type": "Answer", text: "الجواب في سطرين." },
          },
        ],
      },
      null,
      2
    ),
  });

  const homePrefix = (localePrefixOf(home.finalUrl) ?? "").replace("/", "");
  const seenPaths = new Set<string>();
  const sameLocale: string[] = [];
  const otherLocale: string[] = [];
  for (const url of site.sitemap.urls ?? []) {
    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch {
      continue;
    }
    if (parsed.hostname.replace(/^www\./, "") !== host) continue;
    const segments = parsed.pathname.split("/").filter(Boolean);
    const locale = /^[a-z]{2}$/.test(segments[0] ?? "") ? segments[0] : "";
    const path = (locale ? `/${segments.slice(1).join("/")}` : parsed.pathname).replace(/\/+$/, "") || "/";
    if (path === "/") continue;
    if (seenPaths.has(path)) continue;
    seenPaths.add(path);
    if (!locale || locale === homePrefix) sameLocale.push(url);
    else if (!otherLocale.some((other) => other.startsWith(`${parsed.origin}/${locale}/`))) otherLocale.push(url);
  }
  const topPages = [...sameLocale, ...otherLocale].slice(0, 8);

  const llms = [
    `# ${siteName}`,
    "",
    `> ${home.metaDescription ?? "سطر واحد بيقول الموقع بيعمل إيه ولمين."}`,
    "",
    "## الصفحات المهمة",
    ...(topPages.length ? topPages.map((url) => `- [${new URL(url).pathname}](${url})`) : ["- [الرئيسية](" + origin + ")"]),
    "",
    "## ملاحظات",
    "- المصدر الرسمي للمحتوى هو الموقع نفسه.",
  ].join("\n");
  snippets.push({ id: "llms", label: "ملف llms.txt", language: "text", code: llms });

  const robots = [
    "User-agent: *",
    "Allow: /",
    "",
    "# زواحف الذكاء الاصطناعي: اسمح لها لو عايز محتواك يظهر في إجاباتها",
    ...["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"].map((bot) => `User-agent: ${bot}\nAllow: /`),
    "",
    `Sitemap: ${site.sitemap.found ? site.sitemap.url : `${origin}/sitemap.xml`}`,
  ].join("\n");
  snippets.push({ id: "robots", label: "ملف robots.txt", language: "text", code: robots });

  return snippets;
}

/** HEADs a handful of images to find the ones that are genuinely heavy. */
async function probeImages(facts: PageFacts): Promise<{ url: string; bytes: number }[]> {
  const targets = [...new Set(facts.imageUrls)].slice(0, 8);
  const heavy: { url: string; bytes: number }[] = [];
  await mapLimit(targets, 4, async (target) => {
    const guard = await assertPublicUrl(new URL(target));
    if (guard) return null;
    try {
      const response = await fetch(target, {
        method: "HEAD",
        signal: AbortSignal.timeout(5_000),
        headers: { "user-agent": "Mozilla/5.0 (compatible; AmrSalemAudit/1.0)" },
      });
      const size = Number(response.headers.get("content-length") ?? 0);
      if (size > 250_000) heavy.push({ url: target, bytes: size });
    } catch {
      /* a missing image is already reported by the alt check */
    }
    return null;
  });
  return heavy.sort((a, b) => b.bytes - a.bytes).slice(0, 3);
}

function localePrefixOf(url: string): string | null {
  try {
    const match = /^\/([a-z]{2})(?:\/|$)/.exec(new URL(url).pathname);
    return match ? `/${match[1]}` : null;
  } catch {
    return null;
  }
}

/** Follows the site's own language path when the root redirected somewhere else. */
async function matchPreferredLocale(
  home: Awaited<ReturnType<typeof fetchPage>>,
  requested: URL,
  preferredLocale: string,
  timeoutMs: number
): Promise<Awaited<ReturnType<typeof fetchPage>> | null> {
  const requestedPath = requested.pathname.replace(/\/+$/, "");
  if (requestedPath !== "") return null;
  let finalUrl: URL;
  try {
    finalUrl = new URL(home.finalUrl);
  } catch {
    return null;
  }
  const current = localePrefixOf(home.finalUrl);
  if (!current || current === `/${preferredLocale}`) return null;
  const candidate = new URL(`/${preferredLocale}`, finalUrl.origin);
  const result = await fetchPage(candidate, { timeoutMs });
  return result.ok && result.body ? result : null;
}

function prioritiesOf(pages: PageReport[], siteLevel: Issue[]): AuditReport["priorities"] {
  const grouped = new Map<string, { issue: Issue; pageLabels: string[]; siteWide: boolean }>();

  for (const page of pages) {
    for (const issue of page.issues) {
      if (issue.status !== "fail" && issue.status !== "warn") continue;
      const entry = grouped.get(issue.id) ?? { issue, pageLabels: [], siteWide: false };
      if (issue.status === "fail" && entry.issue.status !== "fail") entry.issue = issue;
      entry.pageLabels.push(page.label);
      grouped.set(issue.id, entry);
    }
  }
  for (const issue of siteLevel) {
    if (issue.status !== "fail" && issue.status !== "warn") continue;
    grouped.set(issue.id, { issue, pageLabels: [], siteWide: true });
  }

  const total = Math.max(pages.length, 1);
  const ttfbValues = pages.map((page) => page.ttfbMs).filter((value): value is number => typeof value === "number");

  const scored = [...grouped.values()].map(({ issue, pageLabels, siteWide }) => {
    const base = issue.status === "fail" ? issue.weight : issue.weight * 0.5;
    const single = pageLabels.length === 1;
    // A problem on one page out of six is worth less than the same problem everywhere.
    const score = siteWide ? base : single ? base * 0.7 : base * 1.15;
    const scope = siteWide
      ? "على الموقع كله"
      : single
        ? `في ${pageLabels[0]} بس`
        : `في ${pageLabels.length} من ${total} صفحات`;

    let detail = issue.detail;
    if (issue.id === "speed.ttfb" && single && ttfbValues.length > 1) {
      const others = ttfbValues.filter((value) => value !== Math.max(...ttfbValues));
      if (others.length) {
        const min = Math.min(...others);
        const max = Math.max(...others);
        detail += ` باقي الصفحات ردّت في ${secs(min)}${min === max ? "" : ` لـ ${secs(max)}`}، يعني البطء في الصفحة دي لوحدها.`;
      }
    }

    return { issue, score, scope, detail };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(({ issue, scope, detail }) => ({
      title: issue.title,
      detail,
      fix: issue.fix,
      category: issue.category,
      scope,
    }));
}

function headlineOf(overall: number | null, counts: AuditReport["counts"]): string {
  const problems = pl(counts.fail, { one: "مشكلة واحدة محتاجة شغل", two: "مشكلتين محتاجين شغل", few: "مشاكل محتاجة شغل", many: "مشكلة محتاجة شغل" });
  const notes = pl(counts.warn, { one: "ملاحظة صغيرة", two: "ملاحظتين صغيرين", few: "ملاحظات صغيرة", many: "ملاحظة صغيرة" });
  if (overall === null) return "معرفناش نكمّل الفحص على الموقع ده.";
  if (overall >= 85) return `الموقع في حالة كويسة (${n(overall)} من 100). فاضل ${notes} بس.`;
  if (overall >= 65) return `الأساسيات موجودة (${n(overall)} من 100)، بس فيه ${problems} و${notes}.`;
  if (overall >= 40) return `الموقع محتاج شغل (${n(overall)} من 100). فيه ${problems} بتأثر على الظهور في البحث وفي إجابات الذكاء الاصطناعي.`;
  return `الموقع بيخسر كتير (${n(overall)} من 100). فيه ${problems} أساسية لازم تتظبط الأول.`;
}

function buildLimits(pages: PageReport[], site: SiteFacts, facts: PageFacts[], vitals: Vitals): string[] {
  const limits = [
    "الفحص بيقرا الصفحة من غير ما ينفّذ جافاسكريبت، وده نفس اللي بيشوفه معظم زواحف الذكاء الاصطناعي. لو المحتوى بيظهر بعد التحميل، بنقول كده في التقرير.",
    vitals.status === "ok"
      ? "قياسات السرعة اللي تحت من سيرفر الفحص، و Core Web Vitals من بيانات مستخدمين حقيقيين في Chrome UX Report للهواتف."
      : "قياسات السرعة من عند سيرفر الفحص، مش من جهاز زائر حقيقي. مفيش عندنا بيانات Core Web Vitals من مستخدمين فعليين.",
    "بنفحص الصفحة الرئيسية وخمس صفحات مهمة بس، مش الموقع كله.",
  ];
  const blocked = pages.filter((page) => !page.ok);
  if (blocked.length) limits.push(`${n(blocked.length)} صفحة مردّتش بشكل سليم، ودي مسجّلة في التقرير بدل ما نخمّن محتواها.`);
  if (!site.sitemap.found) limits.push("مفيش sitemap، فاخترنا الصفحات من روابط الصفحة الرئيسية.");
  const externalSkipped = facts.reduce((sum, fact) => sum + (fact.externalLinks ?? 0), 0);
  void externalSkipped;
  return limits;
}
