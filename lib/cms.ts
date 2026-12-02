import { clientExperiences } from "@/content/clients";
import { events } from "@/content/events";
import { articles } from "@/content/journal";
import { partners, testimonials } from "@/content/people";
import { services } from "@/content/services";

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

export async function getTestimonials() {
  return testimonials;
}

/** Active collaborators in admin-defined order. */
export async function getPartners() {
  return partners.filter((p) => p.active).sort((a, b) => a.order - b.order);
}

/** Client brand experiences to publish: verified (and labelled samples). Pending entries are never returned. */
export async function getClientExperiences() {
  return clientExperiences.filter((c) => c.active && c.status !== "pending").sort((a, b) => a.order - b.order);
}
