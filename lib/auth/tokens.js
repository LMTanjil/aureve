// JWT signing/verification. No DB access here, so it is safe to import from proxy.js.
import { jwtVerify, SignJWT } from "jose";

export const ACCESS_TOKEN_TTL = 60 * 15; // 15 minutes
export const REFRESH_TOKEN_TTL = 60 * 60 * 24 * 7; // 7 days

const ISSUER = "aureve";
const AUDIENCE = "aureve:web";
const ALG = "HS256";

const encoder = new TextEncoder();

function getSecret(name) {
  const value = process.env[name];
  if (!value || value.length < 32) {
    throw new Error(`${name} must be set and at least 32 characters long`);
  }
  return encoder.encode(value);
}

export async function signAccessToken(user) {
  return new SignJWT({ type: "access", email: user.email })
    .setProtectedHeader({ alg: ALG })
    .setSubject(user.id)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TOKEN_TTL}s`)
    .sign(getSecret("JWT_ACCESS_SECRET"));
}

/** @param {{ userId: string, jti: string, expiresAt: Date }} args */
export async function signRefreshToken({ userId, jti, expiresAt }) {
  return new SignJWT({ type: "refresh" })
    .setProtectedHeader({ alg: ALG })
    .setSubject(userId)
    .setJti(jti)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(Math.floor(expiresAt.getTime() / 1000))
    .sign(getSecret("JWT_REFRESH_SECRET"));
}

async function verify(token, secretName, type) {
  const secret = getSecret(secretName);
  try {
    const { payload } = await jwtVerify(token, secret, {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: [ALG],
    });
    return payload.type === type ? payload : null;
  } catch {
    return null; // expired, malformed, or bad signature
  }
}

export function verifyAccessToken(token) {
  return verify(token, "JWT_ACCESS_SECRET", "access");
}

export function verifyRefreshToken(token) {
  return verify(token, "JWT_REFRESH_SECRET", "refresh");
}
