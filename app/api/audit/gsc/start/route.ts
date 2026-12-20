import { NextResponse, type NextRequest } from "next/server";
import { GSC_STATE_COOKIE, authUrl, isConfigured, randomState } from "@/lib/audit/gsc";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Sends the visitor to Google's own consent screen. Nothing is stored server-side. */
export async function GET(request: NextRequest) {
  const origin = new URL(request.url).origin;
  if (!isConfigured()) {
    return NextResponse.redirect(new URL("/ar/audit?gsc=unconfigured", origin));
  }
  const state = randomState();
  const target = authUrl(origin, state);
  if (!target) return NextResponse.redirect(new URL("/ar/audit?gsc=unconfigured", origin));

  const response = NextResponse.redirect(target);
  response.cookies.set(GSC_STATE_COOKIE, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  return response;
}
