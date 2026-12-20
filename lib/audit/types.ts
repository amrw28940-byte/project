import type { SiteProfile } from "./profile";

export type CheckStatus = "pass" | "warn" | "fail" | "skip";

export type Category = "seo" | "speed" | "ai";

export type Issue = {
  id: string;
  category: Category;
  status: CheckStatus;
  weight: number;
  /** Short Arabic headline shown in the list. */
  title: string;
  /** What we actually saw on this page, with the numbers. */
  detail: string;
  /** Concrete next step, in plain Arabic. */
  fix?: string;
  /** Why it matters, one line, only when it is not obvious. */
  why?: string;
  /** Where the check came from, e.g. "robots.txt" or "HTML". */
  source?: string;
};

export type RedirectHop = { from: string; to: string; status: number };

export type PageFacts = {
  requestedUrl: string;
  finalUrl: string;
  httpStatus: number | null;
  ok: boolean;
  contentType: string | null;
  redirects: RedirectHop[];
  ttfbMs: number | null;
  totalMs: number | null;
  htmlBytes: number;
  transferBytes: number | null;
  encoding: string | null;
  headers: Record<string, string>;
  title: string | null;
  metaDescription: string | null;
  canonical: string | null;
  robotsMeta: string | null;
  lang: string | null;
  dir: string | null;
  stylesheetHrefs: string[];
  viewport: string | null;
  h1: string[];
  headingOutline: { level: number; text: string }[];
  jsonLd: { ok: boolean; types: string[]; raw: string }[];
  images: number;
  imagesMissingAlt: number;
  imageUrls: string[];
  imagesNoDimensions: number;
  imagesLazy: number;
  modernImages: number;
  internalLinks: number;
  internalLinkList: string[];
  hreflangLinks: { lang: string; href: string }[];
  externalLinks: number;
  externalDomains: string[];
  scripts: { total: number; external: number; blocking: number; inlineBytes: number };
  stylesheets: number;
  preloads: number;
  wordCount: number;
  textRatio: number;
  firstParagraph: string | null;
  questionHeadings: number;
  timeTags: { datetime: string; text: string }[];
  hasMain: boolean;
  hasArticle: boolean;
  hasNav: boolean;
  hasFaqSchema: boolean;
  hasMixedContent: boolean;
  httpResourceCount: number;
  fontFiles: number;
  phoneOnPage: boolean;
  sameAsLinks: string[];
  hasAuthorSignal: boolean;
  og: Record<string, string>;
  arabicRatio: number;
  error?: string;
};

export type PageReport = {
  url: string;
  finalUrl: string;
  label: string;
  ok: boolean;
  httpStatus: number | null;
  ttfbMs: number | null;
  htmlBytes: number;
  wordCount: number;
  issues: Issue[];
  notes: string[];
};

export type CategoryScore = {
  score: number | null;
  pass: number;
  warn: number;
  fail: number;
  skip: number;
  checked: number;
};

export type SiteFacts = {
  origin: string;
  homeUrl: string;
  https: boolean;
  robots: {
    found: boolean;
    url: string;
    status: number | null;
    sitemapLines: string[];
    blockedBots: { bot: string; rule: string }[];
    blocksEverything: boolean;
  };
  sitemap: {
    found: boolean;
    url: string;
    status: number | null;
    isIndex: boolean;
    urlCount: number;
    hasLastmod: boolean;
    urls?: string[];
  };
  llmsTxt: {
    found: boolean;
    url: string;
    status: number | null;
    bytes: number;
    hasTitle: boolean;
    linkCount: number;
  };
  compression: string | null;
  cacheControl: string | null;
  server: string | null;
  hsts: boolean;
  cdn: string | null;
  httpToHttps: boolean | null;
  hreflang: { lang: string; href: string }[];
};

export type Snippet = { id: string; label: string; language: "json" | "text"; code: string };

export type PageMeta = {
  url: string;
  title: string | null;
  description: string | null;
  canonical: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  twitterCard: string | null;
  lang: string | null;
  dir: string | null;
  urlHasNonAscii: boolean;
  arabicRatio: number;
  imagesWithoutAlt: number;
  imagesNotModern: number;
  fontFiles: number;
};

export type Vitals = {
  status: "ok" | "no_field_data" | "not_configured" | "error";
  field: null | {
    lcpMs: number | null;
    inpMs: number | null;
    cls: number | null;
    period: { start: string | null; end: string | null };
    formFactor: "PHONE";
  };
  lab: null | { performance: number; lcpMs: number; tbtMs: number; cls: number; fcpMs: number };
  reason: string | null;
};

export type AuditReport = {
  requestedUrl: string;
  siteUrl: string;
  host: string;
  /** Locale prefix the audited home page actually served, e.g. "/ar". */
  auditedPrefix: string | null;
  fetchedAt: string;
  durationMs: number;
  scores: { overall: number | null; seo: CategoryScore; speed: CategoryScore; ai: CategoryScore };
  counts: { fail: number; warn: number; pass: number; skip: number };
  pages: PageReport[];
  site: SiteFacts;
  vitals: Vitals;
  meta: PageMeta;
  snippets: Snippet[];
  siteIssues: Issue[];
  priorities: { title: string; detail: string; fix?: string; category: Category; scope: string }[];
  limits: string[];
  headline: string;
  /** Language, platform, host and registrar, each with the record it came from. */
  profile?: SiteProfile;
};
