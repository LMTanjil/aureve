import { ACCESS_TOKEN_TTL } from "./tokens";

export const ACCESS_COOKIE = "access_token";
export const REFRESH_COOKIE = "refresh_token";

// The refresh token is only ever sent to the auth endpoints.
export const REFRESH_COOKIE_PATH = "/api/auth";

const base = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
};

/**
 * Write both auth cookies onto a NextResponse.
 * @param {import('next/server').NextResponse} res
 */
export function setAuthCookies(res, { accessToken, refreshToken, refreshExpiresAt }) {
  res.cookies.set(ACCESS_COOKIE, accessToken, {
    ...base,
    path: "/",
    maxAge: ACCESS_TOKEN_TTL,
  });
  res.cookies.set(REFRESH_COOKIE, refreshToken, {
    ...base,
    path: REFRESH_COOKIE_PATH,
    expires: refreshExpiresAt,
  });
  return res;
}

export function clearAuthCookies(res) {
  res.cookies.set(ACCESS_COOKIE, "", { ...base, path: "/", maxAge: 0 });
  res.cookies.set(REFRESH_COOKIE, "", { ...base, path: REFRESH_COOKIE_PATH, maxAge: 0 });
  return res;
}

/** Only allow same-site relative redirects (prevents open redirects). */
export function safeNextPath(value, fallback = "/profile") {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return fallback;
  }
  return value;
}
