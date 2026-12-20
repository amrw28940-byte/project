import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

/**
 * Search Console, read only, from the visitor's own Google account.
 *
 * No database: the refresh token lives in an encrypted, httpOnly cookie on the visitor's
 * own browser, and nothing is kept on the server. Everything the report shows comes from
 * Google's Search Console API for a property the visitor has already verified. When Google
 * has no rows for the period we say that plainly instead of calling it a bad ranking.
 */

const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const AUTH_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
const API = "https://searchconsole.googleapis.com/webmasters/v3";

export type GscQueryRow = { query: string; clicks: number; impressions: number; position: number; page: string | null };
export type GscPageRow = { page: string; clicks: number; impressions: number; position: number; topQuery: string | null };
export type GscStriking = { query: string; page: string; position: number; impressions: number };

export type GscData = {
  status: "ok" | "no_data";
  property: string | null;
  period: { start: string; end: string } | null;
  totals: { clicks: number; impressions: number; ctr: number; position: number } | null;
  previous: { clicks: number; impressions: number } | null;
  queries: GscQueryRow[];
  pages: GscPageRow[];
  striking: GscStriking[];
  note: string | null;
};

export type GscSession = { refreshToken: string; property: string | null; savedAt: number };

export const GSC_COOKIE = "gsc_session";
export const GSC_STATE_COOKIE = "gsc_state";

export function clientId(): string | null {
  return (
    process.env.GSC_CLIENT_ID?.trim() ||
    process.env.GOOGLE_CLIENT_ID?.trim() ||
    process.env.GOOGLE_OAUTH_CLIENT_ID?.trim() ||
    null
  );
}

export function clientSecret(): string | null {
  return (
    process.env.GSC_CLIENT_SECRET?.trim() ||
    process.env.GOOGLE_CLIENT_SECRET?.trim() ||
    process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim() ||
    null
  );
}

export function isConfigured(): boolean {
  return Boolean(clientId() && clientSecret());
}

export function redirectUri(origin: string): string {
  return process.env.GSC_REDIRECT_URI?.trim() || `${origin}/api/audit/gsc/callback`;
}

/* --------------------------------- cookie seal -------------------------------- */

function key(): Buffer | null {
  const secret = process.env.AUDIT_SESSION_SECRET?.trim() || clientSecret();
  if (!secret) return null;
  return createHash("sha256").update(`amrsalm-audit-gsc-v1|${secret}`).digest();
}

export function sealSession(session: GscSession): string | null {
  const k = key();
  if (!k) return null;
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", k, iv);
  const body = Buffer.concat([cipher.update(JSON.stringify(session), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

export function openSession(value: string | undefined): GscSession | null {
  const k = key();
  if (!k || !value) return null;
  try {
    const raw = Buffer.from(value, "base64url");
    if (raw.length < 29) return null;
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const body = raw.subarray(28);
    const decipher = createDecipheriv("aes-256-gcm", k, iv);
    decipher.setAuthTag(tag);
    const json = Buffer.concat([decipher.update(body), decipher.final()]).toString("utf8");
    const parsed = JSON.parse(json) as GscSession;
    if (typeof parsed?.refreshToken !== "string" || !parsed.refreshToken) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function randomState(): string {
  return randomBytes(24).toString("base64url");
}

/* ------------------------------------ oauth ----------------------------------- */

export function authUrl(origin: string, state: string): string | null {
  const id = clientId();
  if (!id) return null;
  const params = new URLSearchParams({
    client_id: id,
    redirect_uri: redirectUri(origin),
    response_type: "code",
    scope: SCOPE,
    access_type: "offline",
    prompt: "consent",
    include_granted_scopes: "true",
    state,
  });
  return `${AUTH_ENDPOINT}?${params.toString()}`;
}

type TokenResponse = { access_token?: string; refresh_token?: string; expires_in?: number; error?: string; error_description?: string };

async function tokenRequest(body: Record<string, string>): Promise<TokenResponse | null> {
  const id = clientId();
  const secret = clientSecret();
  if (!id || !secret) return null;
  try {
    const response = await fetch(TOKEN_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ ...body, client_id: id, client_secret: secret }).toString(),
      cache: "no-store",
    });
    return (await response.json()) as TokenResponse;
  } catch {
    return null;
  }
}

export async function exchangeCode(code: string, origin: string): Promise<{ refreshToken: string; accessToken: string } | null> {
  const token = await tokenRequest({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri(origin),
  });
  if (!token?.access_token) return null;
  // Google only returns a refresh token on the first consent; without it the connection
  // cannot outlive the hour, so treat it as a failed connection rather than a silent one.
  if (!token.refresh_token) return { refreshToken: "", accessToken: token.access_token };
  return { refreshToken: token.refresh_token, accessToken: token.access_token };
}

export async function accessToken(refreshToken: string): Promise<string | null> {
  const token = await tokenRequest({ grant_type: "refresh_token", refresh_token: refreshToken });
  return token?.access_token ?? null;
}

/* ------------------------------- search console ------------------------------- */

const iso = (date: Date): string => date.toISOString().slice(0, 10);

async function api<T>(path: string, token: string, init?: RequestInit): Promise<{ ok: boolean; status: number; data: T | null }> {
  try {
    const response = await fetch(`${API}${path}`, {
      ...init,
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json", ...(init?.headers ?? {}) },
      cache: "no-store",
    });
    const data = response.ok ? ((await response.json()) as T) : null;
    return { ok: response.ok, status: response.status, data };
  } catch {
    return { ok: false, status: 0, data: null };
  }
}

type SitesResponse = { siteEntry?: { siteUrl?: string; permissionLevel?: string }[] };
type AnalyticsResponse = { rows?: { keys?: string[]; clicks?: number; impressions?: number; ctr?: number; position?: number }[] };

export async function listSites(token: string): Promise<{ sites: string[]; status: number }> {
  const result = await api<SitesResponse>("/sites", token);
  const sites = (result.data?.siteEntry ?? [])
    .map((entry) => entry.siteUrl ?? "")
    .filter(Boolean);
  return { sites, status: result.status };
}

function pickProperty(sites: string[], host: string): string | null {
  const bare = host.replace(/^www\./, "").toLowerCase();
  const domainProperty = sites.find((site) => site.toLowerCase() === `sc-domain:${bare}`);
  if (domainProperty) return domainProperty;
  const urlProperty = sites.find((site) => {
    try {
      return new URL(site).hostname.replace(/^www\./, "").toLowerCase() === bare;
    } catch {
      return false;
    }
  });
  return urlProperty ?? null;
}

async function analytics(
  property: string,
  token: string,
  body: Record<string, unknown>
): Promise<AnalyticsResponse["rows"]> {
  const result = await api<AnalyticsResponse>(`/sites/${encodeURIComponent(property)}/searchAnalytics/query`, token, {
    method: "POST",
    body: JSON.stringify({ type: "web", ...body }),
  });
  return result.data?.rows ?? [];
}

export async function fetchGscData(token: string, host: string): Promise<{ data: GscData; error: string | null }> {
  const { sites, status } = await listSites(token);
  if (status === 401 || status === 403) {
    console.error(
      `[audit-gsc] Google refused /sites with ${status}: the Search Console API is probably not enabled on the project, or the granted scope was revoked`
    );
    return {
      data: empty("no_data", null, "جوجل رفضت القراءة. افصل الحساب واربطه تاني؛ ولو فضلت مرفوضة، الصلاحية بتكون اتلغت من حساب جوجل نفسه."),
      error: "auth",
    };
  }
  if (!sites.length) {
    return {
      data: empty("no_data", null, "الحساب اللي ربطته مش فيه أي خاصية في Search Console. ضيف الموقع عند جوجل الأول، وبعدين اربط تاني."),
      error: null,
    };
  }
  const property = pickProperty(sites, host);
  if (!property) {
    return {
      data: empty(
        "no_data",
        null,
        `الحساب مربوط، بس مفيش فيه خاصية للموقع ${host}. الخواص الموجودة في حسابك: ${sites.slice(0, 4).join("، ")}.`
      ),
      error: null,
    };
  }

  const end = new Date(Date.now() - 3 * 24 * 3600 * 1000); // Search Console lags a few days.
  const start = new Date(end.getTime() - 27 * 24 * 3600 * 1000);
  const prevEnd = new Date(start.getTime() - 24 * 3600 * 1000);
  const prevStart = new Date(prevEnd.getTime() - 27 * 24 * 3600 * 1000);

  const [current, previous, rows] = await Promise.all([
    analytics(property, token, { startDate: iso(start), endDate: iso(end), dimensions: [], rowLimit: 1 }),
    analytics(property, token, { startDate: iso(prevStart), endDate: iso(prevEnd), dimensions: [], rowLimit: 1 }),
    analytics(property, token, { startDate: iso(start), endDate: iso(end), dimensions: ["page", "query"], rowLimit: 500 }),
  ]);

  const totalsRow = current?.[0];
  const totals = totalsRow
    ? {
        clicks: Math.round(totalsRow.clicks ?? 0),
        impressions: Math.round(totalsRow.impressions ?? 0),
        ctr: totalsRow.ctr ?? 0,
        position: totalsRow.position ?? 0,
      }
    : { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  const previousRow = previous?.[0];
  const prev = previousRow
    ? { clicks: Math.round(previousRow.clicks ?? 0), impressions: Math.round(previousRow.impressions ?? 0) }
    : null;

  if (!totals.clicks && !totals.impressions && !(rows?.length ?? 0)) {
    return {
      data: {
        status: "no_data",
        property,
        period: { start: iso(start), end: iso(end) },
        totals: null,
        previous: prev,
        queries: [],
        pages: [],
        striking: [],
        note: "مفيش عند جوجل ظهور للموقع في الفترة دي. ده مش ترتيب وحش، ده معناه إن الصفحات لسه مش بتظهر في نتائج البحث أو الظهور قليل جدًا.",
      },
      error: null,
    };
  }

  const pageMap = new Map<string, { clicks: number; impressions: number; weighted: number }>();
  const queryMap = new Map<string, { clicks: number; impressions: number; weighted: number; page: string | null }>();
  const striking: GscStriking[] = [];

  for (const row of rows ?? []) {
    const page = row.keys?.[0] ?? "";
    const query = row.keys?.[1] ?? "";
    if (!page || !query) continue;
    const clicks = row.clicks ?? 0;
    const impressions = row.impressions ?? 0;
    const position = row.position ?? 0;

    const pageEntry = pageMap.get(page) ?? { clicks: 0, impressions: 0, weighted: 0 };
    pageEntry.clicks += clicks;
    pageEntry.impressions += impressions;
    pageEntry.weighted += position * impressions;
    pageMap.set(page, pageEntry);

    const queryEntry = queryMap.get(query) ?? { clicks: 0, impressions: 0, weighted: 0, page: null };
    queryEntry.clicks += clicks;
    queryEntry.impressions += impressions;
    queryEntry.weighted += position * impressions;
    if (!queryEntry.page || impressions > 0) queryEntry.page = queryEntry.page ?? page;
    queryMap.set(query, queryEntry);

    if (position > 10 && position <= 20 && impressions >= 5) {
      striking.push({ query, page, position: Math.round(position * 10) / 10, impressions: Math.round(impressions) });
    }
  }

  const pages: GscPageRow[] = [...pageMap.entries()]
    .map(([page, value]) => ({
      page,
      clicks: Math.round(value.clicks),
      impressions: Math.round(value.impressions),
      position: value.impressions ? Math.round((value.weighted / value.impressions) * 10) / 10 : 0,
      topQuery: null,
    }))
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 8);

  const queries: GscQueryRow[] = [...queryMap.entries()]
    .map(([query, value]) => ({
      query,
      clicks: Math.round(value.clicks),
      impressions: Math.round(value.impressions),
      position: value.impressions ? Math.round((value.weighted / value.impressions) * 10) / 10 : 0,
      page: value.page,
    }))
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 10);

  for (const page of pages) {
    const best = queries.find((query) => query.page === page.page);
    page.topQuery = best?.query ?? null;
  }

  return {
    data: {
      status: "ok",
      property,
      period: { start: iso(start), end: iso(end) },
      totals,
      previous: prev,
      queries,
      pages,
      striking: striking.sort((a, b) => b.impressions - a.impressions).slice(0, 5),
      note: null,
    },
    error: null,
  };
}

function empty(status: "no_data", property: string | null, note: string): GscData {
  return { status, property, period: null, totals: null, previous: null, queries: [], pages: [], striking: [], note };
}
