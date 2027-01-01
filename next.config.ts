import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/clockwage/privacy", destination: "/clockwage/privacy.html" },
      { source: "/clockwage/support", destination: "/clockwage/support.html" },
    ];
  },
  /* config options here */
  images: {
    formats: ["image/webp"],
    qualities: [75, 90],
    imageSizes: [16, 32, 48, 64, 96, 128, 140, 256, 320, 384, 480, 640, 768, 828, 1080, 1600],
  },
  cacheComponents: true,
  partialPrefetching: true,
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
