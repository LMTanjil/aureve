/**
 * An Unsplash photo by id ("1619603364904-c0498317e145" from
 * images.unsplash.com/photo-<id>). The query asks Unsplash's CDN for a source
 * capped at 2400px, which next/image then resizes per device; it must match
 * `images.remotePatterns` in next.config.mjs exactly.
 */
export const unsplash = (id) => `https://images.unsplash.com/photo-${id}?fm=jpg&fit=max&w=2400&q=80`;
