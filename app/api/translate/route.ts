import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { TARGET_LOCALES, type TargetLocale } from "@/lib/translate/glossary";
import { translatePost, writeClient } from "@/lib/translate/sanity";
import { apiVersion, projectId } from "@/sanity/env";

export const runtime = "nodejs";
export const maxDuration = 300;

const ALLOWED_ROLES = new Set(["administrator", "editor"]);

type SanityUser = { id: string; name?: string; role?: string; roles?: { name: string }[] };

async function verifySanityUser(token: string): Promise<SanityUser | null> {
  const res = await fetch(`https://${projectId}.api.sanity.io/v${apiVersion}/users/me`, {
    headers: { authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const user = (await res.json()) as SanityUser;
  if (!user?.id) return null;
  const roles = [user.role, ...(user.roles ?? []).map((r) => r.name)].filter(Boolean) as string[];
  return roles.some((r) => ALLOWED_ROLES.has(r)) ? user : null;
}

export async function POST(request: NextRequest) {
  const token = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token || !(await verifySanityUser(token))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { documentId?: unknown; locale?: unknown } | null;
  const documentId = typeof body?.documentId === "string" ? body.documentId : "";
  const locale = body?.locale as TargetLocale;
  if (!/^(drafts\.)?[\w.-]+$/.test(documentId) || !TARGET_LOCALES.includes(locale)) {
    return NextResponse.json({ error: "invalid documentId or locale" }, { status: 400 });
  }

  try {
    const [result] = await translatePost(documentId, [locale], { client: writeClient(token) });
    if (result.ok) {
      revalidatePath("/[locale]/blog", "page");
      revalidatePath("/[locale]/blog/[slug]", "page");
      revalidatePath("/[locale]", "page");
      revalidatePath("/sitemap.xml");
    }
    return NextResponse.json(result, { status: result.ok ? 200 : 502 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "translation failed" }, { status: 500 });
  }
}
