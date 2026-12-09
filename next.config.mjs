/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Unsplash photos, only at the one pre-sized source query that lib/storefront/content.js
    // generates, so the optimizer can't be used to fetch arbitrary URLs.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-*",
        search: "?fm=jpg&fit=max&w=2400&q=80",
      },
    ],
  },
  async redirects() {
    // The account page moved to /profile.
    return [{ source: "/dashboard", destination: "/profile", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
