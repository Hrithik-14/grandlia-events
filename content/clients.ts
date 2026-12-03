import { media as m } from "./media";
import type { ClientExperience } from "./types";

/*
 * Selected clients & brand experiences: companies Grandlia has organised events for.
 *
 * Add a real client only once Grandlia confirms the relationship and the brand approves publication:
 * set status "verified" and supply the logo, event photography and portfolio entry.
 * Until then use status "pending" (stored, never shown).
 * Verified entries appear in a "Selected Clients" section on the home page (there is no separate Clients page).
 *
 * TODO(client): replace the SAMPLE entries below (kept as a template, never shown) with verified clients.
 */
const sample = { brand: "Client brand", location: "Sample location", active: true, status: "sample" } as const;

export const clientExperiences: ClientExperience[] = [
  { ...sample, id: "sample-gala", order: 1, eventTitle: "Annual Gala Evening", service: "corporate-events", cover: m.corporateGala, portfolio: "a-gala-evening" },
  { ...sample, id: "sample-handover", order: 2, eventTitle: "Milestone Handover", service: "special-experiences", cover: m.specialSparklers, portfolio: "milestone-handover" },
  { ...sample, id: "sample-after-party", order: 3, eventTitle: "Brand After-Party", service: "dj-nights", cover: m.djDancefloor, portfolio: "after-dark" },
  { ...sample, id: "sample-conference", order: 4, eventTitle: "Partner Conference", service: "corporate-events", cover: m.corporateAuditorium },
];
