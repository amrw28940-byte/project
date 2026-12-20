import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { apiVersion, projectId } from "@/sanity/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * On-demand revalidation for the blog.
 *
 * Blog pages are ISR with a one hour window, so a newly published article would
 * otherwise wait for that window to expire. This route clears the index, every
 * article page, the home page and the sitemap in one call.
 *
 * Two ways in, both scoped to the Sanity project:
 *  1. The Sanity webhook signature (`sanity-webhook-signature`, HMAC of
 *     "<timestamp>.<body>" with SANITY_REVALIDATE_SECRET), or that secret as a
 *     bearer token for manual calls.
 *  2. A Sanity user token whose role is editor or administrator, so the publish
 *     tooling can call this straight after a write with no extra configuration.
 */

const PATHS: [string, "page"][] = [
  ["/[locale]/blog", "page"],
  ["/[locale]/blog/[slug]", "page"],
  ["/[locale]", "page"],
];

const ALLOWED_ROLES = new Set(["administrator", "editor"]);

function parseSignature(header: string | null): { t?: string; v1?: string } {
  if (!header) return {};
  const out: { t?: string; v1?: string } = {};
  for (const part of header.split(",")) {
    const index = part.indexOf("=");
    if (index === -1) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (key === "t") out.t = value;
    else if (key === "v1") out.v1 = value;
  }
  return out;
}

function signatureMatches(raw: string, header: string | null, secret: string): boolean {
  const { t, v1 } = parseSignature(header);
  if (!t || !v1) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(v1, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function sanityEditorToken(token: string): Promise<boolean> {
  const res = await fetch(`https://${projectId}.api.sanity.io/v${apiVersion}/users/me`, {
    headers: { authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return false;
  const user = (await res.json().catch(() => null)) as
    | { id?: string; role?: string; roles?: { name?: string }[] }
    | null;
  if (!user?.id) return false;
  const roles = [user.role, ...(user.roles ?? []).map((r) => r.name)].filter(Boolean) as string[];
  return roles.some((role) => ALLOWED_ROLES.has(role));
}

export async function POST(request: NextRequest) {
  const raw = await request.text();
  const secret = process.env.SANITY_REVALIDATE_SECRET?.trim();
  const bearer = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim();

  let authorized = false;
  if (secret && signatureMatches(raw, request.headers.get("sanity-webhook-signature"), secret)) authorized = true;
  if (!authorized && secret && bearer === secret) authorized = true;
  if (!authorized && bearer) authorized = await sanityEditorToken(bearer);

  if (!authorized) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  for (const [path, type] of PATHS) revalidatePath(path, type);
  revalidatePath("/sitemap.xml");

  return NextResponse.json({
    revalidated: true,
    paths: [...PATHS.map(([p]) => p), "/sitemap.xml"],
    at: new Date().toISOString(),
  });
}
