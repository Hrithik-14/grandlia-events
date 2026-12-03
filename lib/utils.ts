import type { Metadata } from "next";
import type { Article, Media } from "@/content/types";
import { site } from "@/content/site";
import { metaDescription } from "./seo";

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

/** Intrinsic pixel width of a Media item (static import today, CMS-supplied width later). */
export const mediaWidth = (m: Media) => (typeof m.src === "object" ? m.src.width : (m.width ?? 0));

/** Too small to fill a full-bleed hero without visible upscaling; frame it instead. */
export const isLowRes = (m: Media) => mediaWidth(m) < 1400;

export const isLandscape = (m: Media) => (typeof m.src === "object" ? m.src.width > m.src.height : (m.width ?? 0) > (m.height ?? 0));

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** 74 → "1:14" */
export const formatDuration = (seconds: number) => {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export function readingMinutes(article: Article) {
  const words = article.body.reduce((n, b) => n + b.text.split(/\s+/).length, 0);
  return Math.max(1, Math.ceil(words / 220));
}

const shareImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Grandlia Events" };

/** Page metadata with canonical URL and Open Graph fields filled consistently. */
export function pageMeta({
  title,
  description,
  path,
  noIndex,
  ownImage,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  /** The route has its own opengraph-image file; config images would override it. */
  ownImage?: boolean;
}): Metadata {
  const images = ownImage ? {} : { images: [shareImage] };
  description = metaDescription(description);
  return {
    title,
    description,
    alternates: { canonical: path },
    // Default brand share image, unless the route renders its own (services, portfolio, journal).
    openGraph: { title: `${title} · ${site.name}`, description, url: path, siteName: site.name, type: "website", locale: "en_IN", ...images },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description, ...(ownImage ? {} : { images: [shareImage.url] }) },
    ...(noIndex && { robots: { index: false, follow: true } }),
  };
}

/** Serialises JSON-LD safely for a <script> tag. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
