import type { NextConfig } from "next";

if (!process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "⚠ NEXT_PUBLIC_SITE_URL is not set: canonical/Open Graph URLs and the sitemap use http://localhost:3000, and robots.txt blocks all crawling. Set it before a production deploy.",
  );
} else if (process.env.ALLOW_INDEXING !== "true") {
  console.warn("⚠ ALLOW_INDEXING is not 'true': robots.txt blocks all crawling (staging). Set it only for the approved production domain.");
}

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // The separate enquiry page was folded into Contact. Old links land there, ?service= preselection included.
      { source: "/enquire", destination: "/contact", permanent: true },
      // The Grandlia logo unveiling now lives only on the About page: its former portfolio entry and journal article point there.
      { source: "/portfolio/grandlia-unveiling", destination: "/about#unveiling", permanent: true },
      { source: "/journal/the-art-of-the-unveiling", destination: "/journal", permanent: true },
    ];
  },
  images: {
    // AVIF first (smaller at equal quality), WebP fallback for older browsers.
    formats: ["image/avif", "image/webp"],
    // 60 for full-bleed photographs under heavy dark overlays (no visible difference, roughly a third fewer bytes);
    // 75 for other stock imagery; 90 only for Grandlia's small 480×640 originals.
    qualities: [60, 75, 90],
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
