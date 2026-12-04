import { media as m } from "./media";
import type { ClientExperience } from "./types";

/*
 * Selected clients & brand experiences: companies Grandlia has organised events for.
 *
 * Add a real client only once Grandlia confirms the relationship and the brand approves publication:
 * set status "verified" and supply the logo (only with the brand's permission), event photography and portfolio entry.
 * Until then use status "pending" (stored, never shown).
 * Verified entries appear on the home page and the Testimonials page (there is no separate Clients page).
 *
 * INTERNAL PREVIEW ONLY: the SAMPLE entries below use real Indian and Kerala brand names as layout placeholders.
 * Grandlia has NOT confirmed events with any of these brands. getClientBrands returns them only under `next dev`
 * (internalPreview in lib/cms.ts); a production build never shows them, and they carry no logos.
 * The event titles, categories and photographs are placeholders too (illustrative stock, linked to sample portfolio entries).
 * TODO(client): confirm real clients (e.g. MILMA) and replace these entries with verified ones.
 */
const sample = { location: "Sample location", active: true, status: "sample" } as const;

export const clientExperiences: ClientExperience[] = [
  { ...sample, id: "sample-nesto", order: 1, brand: "Nesto", eventTitle: "Store Opening", service: "product-launches", cover: m.specialLightTunnel, portfolio: "milestone-handover" },
  { ...sample, id: "sample-milma", order: 2, brand: "Milma", eventTitle: "Dealers’ Meet", service: "corporate-events", cover: m.corporateAuditorium, portfolio: "a-gala-evening" },
  { ...sample, id: "sample-lakshya", order: 3, brand: "Lakshya", eventTitle: "Achievers’ Day", service: "corporate-events", cover: m.corporateConference, portfolio: "a-gala-evening" },
  { ...sample, id: "sample-kalyan", order: 4, brand: "Kalyan Jewellers", eventTitle: "Showroom Launch", service: "product-launches", cover: m.launchHaze, portfolio: "milestone-handover" },
  { ...sample, id: "sample-malabar", order: 5, brand: "Malabar Gold & Diamonds", eventTitle: "Collection Preview Evening", service: "product-launches", cover: m.privateCandelabra, portfolio: "milestone-handover" },
  { ...sample, id: "sample-lulu", order: 6, brand: "LuLu Mall", eventTitle: "Festive Music Night", service: "entertainment-events", cover: m.entertainmentConcert, portfolio: "a-night-of-live-music" },
  { ...sample, id: "sample-federal", order: 7, brand: "Federal Bank", eventTitle: "Annual Awards Gala", service: "corporate-events", cover: m.corporateBallroom, portfolio: "a-gala-evening" },
  { ...sample, id: "sample-popular", order: 8, brand: "Popular Hyundai", eventTitle: "Car Unveiling", service: "product-launches", cover: m.launchSpotlight, portfolio: "milestone-handover" },
  { ...sample, id: "sample-joyalukkas", order: 9, brand: "Joyalukkas", eventTitle: "Brand Celebration Night", service: "entertainment-events", cover: m.entertainmentStageLights, portfolio: "a-night-of-live-music" },
  { ...sample, id: "sample-muthoot", order: 10, brand: "Muthoot Finance", eventTitle: "Partner Reception", service: "corporate-events", cover: m.corporateDinner, portfolio: "a-gala-evening" },
  { ...sample, id: "sample-seematti", order: 11, brand: "Seematti", eventTitle: "Bridal Collection Showcase", service: "special-experiences", cover: m.engagementStage, portfolio: "milestone-handover" },
  { ...sample, id: "sample-eastern", order: 12, brand: "Eastern Condiments", eventTitle: "Team Celebration Night", service: "dj-nights", cover: m.djLights, portfolio: "after-dark" },
];
