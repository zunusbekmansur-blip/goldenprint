import type { NextConfig } from "next";

// Статический экспорт: сайт собирается в папку `out` и работает
// на любом бесплатном хостинге (Netlify, GitHub Pages, Vercel).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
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
