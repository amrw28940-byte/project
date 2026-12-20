import dns from "node:dns/promises";
import type { FetchResult } from "./http";

/**
 * What the site is, in four lines a client cares about: language, the platform it runs
 * on, who hosts it and who the domain is registered with.
 *
 * Every line carries the evidence it came from. Nothing here is inferred from a header
 * that only suggests an answer: hosting and registrar come from DNS and the registry's
 * own RDAP record, and a line we could not establish says so instead of guessing.
 */

export type ProfileItem = {
  key: "language" | "platform" | "hosting" | "registrar";
  label: string;
  value: string;
  evidence: string;
  confirmed: boolean;
};

export type SiteProfile = { items: ProfileItem[] };

const UA =
  "Mozilla/5.0 (compatible; AmrSalemAudit/1.0; +https://amrsalm.com/audit) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const LANG_NAMES: Record<string, string> = {
  ar: "العربية",
  en: "الإنجليزية",
  fr: "الفرنسية",
  de: "الألمانية",
  es: "الإسبانية",
  it: "الإيطالية",
  tr: "التركية",
  ru: "الروسية",
  ur: "الأردية",
  fa: "الفارسية",
  hi: "الهندية",
  zh: "الصينية",
  ja: "اليابانية",
  nl: "الهولندية",
  pt: "البرتغالية",
  id: "الإندونيسية",
  sv: "السويدية",
  pl: "البولندية",
  he: "العبرية",
  ko: "الكورية",
  da: "الدنماركية",
  no: "النرويجية",
  fi: "الفنلندية",
  el: "اليونانية",
  uk: "الأوكرانية",
  ro: "الرومانية",
  cs: "التشيكية",
  hu: "المجرية",
  th: "التايلاندية",
  vi: "الفيتنامية",
  ms: "الماليزية",
  bn: "البنغالية",
  sw: "السواحيلية",
};

const countOf = (haystack: string, needle: string): number => {
  if (!needle) return 0;
  let from = 0;
  let total = 0;
  for (;;) {
    const at = haystack.indexOf(needle, from);
    if (at === -1) return total;
    total += 1;
    from = at + needle.length;
  }
};

/* ---------------------------------- language --------------------------------- */

function language(html: string, headers: Record<string, string>, pageLangs: (string | null)[]): ProfileItem {
  const label = "لغة الموقع";
  const declared = /<html[^>]*\slang\s*=\s*["']([^"']+)["']/i.exec(html)?.[1]?.trim() ?? null;
  const header = headers["content-language"]?.split(",")[0]?.trim() ?? null;
  const raw = declared ?? header;
  if (!raw) {
    return {
      key: "language",
      label,
      value: "مش معلنة",
      evidence: "الصفحة مفيش فيها خاصية lang في وسم html، ومفيش Content-Language في رد السيرفر.",
      confirmed: false,
    };
  }
  const base = raw.toLowerCase().split(/[-_]/)[0];
  const name = LANG_NAMES[base] ?? null;
  const pages = pageLangs.filter(Boolean) as string[];
  const same = pages.filter((value) => value.toLowerCase().split(/[-_]/)[0] === base).length;
  const parts: string[] = [];
  parts.push(declared ? `من خاصية lang في وسم html: ${raw}` : `من هيدر Content-Language: ${raw}`);
  if (pages.length > 1) parts.push(`ونفس اللغة معلنة في ${same} من ${pages.length} صفحة اتفحصت`);
  return {
    key: "language",
    label,
    value: name ? `${name} (${raw})` : raw,
    evidence: `${parts.join("، ")}.`,
    confirmed: true,
  };
}

/* ---------------------------------- platform --------------------------------- */

type Signal = { name: string; hit: (html: string, headers: Record<string, string>) => string | null };

/** Each signal returns the evidence text when it matches, or null. */
const SIGNALS: Signal[] = [
  {
    name: "Shopify",
    hit: (html, headers) => {
      if (headers["x-shopid"] || headers["x-shopify-stage"]) return "من هيدرز Shopify في رد السيرفر (x-shopid)";
      const n = countOf(html, "cdn.shopify.com");
      if (n) return `${n} أصل متحمّل من cdn.shopify.com`;
      if (html.includes("Shopify.theme")) return "من كود Shopify.theme في الصفحة";
      return null;
    },
  },
  {
    name: "Wix",
    hit: (html, headers) => {
      if (Object.keys(headers).some((key) => key.startsWith("x-wix"))) return "من هيدرز Wix في رد السيرفر";
      if (html.includes("static.wixstatic.com") || html.includes("wix-code")) return "من أصول Wix في الصفحة (wixstatic)";
      return null;
    },
  },
  {
    name: "Squarespace",
    hit: (html) => {
      if (html.includes("static1.squarespace.com") || html.includes("squarespace-cdn.com")) return "من أصول Squarespace في الصفحة";
      return null;
    },
  },
  {
    name: "Webflow",
    hit: (html) => {
      if (html.includes("webflow.js") || html.includes("data-wf-page")) return "من ملفات Webflow وسمات data-wf في الصفحة";
      return null;
    },
  },
  {
    name: "WordPress",
    hit: (html, headers) => {
      const generator = /<meta[^>]+name=["']generator["'][^>]+content=["']([^"']*wordpress[^"']*)["']/i.exec(html)?.[1];
      if (generator) return `من وسم generator: ${generator}`;
      const content = countOf(html, "/wp-content/");
      if (content) return `${content} إشارة لـ /wp-content/ في الصفحة`;
      if (html.includes("/wp-includes/") || html.includes("wp-json")) return "من /wp-includes/ أو wp-json في الصفحة";
      if ((headers["x-powered-by"] ?? "").toLowerCase().includes("php") && html.includes("wp-")) return "من هيدر PHP مع مسارات wp- في الصفحة";
      return null;
    },
  },
  {
    name: "Next.js",
    hit: (html, headers) => {
      const powered = headers["x-powered-by"] ?? "";
      if (powered.toLowerCase().includes("next.js")) return `من هيدر x-powered-by: ${powered}`;
      const assets = countOf(html, "/_next/static");
      if (html.includes("__NEXT_DATA__")) return `__NEXT_DATA__ في الصفحة${assets ? ` و${assets} إشارة لـ /_next/static` : ""}`;
      if (assets) return `${assets} إشارة لـ /_next/static في الصفحة`;
      return null;
    },
  },
  {
    name: "Nuxt",
    hit: (html) => {
      if (html.includes("__NUXT__") || html.includes("/_nuxt/")) return "من __NUXT__ أو أصول /_nuxt/ في الصفحة";
      return null;
    },
  },
  {
    name: "Gatsby",
    hit: (html) => (html.includes("___gatsby") ? "من كود ___gatsby في الصفحة" : null),
  },
  {
    name: "Astro",
    hit: (html) => (html.includes("/_astro/") ? "من أصول /_astro/ في الصفحة" : null),
  },
  {
    name: "Drupal",
    hit: (html, headers) => {
      const generator = /<meta[^>]+name=["']generator["'][^>]+content=["']([^"']*drupal[^"']*)["']/i.exec(html)?.[1];
      if (generator) return `من وسم generator: ${generator}`;
      if (html.includes("drupal-settings-json") || html.includes("/sites/default/files/")) return "من إعدادات Drupal أو مسار /sites/default/files/";
      if ((headers["x-generator"] ?? "").toLowerCase().includes("drupal")) return `من هيدر x-generator: ${headers["x-generator"]}`;
      return null;
    },
  },
  {
    name: "Joomla",
    hit: (html) => {
      const generator = /<meta[^>]+name=["']generator["'][^>]+content=["']([^"']*joomla[^"']*)["']/i.exec(html)?.[1];
      if (generator) return `من وسم generator: ${generator}`;
      if (html.includes("/media/system/js/") || html.includes("/components/com_")) return "من مسارات Joomla في الصفحة";
      return null;
    },
  },
  {
    name: "Ghost",
    hit: (html) => {
      const generator = /<meta[^>]+name=["']generator["'][^>]+content=["']([^"']*ghost[^"']*)["']/i.exec(html)?.[1];
      if (generator) return `من وسم generator: ${generator}`;
      if (html.includes("ghost/api") || html.includes('content="Ghost')) return "من مسار ghost/api في الصفحة";
      return null;
    },
  },
  {
    name: "Hugo",
    hit: (html) => {
      const generator = /<meta[^>]+name=["']generator["'][^>]+content=["']([^"']*hugo[^"']*)["']/i.exec(html)?.[1];
      return generator ? `من وسم generator: ${generator}` : null;
    },
  },
  {
    name: "Laravel",
    hit: (_html, headers) => {
      if ((headers["x-powered-by"] ?? "").toLowerCase().includes("laravel")) return `من هيدر x-powered-by: ${headers["x-powered-by"]}`;
      if ((headers["set-cookie"] ?? "").includes("laravel_session")) return "من كوكي laravel_session في الرد";
      return null;
    },
  },
  {
    name: "ASP.NET",
    hit: (html, headers) => {
      if ((headers["x-powered-by"] ?? "").toLowerCase().includes("asp.net")) return `من هيدر x-powered-by: ${headers["x-powered-by"]}`;
      if (html.includes("__VIEWSTATE") || html.includes("__ASPNET")) return "من __VIEWSTATE في الصفحة";
      return null;
    },
  },
];

function platform(html: string, headers: Record<string, string>): ProfileItem {
  const label = "نظام الموقع";
  for (const signal of SIGNALS) {
    const evidence = signal.hit(html, headers);
    if (evidence) {
      return { key: "platform", label, value: signal.name, evidence: `${evidence}.`, confirmed: true };
    }
  }
  return {
    key: "platform",
    label,
    value: "مفيش أثر لنظام معروف",
    evidence:
      "اتفحصت الصفحة والرد والأصول: مفيش أثر لـ WordPress أو Next.js أو Shopify أو Wix أو غيرهم، فالأغلب HTML ثابت أو نظام مخصص.",
    confirmed: true,
  };
}

/* ------------------------------ network records ------------------------------ */

async function getJson(url: string, ms = 5000): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: { accept: "application/rdap+json, application/json;q=0.9", "user-agent": UA },
    });
    if (!response.ok) return null;
    return (await response.json()) as Record<string, unknown>;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/** Sentences end with one full stop, even when the record name already carries one. */
const sentence = (text: string): string => (/[.!?]$/.test(text.trim()) ? text.trim() : `${text.trim()}.`);

/**
 * RDAP is published per registry. IANA's bootstrap file names the registry that answers
 * for each TLD and address range, so we ask the registry itself instead of a redirector
 * that can be slow enough to look like a missing record.
 */
const bootstrapCache = new Map<string, Record<string, unknown> | null>();

async function bootstrap(kind: "dns" | "ipv4" | "ipv6"): Promise<Record<string, unknown> | null> {
  if (bootstrapCache.has(kind)) return bootstrapCache.get(kind) ?? null;
  const record = await getJson(`https://data.iana.org/rdap/${kind}.json`, 5000);
  bootstrapCache.set(kind, record);
  return record;
}

async function domainBase(tld: string): Promise<string | null> {
  const record = await bootstrap("dns");
  const services = record?.services as [string[], string[]][] | undefined;
  if (!Array.isArray(services)) return null;
  for (const [tlds, urls] of services) {
    if (Array.isArray(tlds) && tlds.includes(tld.toLowerCase()) && urls?.[0]) {
      return urls[0].endsWith("/") ? urls[0] : `${urls[0]}/`;
    }
  }
  return null;
}

function ipToNumber(ip: string): number | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    const octet = Number(part);
    if (!Number.isInteger(octet) || octet < 0 || octet > 255) return null;
    value = value * 256 + octet;
  }
  return value;
}

async function ipBase(ip: string): Promise<string | null> {
  const record = await bootstrap("ipv4");
  const services = record?.services as [string[], string[]][] | undefined;
  const target = ipToNumber(ip);
  if (!Array.isArray(services) || target === null) return null;
  let best: { length: number; url: string } | null = null;
  for (const [prefixes, urls] of services) {
    if (!Array.isArray(prefixes) || !urls?.[0]) continue;
    for (const prefix of prefixes) {
      const [base, bitsRaw] = prefix.split("/");
      const bits = Number(bitsRaw);
      const start = ipToNumber(base);
      if (start === null || !Number.isInteger(bits)) continue;
      const size = 2 ** (32 - bits);
      if (target >= start && target < start + size && (!best || bits > best.length)) {
        best = { length: bits, url: urls[0] };
      }
    }
  }
  if (!best) return null;
  return best.url.endsWith("/") ? best.url : `${best.url}/`;
}

type Vcard = unknown[];
type Entity = { roles?: string[]; vcardArray?: Vcard; handle?: string; name?: string };

function vcardName(entity: Entity): string | null {
  const fields = entity.vcardArray?.[1];
  if (!Array.isArray(fields)) return null;
  for (const field of fields) {
    if (Array.isArray(field) && field[0] === "fn" && typeof field[3] === "string" && field[3].trim()) {
      return field[3].trim();
    }
  }
  return null;
}

function entityWithRole(entities: unknown, role: string): Entity | null {
  if (!Array.isArray(entities)) return null;
  for (const raw of entities) {
    const entity = raw as Entity;
    if (Array.isArray(entity.roles) && entity.roles.includes(role)) return entity;
  }
  return null;
}

/** CNAME targets that name the host outright, which is a record rather than a guess. */
const CNAME_HOSTS: { test: RegExp; name: string }[] = [
  { test: /vercel-dns\.com$/i, name: "Vercel" },
  { test: /vercel\.app$/i, name: "Vercel" },
  { test: /netlify\.(app|com)$/i, name: "Netlify" },
  { test: /netlifydns\.com$/i, name: "Netlify" },
  { test: /cloudfront\.net$/i, name: "Amazon CloudFront" },
  { test: /herokuapp\.com$/i, name: "Heroku" },
  { test: /github\.io$/i, name: "GitHub Pages" },
  { test: /myshopify\.com$/i, name: "Shopify" },
  { test: /wixsite\.com$/i, name: "Wix" },
  { test: /squarespace\.com$/i, name: "Squarespace" },
  { test: /webflow\.io$/i, name: "Webflow" },
  { test: /pantheonsite\.io$/i, name: "Pantheon" },
  { test: /wpengine\.com$/i, name: "WP Engine" },
  { test: /kinsta\.cloud$/i, name: "Kinsta" },
  { test: /azurewebsites\.net$/i, name: "Microsoft Azure" },
  { test: /cloudapp\.azure\.com$/i, name: "Microsoft Azure" },
  { test: /firebaseapp\.com$/i, name: "Firebase" },
  { test: /googlehosted\.com$/i, name: "Google Sites" },
  { test: /pages\.dev$/i, name: "Cloudflare Pages" },
  { test: /workers\.dev$/i, name: "Cloudflare Workers" },
  { test: /b-cdn\.net$/i, name: "Bunny CDN" },
  { test: /hostingersite\.com$/i, name: "Hostinger" },
];

async function hosting(host: string): Promise<ProfileItem> {
  const label = "شركة الاستضافة";
  const [cname, addresses] = await Promise.all([
    dns.resolveCname(host).catch(() => [] as string[]),
    dns.lookup(host, { all: true }).catch(() => [] as { address: string; family: number }[]),
  ]);

  const cnameTarget = cname[0] ?? null;
  const cnameName = cnameTarget ? (CNAME_HOSTS.find((entry) => entry.test.test(cnameTarget))?.name ?? null) : null;
  const ip = addresses.find((entry) => entry.family === 4)?.address ?? addresses[0]?.address ?? null;

  const evidence: string[] = [];
  if (cnameTarget) {
    evidence.push(`الدومين عليه CNAME بيشاور على ${cnameTarget}`);
    if (ip) evidence.push(`وبيوصل على ${ip}`);
  } else if (ip) {
    evidence.push(`الدومين بيوصل على ${ip}`);
  }

  // The registry's own record for the address is the authority on who runs that network.
  let network: string | null = null;
  if (ip) {
    const base = await ipBase(ip);
    const rdap = base ? await getJson(`${base}ip/${ip}`) : await getJson(`https://rdap.org/ip/${ip}`);
    if (rdap) {
      const registrant = entityWithRole(rdap.entities, "registrant");
      network = (registrant ? vcardName(registrant) : null) ?? (typeof rdap.name === "string" ? rdap.name : null);
      if (network) evidence.push(`وسجل الشبكة الرسمي (RDAP) بيقول إن العنوان ده تابع لـ ${network}`);
    }
  }

  if (cnameName) {
    return { key: "hosting", label, value: cnameName, evidence: sentence(evidence.join("، ")), confirmed: true };
  }
  if (network) {
    return { key: "hosting", label, value: network, evidence: sentence(evidence.join("، ")), confirmed: true };
  }
  return {
    key: "hosting",
    label,
    value: "مش ظاهر",
    evidence: ip
      ? `الدومين بيوصل على ${ip}، لكن سجل الشبكة الرسمي مردّش بالاسم، فمش هنخمّن الشركة.`
      : "الدومين مش بيرجع عنوان IP ولا CNAME، فمقدرناش نعرف مين مستضيفه.",
    confirmed: false,
  };
}

async function registrar(host: string): Promise<ProfileItem> {
  const label = "شركة الدومين";
  const apex = host.replace(/^www\./, "");
  const tld = apex.split(".").pop() ?? "";
  const base = await domainBase(tld);
  const record = (base ? await getJson(`${base}domain/${apex}`) : null) ?? (await getJson(`https://rdap.org/domain/${apex}`));

  if (!record) {
    return {
      key: "registrar",
      label,
      value: "مش ظاهر",
      evidence: `سجل النطاق .${tld} مردّش على استعلام RDAP، فمقدرناش نقرا اسم المسجّل.`,
      confirmed: false,
    };
  }

  const entity = entityWithRole(record.entities, "registrar");
  const name = (entity ? vcardName(entity) : null) ?? (entity?.handle ?? null);
  if (!name) {
    return {
      key: "registrar",
      label,
      value: "مش ظاهر",
      evidence: "سجل النطاق رد بس من غير اسم المسجّل في البيانات.",
      confirmed: false,
    };
  }
  return {
    key: "registrar",
    label,
    value: name,
    evidence: `من سجل النطاق الرسمي عبر RDAP لامتداد .${tld}.`,
    confirmed: true,
  };
}

/* ---------------------------------- public ---------------------------------- */

export async function buildProfile(
  home: FetchResult,
  pageLangs: (string | null)[],
  host: string
): Promise<SiteProfile> {
  const html = home.body ?? "";
  const [hostingItem, registrarItem] = await Promise.all([hosting(host), registrar(host)]);
  return {
    items: [
      language(html, home.headers ?? {}, pageLangs),
      platform(html, home.headers ?? {}),
      hostingItem,
      registrarItem,
    ],
  };
}
