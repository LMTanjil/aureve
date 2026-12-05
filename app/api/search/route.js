import { NextResponse } from "next/server";
import { searchProducts, toCardProps } from "@/lib/storefront/catalog";

const LIMIT = 8;

// Public, read-only product search for the header overlay. Returns only what a result
// row needs. Not cached: the query is user input.
export async function GET(request) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const found = await searchProducts(q, LIMIT);
  const products = found.map((p) => {
    const card = toCardProps(p);
    return {
      slug: p.slug,
      name: card.name,
      price: card.price,
      compareAt: card.compareAt ?? null,
      image: card.image?.src ?? null,
      href: card.href,
      soldOut: card.soldOut,
    };
  });
  return NextResponse.json({ products }, { headers: { "Cache-Control": "no-store" } });
}
