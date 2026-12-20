import { NextResponse, type NextRequest } from "next/server";
import { assertPublicUrl } from "@/lib/audit/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 2_000_000;
const ALLOWED = /^image\/(png|jpe?g|webp|avif|gif|svg\+xml)$/i;

/**
 * Same-origin image proxy for the preview card. The site's CSP only allows images
 * from its own origin and a short list of hosts, and the og:image of an audited site
 * almost always lives on another host, so the preview would otherwise render broken.
 */
export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("url") ?? "";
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
  if (blocked) return NextResponse.json({ error: "blocked" }, { status: 400 });

  try {
    const response = await fetch(target, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; AmrSalemAudit/1.0)", accept: "image/*" },
      signal: AbortSignal.timeout(8_000),
      redirect: "follow",
      cache: "no-store",
    });
    const type = response.headers.get("content-type") ?? "";
    if (!response.ok || !ALLOWED.test(type)) {
      return NextResponse.json({ error: "not an image" }, { status: 415 });
    }
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength > MAX_BYTES) return NextResponse.json({ error: "too large" }, { status: 413 });
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "content-type": type,
        "cache-control": "public, max-age=3600, s-maxage=86400",
        "x-content-type-options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "fetch failed" }, { status: 502 });
  }
}
