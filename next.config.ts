import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "[::1]"],
  async redirects() {
    return [{ source: "/concept", destination: "/", permanent: false }];
  },
  images: {
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/images/character/**", search: "?v=2" },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        // Hero uses global class names; scoped modules retain native CSS exports.
        condition: { any: [{ not: { path: /\.module\.css$/ } }, { path: /hero-cosmos\.module\.css$/ }] },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
