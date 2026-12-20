import type { Vitals } from "./types";

const CRUX_URL = "https://chromeuxreport.googleapis.com/v1/records:queryRecord";
const PSI_URL = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
const CACHE_TTL_MS = 30 * 60 * 1000;
const PSI_TIMEOUT_MS = 15_000;

type CacheEntry = { at: number; value: Vitals };
const cache = new Map<string, CacheEntry>();

type CruxMetric = { percentiles?: { p75?: number }; histogram?: { density?: number }[] };
type CruxRecord = {
  metrics?: Record<string, CruxMetric>;
  collectionPeriod?: { firstDate?: { year: number; month: number; day: number }; lastDate?: { year: number; month: number; day: number } };
};

function apiKey(): string | null {
  return process.env.GOOGLE_API_KEY?.trim() || process.env.PAGESPEED_API_KEY?.trim() || null;
}

export function vitalsConfigured(): boolean {
  return apiKey() !== null;
}

function isoDay(value?: { year: number; month: number; day: number }): string | null {
  if (!value) return null;
  return `${value.year}-${String(value.month).padStart(2, "0")}-${String(value.day).padStart(2, "0")}`;
}

async function crux(key: string, body: Record<string, unknown>): Promise<CruxRecord | null> {
  const response = await fetch(`${CRUX_URL}?key=${encodeURIComponent(key)}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8_000),
    cache: "no-store",
  });
  if (!response.ok) return null;
  const data = (await response.json()) as { record?: CruxRecord };
  return data.record ?? null;
}

async function psi(key: string, url: string): Promise<{ performance: number; lcpMs: number; tbtMs: number; cls: number; fcpMs: number } | null> {
  const endpoint = `${PSI_URL}?url=${encodeURIComponent(url)}&strategy=mobile&category=performance&key=${encodeURIComponent(key)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PSI_TIMEOUT_MS);
  try {
    const response = await fetch(endpoint, { signal: controller.signal, cache: "no-store" });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      lighthouseResult?: {
        categories?: { performance?: { score?: number } };
        audits?: Record<string, { numericValue?: number }>;
      };
    };
    const lighthouse = data.lighthouseResult;
    if (!lighthouse) return null;
    const audits = lighthouse.audits ?? {};
    const num = (name: string) => audits[name]?.numericValue ?? 0;
    return {
      performance: Math.round((lighthouse.categories?.performance?.score ?? 0) * 100),
      lcpMs: Math.round(num("largest-contentful-paint")),
      tbtMs: Math.round(num("total-blocking-time")),
      cls: Math.round(num("cumulative-layout-shift") * 1000) / 1000,
      fcpMs: Math.round(num("first-contentful-paint")),
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/** Real-user Core Web Vitals from CrUX plus a Lighthouse run from PageSpeed Insights. Never throws. */
export async function loadVitals(origin: string, homeUrl: string): Promise<Vitals> {
  const cached = cache.get(origin);
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.value;

  const base: Vitals = { status: "not_configured", field: null, lab: null, reason: null };

  const key = apiKey();
  if (!key) {
    return {
      ...base,
      reason: "محتاج مفتاح Google API مفعّل عليه Chrome UX Report API و PageSpeed Insights API.",
    };
  }

  const [fieldResult, labResult] = await Promise.all([
    (async () => {
      const record =
        (await crux(key, { origin, formFactor: "PHONE", metrics: ["largest_contentful_paint", "interaction_to_next_paint", "cumulative_layout_shift"] })) ??
        (await crux(key, { url: homeUrl, formFactor: "PHONE", metrics: ["largest_contentful_paint", "interaction_to_next_paint", "cumulative_layout_shift"] }));
      if (!record?.metrics) return null;
      const lcp = record.metrics.largest_contentful_paint?.percentiles?.p75;
      const inp = record.metrics.interaction_to_next_paint?.percentiles?.p75;
      const cls = record.metrics.cumulative_layout_shift?.percentiles?.p75;
      if (lcp === undefined && inp === undefined && cls === undefined) return null;
      return {
        lcpMs: lcp ?? null,
        inpMs: inp ?? null,
        cls: cls ?? null,
        period: {
          start: isoDay(record.collectionPeriod?.firstDate),
          end: isoDay(record.collectionPeriod?.lastDate),
        },
        formFactor: "PHONE" as const,
      };
    })(),
    psi(key, homeUrl),
  ]);

  let value: Vitals;
  if (fieldResult) {
    value = { status: "ok", field: fieldResult, lab: labResult, reason: null };
  } else if (labResult) {
    value = {
      status: "no_field_data",
      field: null,
      lab: labResult,
      reason: "مفيش بيانات ميدانية كفاية للموقع في Chrome UX Report (بيحتاج زيارات كفاية)، فالرقام اللي تحت من تشغيل معمل PageSpeed.",
    };
  } else {
    value = { status: "error", field: null, lab: null, reason: "مقدرناش نجيب بيانات السرعة من Google في الوقت ده." };
  }

  cache.set(origin, { at: Date.now(), value });
  return value;
}
