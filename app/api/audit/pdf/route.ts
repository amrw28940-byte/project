import { NextResponse, type NextRequest } from "next/server";
import type { AuditReport } from "@/lib/audit/types";
import { assertPublicUrl } from "@/lib/audit/http";
import { buildReportHtml, type Brand } from "@/lib/audit/pdf";
import { renderPdf, renderShot } from "@/lib/audit/render";
import { GSC_COOKIE, accessToken, fetchGscData, openSession } from "@/lib/audit/gsc";
import type { GscData } from "@/lib/audit/gsc";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 4;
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
  return true;
}

function cleanLogo(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value)) return null;
  if (value.length > 1_600_000) return null;
  return value;
}

function text(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

/**
 * Builds the branded PDF. The visitor's logo arrives in the request body, is used
 * inside this render and is never written to disk, a CDN or a log line.
 */
export async function POST(request: NextRequest) {
  if (!allowed(clientKey(request))) {
    return NextResponse.json({ error: "جربت تنزيل التقرير كذا مرة في وقت قصير. استنى شوية." }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as
    | { report?: AuditReport; brand?: { name?: unknown; notes?: unknown; logo?: unknown } }
    | null;
  const report = body?.report;
  if (!report || typeof report.host !== "string" || !report.scores || !Array.isArray(report.pages)) {
    return NextResponse.json({ error: "التقرير مش مكتمل." }, { status: 400 });
  }

  const brand: Brand = {
    name: text(body?.brand?.name, 120),
    notes: text(body?.brand?.notes, 4000),
    logoDataUrl: cleanLogo(body?.brand?.logo),
  };

  let shotTarget: URL | null = null;
  try {
    shotTarget = new URL(report.meta?.url ?? report.siteUrl);
  } catch {
    shotTarget = null;
  }

  const [phoneShot, desktopShot] = shotTarget && !(await assertPublicUrl(shotTarget))
    ? await Promise.all([
        renderShot(shotTarget.toString(), 390, 844, "png"),
        renderShot(shotTarget.toString(), 1280, 800, "png"),
      ])
    : [null, null];

  const shots = {
    phone: phoneShot?.ok ? `data:image/png;base64,${phoneShot.buffer.toString("base64")}` : null,
    desktop: desktopShot?.ok ? `data:image/png;base64,${desktopShot.buffer.toString("base64")}` : null,
  };

  // The visitor's own Search Console, when they connected one in this browser. The
  // connection lives in their cookie, so this read adds no storage on our side.
  let gsc: GscData | null = null;
  const session = openSession(request.cookies.get(GSC_COOKIE)?.value);
  if (session) {
    try {
      const token = await Promise.race([
        accessToken(session.refreshToken),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 4000)),
      ]);
      if (token) {
        const result = await Promise.race([
          fetchGscData(token, report.host),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 6000)),
        ]);
        gsc = result?.data ?? null;
      }
    } catch {
      gsc = null;
    }
  }

  const pdf = await renderPdf(buildReportHtml(report, brand, shots, gsc));
  if (!pdf) {
    return NextResponse.json({ error: "مقدرناش نجهّز ملف PDF دلوقتي. جرّب تاني." }, { status: 502 });
  }

  const filename = `amrsalm-audit-${report.host.replace(/[^a-z0-9.-]/gi, "")}-${new Date().toISOString().slice(0, 7)}.pdf`;
  return new NextResponse(new Uint8Array(pdf), {
    status: 200,
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="${filename}"`,
      "cache-control": "private, no-store",
      "x-robots-tag": "noindex, noimageindex",
    },
  });
}
