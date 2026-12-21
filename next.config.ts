import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/fr", destination: "/", permanent: true },
      { source: "/fr/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/fr" },
      {
        source: "/:path((?!(?:en|ru|uk|fr|_next)(?:/|$)).*)",
        destination: "/fr/:path",
      },
    ];
  },
};

export default nextConfig;
