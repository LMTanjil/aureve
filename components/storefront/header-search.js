"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { Media } from "@/components/media";
import { formatDiscount, formatPrice } from "@/lib/format";

const MIN_LENGTH = 2;
const DEBOUNCE_MS = 250;

/**
 * Header search: the icon expands into an input (leftward from the icon on
 * desktop, across the whole header row below 768px), with live results in a
 * dropdown under the header. The input stays mounted so width/opacity transition
 * both ways. Positioned against the header row, which must be `relative`.
 */
export function HeaderSearch() {
  const router = useRouter();
  const id = useId();
  const listId = `${id}-results`;
  const optionId = (i) => `${id}-option-${i}`;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(-1);
  // The last settled response, tagged with the term it answers.
  const [result, setResult] = useState({ term: "", products: [], failed: false });
  const root = useRef(null);
  const trigger = useRef(null);
  const input = useRef(null);

  const term = query.trim();
  const active = term.length >= MIN_LENGTH;
  const settled = active && result.term === term;
  const products = settled ? result.products : [];
  const showList = open && active;

  function close({ restoreFocus = true } = {}) {
    setOpen(false);
    setQuery("");
    setHighlight(-1);
    if (restoreFocus) trigger.current?.focus();
  }

  function go(product) {
    close({ restoreFocus: false });
    input.current?.blur();
    router.push(product.href);
  }

  // Focus the input once it is no longer inert.
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  // Clicking anywhere outside the search closes it.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!root.current?.contains(e.target)) {
        setOpen(false);
        setQuery("");
        setHighlight(-1);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Debounced fetch; the cleanup cancels the timer and any in-flight request.
  useEffect(() => {
    if (!open || !active) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: controller.signal });
        if (!res.ok) throw new Error("search failed");
        const { products } = await res.json();
        setResult({ term, products, failed: false });
      } catch (e) {
        if (e.name !== "AbortError") setResult({ term, products: [], failed: true });
      }
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, active, term]);

  function onKeyDown(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown" && products.length > 0) {
      e.preventDefault();
      setHighlight((h) => (h + 1) % products.length);
    } else if (e.key === "ArrowUp" && products.length > 0) {
      e.preventDefault();
      setHighlight((h) => (h <= 0 ? products.length - 1 : h - 1));
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    const product = products[highlight] ?? products[0];
    if (product) go(product);
  }

  const status = !active
    ? ""
    : !settled
      ? "Searching…"
      : result.failed
        ? "Search is unavailable right now. Please try again."
        : products.length === 0
          ? `No pieces found for “${term}”. Try a different word.`
          : `${products.length} ${products.length === 1 ? "result" : "results"} for “${term}”`;

  return (
    <div ref={root} className="md:relative">
      <button
        ref={trigger}
        type="button"
        className="btn btn-ghost btn-icon btn-sm"
        aria-label="Search"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <SearchIcon />
      </button>

      {/* The expanding field. Below md it spans the header row (covering the logo);
          from md it grows leftward from the icon, which it sits on top of. */}
      <form
        role="search"
        onSubmit={onSubmit}
        inert={!open}
        className={`absolute inset-y-0 right-gutter z-10 flex items-center gap-2 overflow-hidden bg-canvas transition-[width,opacity] duration-300 ease-soft md:inset-y-auto md:top-1/2 md:right-0 md:h-10 md:-translate-y-1/2 ${
          open
            ? "w-[calc(100%-var(--gutter)*2)] opacity-100 md:w-56 xl:w-80"
            : "pointer-events-none w-0 opacity-0"
        }`}
      >
        <SearchIcon aria-hidden="true" className="ml-1 size-4.5 shrink-0 text-ink-muted" />
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-label="Search products"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={highlight >= 0 && products[highlight] ? optionId(highlight) : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setHighlight(-1);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search products"
          autoComplete="off"
          className="min-w-0 flex-1 border-b border-line-strong bg-transparent py-1.5 outline-none placeholder:text-ink-subtle [&::-webkit-search-cancel-button]:hidden"
        />
        <button type="button" className="btn btn-ghost btn-icon btn-sm shrink-0" aria-label="Close search" onClick={() => close()}>
          <CloseIcon />
        </button>
      </form>

      {/* Results: under the header, full width below md, right-aligned with the field from md. */}
      {showList && (
        <div className="absolute inset-x-0 top-[calc(50%+var(--header-height)/2)] z-10 border-b border-line-soft bg-canvas transition-[opacity,translate] duration-200 ease-soft starting:-translate-y-1 starting:opacity-0 md:left-auto md:right-0 md:w-[26rem] md:border-x">
          <p role="status" className="type-caption px-gutter pt-4 text-ink-muted md:px-4">
            {status}
          </p>
          <ul id={listId} role="listbox" aria-label="Search results" className="max-h-[70vh] overflow-y-auto py-2">
            {products.map((p, i) => (
              <li key={p.slug} id={optionId(i)} role="option" aria-selected={i === highlight}>
                <Link
                  href={p.href}
                  tabIndex={-1}
                  onClick={() => close({ restoreFocus: false })}
                  onMouseEnter={() => setHighlight(i)}
                  className={`flex items-center gap-4 px-gutter py-2 transition-colors md:px-4 ${i === highlight ? "bg-surface" : ""}`}
                >
                  <Media
                    src={p.image}
                    alt=""
                    label="Front"
                    sizes="64px"
                    className={`aspect-portrait w-12 shrink-0 ${p.soldOut ? "opacity-60" : ""}`}
                  />
                  <span className="min-w-0">
                    {p.soldOut && <span className="badge block">Sold out</span>}
                    <span className="block truncate">{p.name}</span>
                    <span className="price flex flex-wrap gap-x-2">
                      {p.compareAt && (
                        <span className="price-was">
                          <span className="sr-only">Was </span>
                          {formatPrice(p.compareAt)}
                        </span>
                      )}
                      <span>
                        {p.compareAt && <span className="sr-only">now </span>}
                        {formatPrice(p.price)}
                      </span>
                      {p.compareAt && <span className="text-ink-muted">{formatDiscount(p.price, p.compareAt)}</span>}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
