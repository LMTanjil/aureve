import { NextResponse } from "next/server";
import { ACCESS_COOKIE } from "@/lib/auth/cookies";
import { verifyAccessToken } from "@/lib/auth/tokens";

// Optimistic check only (JWT signature + expiry, no DB). Real authorization
// happens next to the data via getCurrentUser()/requireUser().
const PROTECTED_PREFIXES = ["/dashboard"];
const GUEST_ONLY = ["/login", "/register"];

const matches = (pathname, prefixes) =>
  prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));

export async function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  const session = token ? await verifyAccessToken(token) : null;

  if (matches(pathname, PROTECTED_PREFIXES) && !session) {
    // Access token missing/expired: try a silent refresh, which falls back to /login.
    const url = new URL("/api/auth/refresh", request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  if (matches(pathname, GUEST_ONLY) && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
