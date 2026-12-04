import { clientExperiences } from "@/content/clients";
import { events } from "@/content/events";
import { articles } from "@/content/journal";
import { partners, testimonials } from "@/content/people";
import { rentalCategories, rentalItems } from "@/content/rentals";
import { services } from "@/content/services";
import { nav } from "@/content/site";

/**
 * True only under `next dev`. Sections still waiting for verified content (client brands, video testimonials) then show
 * clearly labelled sample entries so their layout can be reviewed; production builds never include them.
 */
export const internalPreview = process.env.NODE_ENV === "development";

/*
 * Single data seam for the future Admin Dashboard / backend API.
 * Today these read local content files; later, swap each body for a fetch()
 * (with "use cache" + cacheTag) and every page keeps working unchanged.
 */

export async function getServices() {
  return services;
}

export async function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export async function getEvents() {
  return events;
}

export async function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

export async function getArticles() {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

/** Sample written reviews are published (labelled) for the trial; a sample video testimonial is a development-only layout preview. */
export async function getTestimonials() {
  return testimonials.filter((t) => !(t.demo && t.video) || internalPreview);
}

/** Active collaborators in admin-defined order. */
export async function getPartners() {
  return partners.filter((p) => p.active).sort((a, b) => a.order - b.order);
}

/** Client brand experiences to publish: verified only (confirmed by Grandlia, approved by the brand). Pending and sample entries are never returned. */
export async function getClientExperiences() {
  return clientExperiences.filter((c) => c.active && c.status === "verified").sort((a, b) => a.order - b.order);
}

/** Client brand showcase: verified brands; under `next dev` only, sample entries stand in while none are verified. */
export async function getClientBrands() {
  const verified = await getClientExperiences();
  if (verified.length > 0 || !internalPreview) return verified;
  return clientExperiences.filter((c) => c.status === "sample").sort((a, b) => a.order - b.order);
}

/**
 * Navigation for the header, mobile menu and footer. Testimonials and the Journal appear only once they hold genuine
 * content (a testimonial or article not marked as a sample); their routes stay live either way.
 */
export async function getNav() {
  const [reviews, stories] = await Promise.all([getTestimonials(), getArticles()]);
  const hasRealContent: Record<string, boolean> = {
    "/testimonials": reviews.some((t) => !t.demo),
    "/journal": stories.some((a) => !a.sample),
  };
  return nav.filter((item) => hasRealContent[item.href] ?? true);
}

/** Grandlia Rentals product families, in display order. */
export async function getRentalCategories() {
  return rentalCategories;
}

/** The rental collection. Every entry is an illustrative example (sample: true) until Grandlia supplies real inventory. */
export async function getRentalItems() {
  return rentalItems;
}
