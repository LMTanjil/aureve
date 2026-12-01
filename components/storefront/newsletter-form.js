"use client";

import Link from "next/link";
import { useState } from "react";

// TODO: not connected to a backend yet. Point `subscribe` at a route handler
// (e.g. POST /api/newsletter) once there is somewhere to store sign-ups.
async function subscribe() {
  return { ok: true };
}

export function NewsletterForm() {
  const [status, setStatus] = useState("idle"); // idle | pending | done | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email")?.toString().trim() ?? "";
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }
    setError("");
    setStatus("pending");
    const res = await subscribe(email).catch(() => ({ ok: false }));
    setStatus(res.ok ? "done" : "error");
  }

  if (status === "done") {
    return (
      <p role="status" className="type-body-lg">
        Thank you. You&rsquo;ll hear from us soon.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-form">
      <label htmlFor="newsletter-email" className="field-label">
        Email
      </label>
      <div className="flex">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          className="field border-r-0"
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? "newsletter-error" : undefined}
        />
        <button type="submit" className="btn btn-primary shrink-0 px-6" disabled={status === "pending"}>
          {status === "pending" ? "Joining…" : "Subscribe"}
        </button>
      </div>
      {error && (
        <span id="newsletter-error" className="field-error">
          {error}
        </span>
      )}
      {status === "error" && (
        <span role="alert" className="field-error">
          Something went wrong. Please try again.
        </span>
      )}
      <p className="type-micro mt-3 text-ink-muted">
        By subscribing you agree to our{" "}
        <Link href="/legal/privacy" className="link-underline">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
