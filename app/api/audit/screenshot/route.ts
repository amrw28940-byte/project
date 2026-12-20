import { NextResponse, type NextRequest } from "next/server";
import { assertPublicUrl } from "@/lib/audit/http";
import { renderShot } from "@/lib/audit/render";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const WIDTHS: Record<string, { width: number; height: number }> = {
  phone: { width: 390, height: 844 },
  desktop: { width: 1280, height: 800 },
};

/**
 * Renders one above-the-fold screenshot of the audited page. The image is produced
 * per request and never written anywhere: it goes straight back to the report and
 * the response is marked private so no shared cache keeps a copy.
 */
// Each call launches a headless browser, so the endpoint is throttled like the audit
// one: a report asks for two frames, and 20 in ten minutes leaves room for retries
// without letting one visitor run the browser in a loop on Amr's account.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, number[]>();

function clientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  return forwarded.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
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

export async function GET(request: NextRequest) {
  if (!allowed(clientKey(request))) {
    return NextResponse.json({ error: "جربت كتير في وقت قصير. استنى شوية وجرّب تاني." }, { status: 429 });
  }

  const raw = request.nextUrl.searchParams.get("url") ?? "";
  const size = WIDTHS[request.nextUrl.searchParams.get("size") ?? "phone"];
  if (!size) return NextResponse.json({ error: "bad size" }, { status: 400 });

  let target: URL;
  try {
    target = new URL(raw);
  } catch {
    return NextResponse.json({ error: "bad url" }, { status: 400 });
  }
  if (target.protocol !== "http:" && target.protocol !== "https:") {
    return NextResponse.json({ error: "bad scheme" }, { status: 400 });
  }
  const blocked = await assertPublicUrl(target);
  if (blocked) return NextResponse.json({ error: blocked }, { status: 400 });

  const shot = await renderShot(target.toString(), size.width, size.height);
  if (!shot.ok) {
    return NextResponse.json({ error: shot.reason, detail: shot.detail ?? null }, { status: 502 });
  }

  return new NextResponse(new Uint8Array(shot.buffer), {
    status: 200,
    headers: {
      "content-type": "image/jpeg",
      "cache-control": "private, max-age=120, no-store",
      "x-robots-tag": "noindex, noimageindex",
      "x-content-type-options": "nosniff",
    },
  });
}
