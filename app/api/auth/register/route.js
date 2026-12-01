import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { setAuthCookies } from "@/lib/auth/cookies";
import { hashPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { formatZodError, registerSchema } from "@/lib/validations/auth";

const isUniqueViolation = (err) => (err?.code ?? err?.cause?.code) === "23505";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", fields: formatZodError(parsed.error) },
      { status: 400 },
    );
  }

  const { name, email, password } = parsed.data;

  let user;
  try {
    [user] = await db
      .insert(users)
      .values({ name, email, passwordHash: await hashPassword(password) })
      .returning({ id: users.id, name: users.name, email: users.email });
  } catch (err) {
    if (isUniqueViolation(err)) {
      return NextResponse.json(
        { error: "An account with this email already exists", fields: { email: ["Already registered"] } },
        { status: 409 },
      );
    }
    throw err;
  }

  const tokens = await createSession(user, { userAgent: request.headers.get("user-agent") });
  return setAuthCookies(NextResponse.json({ user }, { status: 201 }), tokens);
}
