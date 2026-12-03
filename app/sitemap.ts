import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getArticles, getEvents, getRentalItems, getServices, getTestimonials } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, articles, services, testimonials, rentals] = await Promise.all([getEvents(), getArticles(), getServices(), getTestimonials(), getRentalItems()]);
  // /privacy and /terms join once Grandlia approves them (they are noindex drafts); /testimonials once a verified review exists;
  // /rentals once a real (non-illustrative) rental piece exists.
  const pages = [
    "", "/about", "/services", "/portfolio", "/journal", "/contact",
    ...(testimonials.some((t) => !t.demo) ? ["/testimonials"] : []),
    ...(rentals.some((r) => !r.sample) ? ["/rentals"] : []),
  ];

  // Sample (placeholder) entries are noindex and left out until real content replaces them.
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "monthly" as const, priority: path ? 0.8 : 1 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, priority: 0.8 })),
    ...events.filter((e) => !e.sample).map((e) => ({ url: `${site.url}/portfolio/${e.slug}`, priority: 0.7 })),
    ...articles.filter((a) => !a.sample).map((a) => ({ url: `${site.url}/journal/${a.slug}`, lastModified: a.publishedAt, priority: 0.6 })),
  ];
}
