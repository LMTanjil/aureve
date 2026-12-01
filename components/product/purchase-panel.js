"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { BagIcon } from "@/components/icons";
import { StockStatus } from "@/components/product/stock-status";
import { productStockState, stockLabel, stockState } from "@/lib/storefront/stock";

// TODO: there is no bag yet. Replace with a call to the cart API once it exists.
async function addToBag() {
  return { ok: true };
}

/** Colour and size selection, stock state and add to bag. */
export function PurchasePanel({ name, colors, sizes }) {
  const uid = useId();
  const singleSize = sizes.length === 1;
  const overall = productStockState(sizes);

  const [color, setColor] = useState(colors[0]?.name);
  // A one-size product in stock needs no choice.
  const [size, setSize] = useState(singleSize && sizes[0].stock > 0 ? sizes[0].label : null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | pending | added | failed

  const selected = sizes.find((s) => s.label === size);
  const state = selected ? stockState(selected.stock) : overall;
  const label = selected
    ? stockLabel(state, { quantity: selected.stock, size: selected.label })
    : stockLabel(overall);

  async function onSubmit(e) {
    e.preventDefault();
    if (!size) {
      setError("Select a size");
      return;
    }
    setStatus("pending");
    const res = await addToBag({ color, size }).catch(() => ({ ok: false }));
    setStatus(res.ok ? "added" : "failed");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {colors.length > 0 && (
        <fieldset>
          <legend className="field-label">
            Colour: <span className="text-ink">{color}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {colors.map((c) => (
              <label key={c.name} className="relative cursor-pointer" title={c.name}>
                <input
                  type="radio"
                  name={`${uid}-color`}
                  value={c.name}
                  checked={color === c.name}
                  onChange={() => {
                    setColor(c.name);
                    setStatus("idle");
                  }}
                  className="peer sr-only"
                />
                <span className="sr-only">{c.name}</span>
                <span
                  aria-hidden="true"
                  className="block size-7 border border-line ring-offset-2 ring-offset-canvas transition-shadow peer-checked:ring-1 peer-checked:ring-ink peer-focus-visible:outline peer-focus-visible:outline-offset-4"
                  style={{ backgroundColor: c.swatch }}
                />
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {!singleSize && (
        <fieldset aria-describedby={error ? `${uid}-error` : undefined}>
          <legend className="field-label flex w-full items-baseline justify-between">
            Size
            <Link href="/help/size-guide" className="link-underline type-caption text-ink">
              Size guide
            </Link>
          </legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => {
              const out = s.stock <= 0;
              return (
                <label
                  key={s.label}
                  className={`chip min-w-12 justify-center has-checked:border-line-strong has-checked:bg-ink has-checked:text-canvas has-focus-visible:outline has-focus-visible:outline-offset-2 ${
                    out ? "cursor-not-allowed text-ink-subtle line-through hover:border-transparent" : "cursor-pointer"
                  }`}
                >
                  <input
                    type="radio"
                    name={`${uid}-size`}
                    value={s.label}
                    disabled={out}
                    checked={size === s.label}
                    onChange={() => {
                      setSize(s.label);
                      setError("");
                      setStatus("idle");
                    }}
                    className="sr-only"
                  />
                  {s.label}
                  {out && <span className="sr-only"> (out of stock)</span>}
                </label>
              );
            })}
          </div>
          {error && (
            <span id={`${uid}-error`} role="alert" className="field-error">
              {error}
            </span>
          )}
        </fieldset>
      )}

      <StockStatus state={state} label={label} />

      <div className="space-y-3">
        <button
          type="submit"
          className="btn btn-primary btn-lg btn-block"
          disabled={overall === "out" || state === "out" || status === "pending"}
        >
          {overall === "out" ? (
            "Out of stock"
          ) : (
            <>
              <BagIcon /> {status === "pending" ? "Adding…" : "Add to bag"}
            </>
          )}
        </button>

        <p role="status" className="type-caption min-h-[1.125rem] text-ink-muted">
          {status === "added" && (
            <>
              Added to your bag: {name}, {color}
              {!singleSize && `, ${size}`}.{" "}
              <Link href="/bag" className="link-underline text-ink">
                View bag
              </Link>
            </>
          )}
          {status === "failed" && <span className="text-danger">Couldn&rsquo;t add to your bag. Please try again.</span>}
        </p>
      </div>
    </form>
  );
}
