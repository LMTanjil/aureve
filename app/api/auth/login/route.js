import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { setAuthCookies } from "@/lib/auth/cookies";
import { verifyPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { formatZodError, loginSchema } from "@/lib/validations/auth";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", fields: formatZodError(parsed.error) },
      { status: 400 },
    );
  }

  const { email, password } = parsed.data;
  const [row] = await db.select().from(users).where(eq(users.email, email)).limit(1);

  // Always run bcrypt, even for unknown emails, so timing doesn't leak which accounts exist.
  if (!(await verifyPassword(password, row?.passwordHash))) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const user = { id: row.id, name: row.name, email: row.email };
  const tokens = await createSession(user, { userAgent: request.headers.get("user-agent") });
  return setAuthCookies(NextResponse.json({ user }), tokens);
}
