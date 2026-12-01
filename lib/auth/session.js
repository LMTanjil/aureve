import "server-only";
import { randomUUID } from "node:crypto";
import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/lib/db";
import { refreshTokens, users } from "@/lib/db/schema";
import {
  REFRESH_TOKEN_TTL,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "./tokens";

// If an already-rotated refresh token is presented within this window,
// treat it as a concurrent request (two tabs, parallel prefetches) rather than theft.
const REUSE_GRACE_MS = 30_000;

async function issueTokens(user, { jti, expiresAt }) {
  const [accessToken, refreshToken] = await Promise.all([
    signAccessToken(user),
    signRefreshToken({ userId: user.id, jti, expiresAt }),
  ]);
  return { accessToken, refreshToken, refreshExpiresAt: expiresAt };
}

async function insertRefreshRow(userId, userAgent) {
  const row = {
    id: randomUUID(),
    userId,
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL * 1000),
    userAgent: userAgent?.slice(0, 512) ?? null,
  };
  await db.insert(refreshTokens).values(row);
  return row;
}

async function findRefreshRow(jti) {
  const [row] = await db.select().from(refreshTokens).where(eq(refreshTokens.id, jti)).limit(1);
  return row ?? null;
}

async function findUser(id) {
  const [user] = await db
    .select({ id: users.id, email: users.email })
    .from(users)
    .where(eq(users.id, id))
    .limit(1);
  return user ?? null;
}

export async function revokeAllSessions(userId) {
  await db
    .update(refreshTokens)
    .set({ revokedAt: new Date() })
    .where(and(eq(refreshTokens.userId, userId), isNull(refreshTokens.revokedAt)));
}

/** Start a new session (login / register). */
export async function createSession(user, { userAgent } = {}) {
  const row = await insertRefreshRow(user.id, userAgent);
  return issueTokens(user, { jti: row.id, expiresAt: row.expiresAt });
}

/**
 * Exchange a refresh token for a new token pair, rotating the refresh token.
 * Returns null if the token is invalid, expired, revoked, or reused.
 */
export async function rotateSession(refreshToken, { userAgent } = {}) {
  const payload = refreshToken ? await verifyRefreshToken(refreshToken) : null;
  if (!payload?.jti || !payload.sub) return null;

  let row = await findRefreshRow(payload.jti);
  if (!row || row.userId !== payload.sub || row.expiresAt <= new Date()) return null;

  const user = await findUser(row.userId);
  if (!user) return null;

  if (!row.revokedAt) {
    const successor = {
      id: randomUUID(),
      userId: user.id,
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL * 1000),
      userAgent: userAgent?.slice(0, 512) ?? null,
    };

    const rotated = await db.transaction(async (tx) => {
      // Conditional update makes rotation atomic: only one request can win.
      const updated = await tx
        .update(refreshTokens)
        .set({ revokedAt: new Date(), replacedBy: successor.id })
        .where(and(eq(refreshTokens.id, row.id), isNull(refreshTokens.revokedAt)))
        .returning({ id: refreshTokens.id });
      if (updated.length === 0) return false;
      await tx.insert(refreshTokens).values(successor);
      return true;
    });

    if (rotated) {
      return issueTokens(user, { jti: successor.id, expiresAt: successor.expiresAt });
    }
    // Lost a race with a concurrent refresh — fall through to the grace check.
    row = await findRefreshRow(row.id);
    if (!row) return null;
  }

  // Token was already rotated. Within the grace window, hand out the successor session.
  const withinGrace = row.revokedAt && Date.now() - row.revokedAt.getTime() < REUSE_GRACE_MS;
  if (withinGrace && row.replacedBy) {
    const successor = await findRefreshRow(row.replacedBy);
    if (successor && !successor.revokedAt && successor.expiresAt > new Date()) {
      return issueTokens(user, { jti: successor.id, expiresAt: successor.expiresAt });
    }
  }

  // Reuse of a revoked token outside the grace window: assume theft, kill every session.
  await revokeAllSessions(user.id);
  return null;
}

/** Revoke the session behind a refresh token (logout). */
export async function destroySession(refreshToken) {
  const payload = refreshToken ? await verifyRefreshToken(refreshToken) : null;
  if (!payload?.jti) return;
  await db
    .update(refreshTokens)
    .set({ revokedAt: new Date() })
    .where(and(eq(refreshTokens.id, payload.jti), isNull(refreshTokens.revokedAt)));
}
