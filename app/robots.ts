import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  // Staging-safe default: nothing is crawlable until the production domain is configured AND indexing is approved
  // explicitly, so a staging deploy can set its own URL (working link previews) without being indexed.
  if (!process.env.NEXT_PUBLIC_SITE_URL || process.env.ALLOW_INDEXING !== "true") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
