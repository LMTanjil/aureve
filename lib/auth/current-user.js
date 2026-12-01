import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { ACCESS_COOKIE } from "./cookies";
import { verifyAccessToken } from "./tokens";

// Fields that are safe to expose to the client.
const publicUserColumns = {
  id: users.id,
  name: users.name,
  email: users.email,
  createdAt: users.createdAt,
};

export async function getUserById(id) {
  const [user] = await db.select(publicUserColumns).from(users).where(eq(users.id, id)).limit(1);
  return user ?? null;
}

/**
 * The signed-in user for this request, or null.
 * Reads cookies, so callers in Server Components must sit behind <Suspense>.
 */
export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  const payload = token ? await verifyAccessToken(token) : null;
  if (!payload?.sub) return null;
  return getUserById(payload.sub);
});

/** Like getCurrentUser, but sends the visitor through refresh → login when signed out. */
export async function requireUser(nextPath = "/dashboard") {
  const user = await getCurrentUser();
  if (!user) redirect(`/api/auth/refresh?next=${encodeURIComponent(nextPath)}`);
  return user;
}
