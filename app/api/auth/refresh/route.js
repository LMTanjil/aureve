import { NextResponse } from "next/server";
import { clearAuthCookies, REFRESH_COOKIE, safeNextPath, setAuthCookies } from "@/lib/auth/cookies";
import { rotateSession } from "@/lib/auth/session";

function rotate(request) {
  return rotateSession(request.cookies.get(REFRESH_COOKIE)?.value, {
    userAgent: request.headers.get("user-agent"),
  });
}

/** Called by the client (lib/api-client.js) when an API request returns 401. */
export async function POST(request) {
  const tokens = await rotate(request);
  if (!tokens) {
    return clearAuthCookies(NextResponse.json({ error: "Session expired" }, { status: 401 }));
  }
  return setAuthCookies(NextResponse.json({ ok: true }), tokens);
}

/**
 * Called via redirect from proxy.js (or requireUser) when a page request has no valid
 * access token. Refreshes and bounces back to `next`, or sends the visitor to /login.
 */
export async function GET(request) {
  const next = safeNextPath(request.nextUrl.searchParams.get("next"));
  const tokens = await rotate(request);

  if (!tokens) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", next);
    return clearAuthCookies(NextResponse.redirect(login));
  }
  return setAuthCookies(NextResponse.redirect(new URL(next, request.url)), tokens);
}
