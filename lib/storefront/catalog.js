// Product catalogue: the data-access layer over the categories, products and
// product_stock tables. Returns the same shape the storefront used when this was
// a static array, so pages and components don't depend on the database.
//
// Reads are cached ('use cache'), so the homepage and product pages prerender.
// cacheLife("minutes") refreshes in the background after a minute, which keeps
// stock edits visible quickly while staying inside the static shell. Call
// updateTag(CATALOG_TAG) after a write to refresh immediately. Checkout must read
// stock uncached, never from here.
//
// Initial data: scripts/seed (pnpm db:seed).

import "server-only";
import { and, eq, ilike, inArray, ne, or, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import { categories } from "@/lib/db/schema";
import { productStockState } from "@/lib/storefront/stock";

export const CATALOG_TAG = "catalog";

const SHIPPING = [
  "Complimentary standard shipping, delivered in 2–4 business days.",
  "Express delivery available at checkout.",
  "Free returns and exchanges within 30 days of delivery.",
];

const withRelations = {
  category: true,
  stock: { orderBy: (s, { asc }) => [asc(s.position)] },
};

function cached() {
  cacheLife("minutes");
  cacheTag(CATALOG_TAG);
}

/** A products row with its category and stock → the storefront product shape. */
function toProduct(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    price: row.priceCents / 100,
    compareAt: row.compareAtCents == null ? undefined : row.compareAtCents / 100,
    badge: row.badge ?? undefined,
    description: row.description,
    details: row.details,
    composition: row.composition,
    care: row.care,
    origin: row.origin,
    colors: row.colors,
    sizes: row.stock.map((s) => ({ label: s.size, stock: s.quantity })),
    images: row.images,
    category: {
      id: row.category.id,
      slug: row.category.slug,
      label: row.category.name,
      href: `/shop/${row.category.slug}`,
    },
    href: `/product/${row.slug}`,
    shipping: SHIPPING,
  };
}

/* -------------------------------------------------------------------------- */

/** Active products, newest first. */
export async function getProducts() {
  "use cache";
  cached();
  const rows = await db.query.products.findMany({
    where: (p, { eq }) => eq(p.active, true),
    orderBy: (p, { desc }) => [desc(p.createdAt)],
    with: withRelations,
  });
  return rows.map(toProduct);
}

/** The most recently added active products, newest first. */
export async function getNewArrivals(limit = 24) {
  "use cache";
  cached();
  const rows = await db.query.products.findMany({
    where: (p, { eq }) => eq(p.active, true),
    orderBy: (p, { desc }) => [desc(p.createdAt), desc(p.id)],
    limit,
    with: withRelations,
  });
  return rows.map(toProduct);
}

/** An active product by slug, or null. */
export async function getProduct(slug) {
  "use cache";
  cached();
  const row = await db.query.products.findFirst({
    where: (p, { and, eq }) => and(eq(p.slug, slug), eq(p.active, true)),
    with: withRelations,
  });
  return row ? toProduct(row) : null;
}

/** Same-category products first, then the rest of the catalogue. */
export async function getRelatedProducts(product, limit = 4) {
  return relatedTo(product.id, product.category.id, limit);
}

async function relatedTo(productId, categoryId, limit) {
  "use cache";
  cached();
  const rows = await db.query.products.findMany({
    where: (p) => and(ne(p.id, productId), eq(p.active, true)),
    orderBy: (p, { desc }) => [desc(sql`${p.categoryId} = ${categoryId}`), desc(p.createdAt)],
    limit,
    with: withRelations,
  });
  return rows.map(toProduct);
}

/** { slug, label, href } of the product's category. */
export function getCategory(product) {
  return product.category;
}

/* -------------------------------------------------------------------------- */

/** Props for <ProductCard> in listings. */
export function toCardProps(product) {
  return {
    href: product.href,
    name: product.name,
    price: product.price,
    compareAt: product.compareAt,
    badge: product.badge,
    colors: product.colors.length,
    image: product.images[0],
    soldOut: productStockState(product.sizes) === "out",
  };
}

/* -------------------------------------------------------------------------- */

// "Clothing" is a nav group, not a category row: it lists these categories together.
const CLOTHING = { slug: "clothing", label: "Clothing", members: ["coats", "shirts", "trousers", "knitwear", "tailoring"] };

/** Slugs of every listing page: each category plus the clothing group. */
export async function getCollectionSlugs() {
  "use cache";
  cached();
  const rows = await db.query.categories.findMany();
  return [...rows.map((c) => c.slug), CLOTHING.slug];
}

/**
 * A category listing, or null: { slug, label, href, products }. Products are active
 * and newest first. "clothing" combines several categories.
 */
export async function getCollection(slug) {
  "use cache";
  cached();
  let label;
  let categorySlugs;
  if (slug === CLOTHING.slug) {
    label = CLOTHING.label;
    categorySlugs = CLOTHING.members;
  } else {
    const category = await db.query.categories.findFirst({ where: (c, { eq }) => eq(c.slug, slug) });
    if (!category) return null;
    label = category.name;
    categorySlugs = [category.slug];
  }
  const rows = await db.query.products.findMany({
    where: (p, { and, eq, inArray }) =>
      and(
        eq(p.active, true),
        inArray(
          p.categoryId,
          db.select({ id: categories.id }).from(categories).where(inArray(categories.slug, categorySlugs)),
        ),
      ),
    orderBy: (p, { desc }) => [desc(p.createdAt), desc(p.id)],
    with: withRelations,
  });
  return { slug, label, href: `/shop/${slug}`, products: rows.map(toProduct) };
}

/* -------------------------------------------------------------------------- */

/**
 * Active products whose name, description or category matches `query`, newest
 * first. Backs the header search overlay via GET /api/search. Not cached: the query
 * is user input, so caching would key on arbitrary text.
 */
export async function searchProducts(query, limit = 48) {
  const term = query.trim().slice(0, 80);
  if (term.length < 2) return [];
  const pattern = `%${term.replace(/[\\%_]/g, "\\$&")}%`;
  const rows = await db.query.products.findMany({
    where: (p) =>
      and(
        eq(p.active, true),
        or(
          ilike(p.name, pattern),
          ilike(p.description, pattern),
          inArray(p.categoryId, db.select({ id: categories.id }).from(categories).where(ilike(categories.name, pattern))),
        ),
      ),
    orderBy: (p, { desc }) => [desc(p.createdAt), desc(p.id)],
    limit,
    with: withRelations,
  });
  return rows.map(toProduct);
}
