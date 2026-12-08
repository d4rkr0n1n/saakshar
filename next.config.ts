import type { NextConfig } from "next";

// The site is a static export served by GitHub Pages from a sub-path (/saakshar).
// The deploy workflow sets PAGES_BASE_PATH; locally it is empty, so the site runs at /.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // GitHub Pages has no image optimisation server.
  images: { unoptimized: true },
  // cacheComponents and partialPrefetching are not supported with output: "export".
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
