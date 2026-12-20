import { NextResponse, type NextRequest } from "next/server";
import { GSC_COOKIE, accessToken, fetchGscData, isConfigured, openSession } from "@/lib/audit/gsc";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Reads the visitor's own Search Console for the host being audited. No storage. */
export async function GET(request: NextRequest) {
  const host = new URL(request.url).searchParams.get("host")?.trim() ?? "";
  if (!isConfigured()) {
    console.error("[audit-gsc] GSC_CLIENT_ID / GSC_CLIENT_SECRET are not set, so the connect flow is off");
    return NextResponse.json({ connected: false, configured: false });
  }
  const session = openSession(request.cookies.get(GSC_COOKIE)?.value);
  if (!session) return NextResponse.json({ connected: false, configured: true });
  if (!host) return NextResponse.json({ connected: true, configured: true, error: "الموقع مش محدد." });

  const token = await accessToken(session.refreshToken);
  if (!token) {
    const response = NextResponse.json({
      connected: false,
      configured: true,
      reason: "الصلاحية انتهت أو اتلغت من حسابك. اربط تاني.",
    });
    response.cookies.delete(GSC_COOKIE);
    return response;
  }

  const { data, error } = await fetchGscData(token, host);
  return NextResponse.json({ connected: true, configured: true, data, error });
}

/** Disconnect: the cookie is the only place the connection lived. */
export async function DELETE() {
  const response = NextResponse.json({ connected: false, configured: isConfigured() });
  response.cookies.delete(GSC_COOKIE);
  return response;
}
