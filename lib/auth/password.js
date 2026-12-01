import "server-only";
import bcrypt from "bcryptjs";

const ROUNDS = 12;

// Compared against when the email doesn't exist, so login timing doesn't reveal which emails are registered.
let dummyHash;
const getDummyHash = () => (dummyHash ??= bcrypt.hash("timing-safe-dummy-password", ROUNDS));

export function hashPassword(password) {
  return bcrypt.hash(password, ROUNDS);
}

/** @param {string | null | undefined} hash */
export async function verifyPassword(password, hash) {
  const ok = await bcrypt.compare(password, hash ?? (await getDummyHash()));
  return ok && Boolean(hash);
}
