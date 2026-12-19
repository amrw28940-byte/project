import dns from "node:dns/promises";
import net from "node:net";

export type FetchResult = {
  ok: boolean;
  status: number | null;
  finalUrl: string;
  headers: Record<string, string>;
  body: string;
  htmlBytes: number;
  transferBytes: number | null;
  encoding: string | null;
  ttfbMs: number | null;
  totalMs: number | null;
  redirects: { from: string; to: string; status: number }[];
  error?: string;
};

const MAX_BYTES = 3_000_000;
const MAX_REDIRECTS = 6;
const UA =
  "Mozilla/5.0 (compatible; AmrSalemAudit/1.0; +https://amrsalm.com/audit) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

export function normalizeUrl(input: string): URL | null {
  let raw = (input || "").trim();
  if (!raw) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) raw = `https://${raw.replace(/^\/+/, "")}`;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  if (!url.hostname.includes(".") || url.hostname.endsWith(".")) return null;
  url.hash = "";
  return url;
}

function isPrivateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const parts = ip.split(".").map(Number);
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  const lower = ip.toLowerCase();
  if (lower === "::1" || lower === "::") return true;
  if (lower.startsWith("fe80") || lower.startsWith("fc") || lower.startsWith("fd")) return true;
  if (lower.startsWith("::ffff:")) return isPrivateIp(lower.slice(7));
  return false;
}

/** Blocks localhost, private ranges and odd ports so the checker cannot be pointed at internal services. */
export async function assertPublicUrl(url: URL): Promise<string | null> {
  const host = url.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    return "العنوان بيشاور على شبكة داخلية، ومش بنقدر نفحصه من هنا.";
  }
  if (net.isIP(host)) {
    return isPrivateIp(host) ? "العنوان ده IP داخلي، والفحص بيتجاهله لأسباب أمان." : null;
  }
  const port = url.port ? Number(url.port) : url.protocol === "https:" ? 443 : 80;
  if (port !== 80 && port !== 443) return "بنفحص المواقع على بورت 80 أو 443 بس.";
  try {
    const records = await dns.lookup(host, { all: true });
    if (!records.length) return "مقدرناش نلاقي عنوان السيرفر للدومين ده.";
    for (const record of records) {
      if (isPrivateIp(record.address)) return "الدومين ده بيشاور على شبكة داخلية، والفحص بيتجاهله لأسباب أمان.";
    }
  } catch {
    return "الدومين ده مش رادش على نظام الأسماء (DNS)، يمكن مش موجود أو عنده مشكلة.";
  }
  return null;
}

function headersToObject(headers: Headers): Record<string, string> {
  const out: Record<string, string> = {};
  headers.forEach((value, key) => {
    out[key.toLowerCase()] = value;
  });
  return out;
}

/** Fetches a URL the way a crawler that does not run JavaScript sees it. */
export async function fetchPage(url: URL, opts: { timeoutMs?: number; accept?: string } = {}): Promise<FetchResult> {
  const timeoutMs = opts.timeoutMs ?? 12_000;
  const started = Date.now();
  const redirects: FetchResult["redirects"] = [];
  let current = url;
  let response: Response | null = null;
  let ttfbMs: number | null = null;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    const guard = await assertPublicUrl(current);
    if (guard) {
      return {
        ok: false, status: null, finalUrl: current.toString(), headers: {}, body: "", htmlBytes: 0,
        transferBytes: null, encoding: null, ttfbMs, totalMs: Date.now() - started, redirects, error: guard,
      };
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(current, {
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "user-agent": UA,
          accept: opts.accept ?? "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "accept-language": "ar,en;q=0.8",
          "accept-encoding": "gzip, deflate, br",
        },
      });
      if (ttfbMs === null) ttfbMs = Date.now() - started;
      const location = res.headers.get("location");
      if (res.status >= 300 && res.status < 400 && location) {
        const next = new URL(location, current);
        redirects.push({ from: current.toString(), to: next.toString(), status: res.status });
        current = next;
        clearTimeout(timer);
        continue;
      }
      response = res;
      clearTimeout(timer);
      break;
    } catch (error) {
      clearTimeout(timer);
      const message = error instanceof Error ? error.message : String(error);
      const aborted = message.toLowerCase().includes("abort") || message.toLowerCase().includes("timeout");
      return {
        ok: false, status: null, finalUrl: current.toString(), headers: {}, body: "", htmlBytes: 0,
        transferBytes: null, encoding: null, ttfbMs, totalMs: Date.now() - started, redirects,
        error: aborted ? "السيرفر ماردّش في الوقت المسموح (12 ثانية)." : `مقدرناش نوصل للسيرفر: ${message}`,
      };
    }
  }

  if (!response) {
    return {
      ok: false, status: null, finalUrl: current.toString(), headers: {}, body: "", htmlBytes: 0,
      transferBytes: null, encoding: null, ttfbMs, totalMs: Date.now() - started, redirects,
      error: "فيه تحويلات (redirects) كتير ورا بعض، والفحص وقف عند 6 تحويلات.",
    };
  }

  const headers = headersToObject(response.headers);
  const declared = Number(headers["content-length"] || 0);
  const chunks: Uint8Array[] = [];
  let received = 0;
  try {
    if (response.body) {
      const reader = response.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.byteLength;
          if (received > MAX_BYTES) {
            await reader.cancel();
            break;
          }
        }
      }
    }
  } catch (error) {
    return {
      ok: false, status: response.status, finalUrl: current.toString(), headers, body: "",
      htmlBytes: received, transferBytes: declared || received, encoding: headers["content-encoding"] ?? null,
      ttfbMs, totalMs: Date.now() - started, redirects,
      error: `الصفحة بدأت ترد وبعدين الاتصال اتقطع: ${error instanceof Error ? error.message : "خطأ غير معروف"}`,
    };
  }

  const buffer = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.byteLength;
  }
  const decoder = new TextDecoder(charsetOf(headers), { fatal: false });
  const body = decoder.decode(buffer);

  return {
    ok: response.status >= 200 && response.status < 300,
    status: response.status,
    finalUrl: current.toString(),
    headers,
    body,
    htmlBytes: received,
    transferBytes: declared || null,
    encoding: headers["content-encoding"] ?? null,
    ttfbMs,
    totalMs: Date.now() - started,
    redirects,
  };
}

function charsetOf(headers: Record<string, string>): string {
  const match = /charset=([\w-]+)/i.exec(headers["content-type"] ?? "");
  if (!match) return "utf-8";
  const label = match[1].toLowerCase();
  if (label === "iso-8859-1" || label === "latin1") return "windows-1252";
  return label;
}

export async function fetchText(url: URL, timeoutMs = 10_000): Promise<FetchResult> {
  return fetchPage(url, { timeoutMs, accept: "text/plain,application/xml,text/xml,*/*;q=0.8" });
}
