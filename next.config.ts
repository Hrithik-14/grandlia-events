import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF first (smaller at equal quality), WebP fallback for older browsers.
    formats: ["image/avif", "image/webp"],
    // 75 for licensed stock under overlays; 90 only for Grandlia's small 480×640 originals.
    qualities: [75, 90],
    // Sources top out at 2048px, so 3840 only duplicated 2048; 1200 serves 3× phones (390px × 3),
    // 1440 the most common laptop width. Fewer widths also means shorter srcset markup and fewer encodes.
    deviceSizes: [640, 828, 1080, 1200, 1440, 1920, 2048],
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
