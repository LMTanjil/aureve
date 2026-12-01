import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: ".env.local" });
config(); // fall back to .env

export default defineConfig({
  schema: "./lib/db/schema.js",
  out: "./drizzle",
  dialect: "postgresql",
  // Migrations need a direct connection; Neon's pooled (PgBouncer) URL is for
  // the app. Falls back to DATABASE_URL for plain local Postgres.
  dbCredentials: {
    url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL,
  },
  strict: true,
  verbose: true,
});
