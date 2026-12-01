// Stock rules, shared by server pages and client components (no catalogue data here).

export const LOW_STOCK_THRESHOLD = 3;

/** "in" | "low" | "out" for a single quantity, e.g. one size. */
export function stockState(quantity) {
  if (quantity <= 0) return "out";
  if (quantity <= LOW_STOCK_THRESHOLD) return "low";
  return "in";
}

/** Whole product: out when nothing is left; low when every size still in stock is low. */
export function productStockState(sizes) {
  const available = sizes.filter((s) => s.stock > 0);
  if (available.length === 0) return "out";
  return available.every((s) => stockState(s.stock) === "low") ? "low" : "in";
}

/** Customer-facing wording. `size` is the selected size, if any. */
export function stockLabel(state, { quantity, size } = {}) {
  const suffix = size && size !== "One size" ? ` in ${size}` : "";
  if (state === "out") return `Out of stock${suffix}`;
  if (state === "low") return quantity ? `Low stock: only ${quantity} left${suffix}` : "Low stock";
  return `In stock${suffix}`;
}
