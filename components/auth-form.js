"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const MODES = {
  login: {
    title: "Sign in",
    endpoint: "/api/auth/login",
    submit: "Sign in",
    alt: { text: "No account?", href: "/register", label: "Create one" },
  },
  register: {
    title: "Create account",
    endpoint: "/api/auth/register",
    submit: "Create account",
    alt: { text: "Already registered?", href: "/login", label: "Sign in" },
  },
};

function safeNext(value) {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/profile";
}

export function AuthForm({ mode }) {
  const config = MODES[mode];
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);
  const [fields, setFields] = useState({});

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setFields({});

    const res = await fetch(config.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
    }).catch(() => null);
    const data = await res?.json().catch(() => null);

    if (!res?.ok) {
      setError(data?.error ?? "Something went wrong. Please try again.");
      setFields(data?.fields ?? {});
      setPending(false);
      return;
    }

    router.replace(safeNext(searchParams.get("next")));
    router.refresh();
  }

  return (
    <div className="w-full">
      <h1 className="type-h3">{config.title}</h1>

      <form onSubmit={onSubmit} className="mt-8 space-y-6" noValidate>
        {mode === "register" && (
          <Field label="Name" name="name" autoComplete="name" errors={fields.name} />
        )}
        <Field label="Email" name="email" type="email" autoComplete="email" errors={fields.email} />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          errors={fields.password}
        />

        {error && (
          <p role="alert" className="border-l border-danger pl-3 text-danger">
            {error}
          </p>
        )}

        <button type="submit" disabled={pending} className="btn btn-primary btn-block">
          {pending ? "Please wait…" : config.submit}
        </button>
      </form>

      <p className="mt-8 text-ink-muted">
        {config.alt.text}{" "}
        <Link href={config.alt.href} className="link-underline text-ink">
          {config.alt.label}
        </Link>
      </p>
    </div>
  );
}

function Field({ label, name, errors, ...props }) {
  const errorId = `${name}-error`;
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <input
        name={name}
        required
        aria-invalid={errors ? true : undefined}
        aria-describedby={errors ? errorId : undefined}
        className="field"
        {...props}
      />
      {errors && (
        <span id={errorId} className="field-error">
          {errors[0]}
        </span>
      )}
    </label>
  );
}
