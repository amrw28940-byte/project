import { NextResponse, type NextRequest } from "next/server";
import { GSC_COOKIE, GSC_STATE_COOKIE, exchangeCode, isConfigured, sealSession } from "@/lib/audit/gsc";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Google sends the visitor back here. The refresh token is sealed into their own cookie. */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const origin = url.origin;
  const back = (query: string) => NextResponse.redirect(new URL(`/ar/audit?${query}`, origin));

  if (!isConfigured()) return back("gsc=unconfigured");

  const state = url.searchParams.get("state");
  const code = url.searchParams.get("code");
  const denied = url.searchParams.get("error");

  if (denied) return back("gsc=denied");
  if (!state || state !== request.cookies.get(GSC_STATE_COOKIE)?.value) return back("gsc=state");
  if (!code) return back("gsc=error");

  const tokens = await exchangeCode(code, origin);
  if (!tokens?.refreshToken) return back("gsc=norefresh");

  const sealed = sealSession({ refreshToken: tokens.refreshToken, property: null, savedAt: Date.now() });
  if (!sealed) return back("gsc=nosecret");

  const response = back("gsc=1");
  response.cookies.set(GSC_COOKIE, sealed, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 3600,
  });
  response.cookies.delete(GSC_STATE_COOKIE);
  return response;
}
