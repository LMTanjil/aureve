"use client";

// fetch() wrapper for calling your own API from Client Components.
// On a 401 it refreshes the session once (shared across concurrent calls) and retries.

let refreshPromise = null;

function refreshSession() {
  refreshPromise ??= fetch("/api/auth/refresh", { method: "POST" })
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
}

export async function apiFetch(input, init = {}) {
  const res = await fetch(input, init);
  const url = typeof input === "string" ? input : input.url;
  if (res.status !== 401 || url.includes("/api/auth/")) return res;

  if (!(await refreshSession())) {
    // Full navigation on purpose: this helper isn't a hook, and a hard reload clears client state.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
    return res;
  }
  return fetch(input, init);
}

/** JSON helper: apiJson('/api/things', { method: 'POST', body: {...} }) */
export async function apiJson(input, { body, headers, ...init } = {}) {
  const res = await apiFetch(input, {
    ...init,
    headers: { "Content-Type": "application/json", ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}
