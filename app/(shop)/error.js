"use client";

import Link from "next/link";
import { useEffect, useRef, useTransition } from "react";

/**
 * Storefront error boundary. Catches render errors in any (shop) page, such as a
 * database outage, and shows this inside the header and footer instead of the raw
 * error. `retry` re-fetches and re-renders the segment (Next 16). Server error
 * messages are redacted in production; `digest` matches the server log entry.
 */
export default function StorefrontError({ error, retry }) {
  const heading = useRef(null);
  const [pending, startTransition] = useTransition();
  const digest = error instanceof Error ? error.digest : undefined;

  useEffect(() => {
    console.error(error);
  }, [error]);

  // Move focus here so keyboard and screen-reader users learn the page failed.
  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <section aria-labelledby="error-title" className="container-narrow py-section text-center">
      <p className="type-eyebrow text-ink-muted">Error</p>
      <h1 id="error-title" ref={heading} tabIndex={-1} className="type-h1 mt-1 outline-none">
        Something went wrong
      </h1>
      <p className="type-body-lg mx-auto mt-4 max-w-md text-ink-muted">
        We couldn&rsquo;t load this page. This is usually temporary, so please try again in a moment.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 md:flex-row">
        <button
          type="button"
          className="btn btn-primary"
          disabled={pending}
          onClick={() => startTransition(() => retry())}
        >
          {pending ? "Trying again…" : "Try again"}
        </button>
        <Link href="/" className="btn btn-secondary">
          Back to home
        </Link>
      </div>

      <p className="type-caption mt-8 text-ink-muted">
        Still not working?{" "}
        <Link href="/help/contact" className="link-underline text-ink">
          Contact us
        </Link>
        {digest && (
          <>
            {" "}
            and quote reference <span className="text-ink">{digest}</span>
          </>
        )}
        .
      </p>
    </section>
  );
}
