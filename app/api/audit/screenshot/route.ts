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
export async function GET(request: NextRequest) {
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
    return NextResponse.json({ error: shot.reason }, { status: 502 });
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
