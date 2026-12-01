import { NextResponse } from "next/server";
import { clearAuthCookies, REFRESH_COOKIE } from "@/lib/auth/cookies";
import { destroySession } from "@/lib/auth/session";

export async function POST(request) {
  await destroySession(request.cookies.get(REFRESH_COOKIE)?.value);
  return clearAuthCookies(NextResponse.json({ ok: true }));
}
