import { NextResponse, type NextRequest } from "next/server";
import { assertPublicUrl } from "@/lib/audit/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 2_000_000;
const MAX_REDIRECTS = 3;
// SVG is left out on purpose: this route serves from the site's own origin, and an
// SVG is a document that can carry script, so it would be a way to run code as
// amrsalm.com. A preview card never needs one.
const ALLOWED = /^image\/(png|jpe?g|webp|avif|gif)$/i;
const UA = "Mozilla/5.0 (compatible; AmrSalemAudit/1.0)";

/**
 * Same-origin image proxy for the preview card. The site's CSP only allows images
 * from its own origin and a short list of hosts, and the og:image of an audited site
 * almost always lives on another host, so the preview would otherwise render broken.
 *
 * Every hop is checked, not just the first: a public host can answer with a redirect
 * to a private address, and following it blind would defeat the guard.
 */
export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("url") ?? "";
  let current: URL;
  try {
    current = new URL(raw);
  } catch {
    return NextResponse.json({ error: "bad url" }, { status: 400 });
  }

  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
      if (current.protocol !== "http:" && current.protocol !== "https:") {
        return NextResponse.json({ error: "bad scheme" }, { status: 400 });
      }
      const blocked = await assertPublicUrl(current);
      if (blocked) return NextResponse.json({ error: "blocked" }, { status: 400 });

      const response = await fetch(current, {
        headers: { "user-agent": UA, accept: "image/*" },
        signal: AbortSignal.timeout(8_000),
        redirect: "manual",
        cache: "no-store",
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location) return NextResponse.json({ error: "bad redirect" }, { status: 502 });
        try {
          current = new URL(location, current);
        } catch {
          return NextResponse.json({ error: "bad redirect" }, { status: 502 });
        }
        continue;
      }

      const type = response.headers.get("content-type") ?? "";
      if (!response.ok || !ALLOWED.test(type)) {
        return NextResponse.json({ error: "not an image" }, { status: 415 });
      }
      const buffer = await response.arrayBuffer();
      if (buffer.byteLength > MAX_BYTES) {
        return NextResponse.json({ error: "too large" }, { status: 413 });
      }
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          "content-type": type,
          "cache-control": "public, max-age=3600, s-maxage=86400",
          "x-content-type-options": "nosniff",
          "content-security-policy": "default-src 'none'; sandbox",
        },
      });
    }
    return NextResponse.json({ error: "too many redirects" }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "fetch failed" }, { status: 502 });
  }
}
