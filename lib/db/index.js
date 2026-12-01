import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

// Reuse the pool across hot reloads in development.
const globalForDb = globalThis;

// pg 8.x treats sslmode=require/prefer/verify-ca as verify-full and prints a
// deprecation warning for them. Neon's connection strings use `require`, and
// `neon deploy` rewrites .env.local, so state verify-full here explicitly:
// the behaviour stays the same and the warning goes away.
const connectionString = process.env.DATABASE_URL.replace(
  /([?&]sslmode=)(?:require|prefer|verify-ca)\b/,
  "$1verify-full",
);

const pool =
  globalForDb.__pgPool ??
  new Pool({
    connectionString,
    max: process.env.NODE_ENV === "production" ? 10 : 5,
  });

if (!globalForDb.__pgPool) {
  // Neon closes idle connections (pooler timeouts, scale-to-zero). pg emits
  // that on the pool; without a listener it would crash the process. The pool
  // drops the dead client and opens a fresh one on the next query.
  pool.on("error", (err) => {
    console.error("[db] idle client error:", err.message);
  });
}

if (process.env.NODE_ENV !== "production") globalForDb.__pgPool = pool;

export const db = drizzle({ client: pool, schema });
