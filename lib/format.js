const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Whole-dollar price, e.g. 1450 → "$1,450". */
export function formatPrice(amount) {
  return usd.format(amount);
}

/** Rounded discount label, e.g. (372, 620) → "-40%". */
export function formatDiscount(price, compareAt) {
  return `-${Math.round((1 - price / compareAt) * 100)}%`;
}
