// The single check for `?next=` redirect targets. No imports, so it is safe in
// client components, route handlers and proxy.js alike.

const BASE = "http://n.invalid";

/**
 * Return `value` if it is a same-site relative path, otherwise `fallback`.
 * Rejects protocol-relative ("//x"), backslash ("/\x"), absolute ("https://x"),
 * scheme ("javascript:") and encoded-slash ("/%2F%2Fx", "/%5Cx") targets, plus
 * control characters, which URL parsers strip (so "/\t/x" would become "//x").
 */
export function safeNextPath(value, fallback = "/profile") {
  if (typeof value !== "string" || value.length > 2048) return fallback;
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  // `%(25)*` also catches double-encoded forms such as "%252F".
  if (/[\\\u0000-\u001f\u007f]|%(25)*(2f|5c)/i.test(value)) return fallback;
  try {
    if (new URL(value, BASE).origin !== BASE) return fallback;
  } catch {
    return fallback;
  }
  return value;
}
