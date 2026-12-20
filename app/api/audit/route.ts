import { NextResponse, type NextRequest } from "next/server";
import { runAudit } from "@/lib/audit/audit";
import { LOCALES } from "@/i18n/routing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();

function clientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return ip;
}

function allowed(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [entry, times] of hits) {
      if (!times.some((time) => now - time < WINDOW_MS)) hits.delete(entry);
    }
  }
  return true;
}

export async function POST(request: NextRequest) {
  if (!allowed(clientKey(request))) {
    return NextResponse.json(
      { error: "جربت كتير في وقت قصير. استنى شوية وجرّب تاني." },
      { status: 429, headers: { "cache-control": "no-store" } }
    );
  }

  const body = (await request.json().catch(() => null)) as { url?: unknown; locale?: unknown } | null;
  const raw = typeof body?.url === "string" ? body.url.trim() : "";
  if (!raw || raw.length > 300) {
    return NextResponse.json({ error: "اكتب رابط موقع صحيح، زي example.com" }, { status: 400 });
  }
  const locale = typeof body?.locale === "string" && (LOCALES as readonly string[]).includes(body.locale) ? body.locale : undefined;

  try {
    const report = await runAudit(raw, { preferredLocale: locale });
    return NextResponse.json(report, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "حصلت مشكلة في الفحص.";
    return NextResponse.json({ error: message }, { status: 422, headers: { "cache-control": "no-store" } });
  }
}

export async function GET() {
  return NextResponse.json({ error: "استخدم الفورم في صفحة الفحص." }, { status: 405 });
}
