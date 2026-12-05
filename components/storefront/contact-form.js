"use client";

import { useState } from "react";

// TODO: not connected to a backend yet. Point `send` at a route handler
// (e.g. POST /api/contact) that emails Client Care or opens a ticket.
async function send() {
  return { ok: true };
}

const MAX_MESSAGE = 2000;

function validate({ name, email, topic, message }) {
  const errors = {};
  if (!name) errors.name = "Enter your name";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid email address";
  if (!topic) errors.topic = "Choose a topic";
  if (message.length < 10) errors.message = "Tell us a little more (at least 10 characters)";
  return errors;
}

export function ContactForm({ topics }) {
  const [status, setStatus] = useState("idle"); // idle | pending | done | error
  const [errors, setErrors] = useState({});
  const [length, setLength] = useState(0);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(
      [...new FormData(form)].map(([k, v]) => [k, v.toString().trim()]),
    );
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.elements.namedItem(first)?.focus();
      return;
    }
    setStatus("pending");
    const res = await send(data).catch(() => ({ ok: false }));
    setStatus(res.ok ? "done" : "error");
  }

  if (status === "done") {
    return (
      <div role="status" className="border-t border-line-strong pt-6">
        <h2 className="type-h3">Thank you</h2>
        <p className="type-body-lg mt-3 text-ink-muted">
          Your message is on its way. A member of Client Care will reply by email within one business day.
        </p>
        <button type="button" className="btn btn-secondary mt-8" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="field-label">Topic</span>
          <select
            name="topic"
            defaultValue=""
            className="field"
            aria-invalid={errors.topic ? true : undefined}
            aria-describedby={errors.topic ? "topic-error" : undefined}
          >
            <option value="" disabled>
              Select a topic
            </option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {errors.topic && (
            <span id="topic-error" className="field-error">
              {errors.topic}
            </span>
          )}
        </label>
        <Field label="Order number (optional)" name="order" placeholder="e.g. AU-100245" required={false} />
      </div>

      <label className="block">
        <span className="field-label">Message</span>
        <textarea
          name="message"
          rows={6}
          maxLength={MAX_MESSAGE}
          onChange={(e) => setLength(e.target.value.length)}
          className="field h-auto resize-y py-3"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={`message-count${errors.message ? " message-error" : ""}`}
        />
        <span className="mt-1.5 flex justify-between gap-4">
          {errors.message ? (
            <span id="message-error" className="field-error mt-0">
              {errors.message}
            </span>
          ) : (
            <span />
          )}
          <span id="message-count" className="type-micro text-ink-subtle tabular-nums">
            {length}/{MAX_MESSAGE}
          </span>
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="border-l border-danger pl-3 text-danger">
          Something went wrong. Please try again, or email us directly.
        </p>
      )}

      <button type="submit" className="btn btn-primary w-full md:w-auto md:px-12" disabled={status === "pending"}>
        {status === "pending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({ label, name, error, required = true, ...props }) {
  const errorId = `${name}-error`;
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <input
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="field"
        {...props}
      />
      {error && (
        <span id={errorId} className="field-error">
          {error}
        </span>
      )}
    </label>
  );
}
