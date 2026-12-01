// Seeds categories, products and stock. Idempotent: categories and products are
// upserted by slug; stock rows are only inserted when missing, so re-running never
// overwrites real stock levels.
//
//   pnpm db:seed
//
// Imports the schema directly, not lib/db/index.js (that module is server-only).

import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import pg from "pg";
import { categories, products, productStock } from "../../lib/db/schema.js";
import { CATEGORIES, PRODUCTS } from "./catalog-data.mjs";

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set (expected in .env.local)");
  process.exit(1);
}

const pool = new pg.Pool({ connectionString: url, max: 1 });
const db = drizzle({ client: pool });

const excluded = (column) => sql.raw(`excluded."${column}"`);

try {
  await db.transaction(async (tx) => {
    const categoryRows = await tx
      .insert(categories)
      .values(CATEGORIES)
      .onConflictDoUpdate({ target: categories.slug, set: { name: excluded("name"), updatedAt: new Date() } })
      .returning({ id: categories.id, slug: categories.slug });
    const categoryId = Object.fromEntries(categoryRows.map((c) => [c.slug, c.id]));

    // Stagger created_at so "New arrivals" (newest first) keeps the array order.
    const now = Date.now();
    const productRows = await tx
      .insert(products)
      .values(
        PRODUCTS.map((p, i) => {
          if (!categoryId[p.category]) throw new Error(`Unknown category "${p.category}" for ${p.slug}`);
          return {
            categoryId: categoryId[p.category],
            slug: p.slug,
            name: p.name,
            description: p.description,
            details: p.details,
            composition: p.composition ?? null,
            care: p.care ?? null,
            origin: p.origin ?? null,
            priceCents: Math.round(p.price * 100),
            compareAtCents: p.compareAt == null ? null : Math.round(p.compareAt * 100),
            badge: p.badge ?? null,
            colors: p.colors,
            images: p.images,
            createdAt: new Date(now - i * 60_000),
          };
        }),
      )
      .onConflictDoUpdate({
        target: products.slug,
        set: Object.fromEntries(
          [
            ["categoryId", "category_id"],
            ["name", "name"],
            ["description", "description"],
            ["details", "details"],
            ["composition", "composition"],
            ["care", "care"],
            ["origin", "origin"],
            ["priceCents", "price_cents"],
            ["compareAtCents", "compare_at_cents"],
            ["badge", "badge"],
            ["colors", "colors"],
            ["images", "images"],
          ]
            .map(([key, column]) => [key, excluded(column)])
            .concat([["updatedAt", new Date()]]),
        ),
      })
      .returning({ id: products.id, slug: products.slug });
    const productId = Object.fromEntries(productRows.map((p) => [p.slug, p.id]));

    const stockRows = PRODUCTS.flatMap((p) =>
      p.sizes.map((s, position) => ({ productId: productId[p.slug], size: s.label, position, quantity: s.stock })),
    );
    const inserted = await tx
      .insert(productStock)
      .values(stockRows)
      .onConflictDoNothing({ target: [productStock.productId, productStock.size] })
      .returning({ size: productStock.size });

    console.log(
      `Seeded ${categoryRows.length} categories, ${productRows.length} products, ` +
        `${inserted.length} new stock rows (${stockRows.length - inserted.length} existing left as is).`,
    );
  });
} finally {
  await pool.end();
}
