import { media as m } from "./media";
import type { Partner, PartnerGroup, Testimonial } from "./types";

/*
 * DEMO CONTENT. These reviews are written to demonstrate the design only.
 * They are labelled "Sample review" on the site and must be replaced with
 * verified client testimonials (with permission) before launch.
 */
export const testimonials: Testimonial[] = [
  {
    id: "demo-1",
    quote:
      "From the first meeting they understood exactly what our families wanted. On the day we did not have to think about a single thing, and every guest still talks about the stage.",
    name: "Sample client",
    context: "Luxury Wedding",
    demo: true,
  },
  {
    id: "demo-2",
    quote: "Our daughter's first birthday felt like stepping into a storybook. Calm, beautifully organised and full of joy.",
    name: "Sample client",
    context: "Birthday Celebration",
    demo: true,
  },
  {
    id: "demo-3",
    quote: "The launch ran to the second. The reveal was exactly the moment we had imagined, and the photographs did the rest.",
    name: "Sample client",
    context: "Product Launch",
    demo: true,
  },
  /*
   * LAYOUT PREVIEW ONLY (never in a production build, see getTestimonials): no client video testimonial exists yet.
   * The footage is the illustrative CC0 fireworks film, not a client and not a Grandlia event.
   */
  {
    id: "preview-video",
    quote: "Layout preview: a client's filmed testimonial appears here, with their approval.",
    name: "Sample client",
    context: "Video testimonial",
    video: { src: "/media/illustrative/video/underwater-fireworks.mp4", poster: m.fireworksFilmPoster, title: "Video testimonial layout preview", duration: 24.4 },
    demo: true,
  },
];

/* Collaborators only. Clients (brands Grandlia has served) live in content/clients.ts. */
export const partnerGroups: { id: PartnerGroup; title: string; description: string }[] = [
  { id: "event", title: "Event Partners", description: "Artists, designers, media and production specialists we create alongside." },
  { id: "venue", title: "Venue Partners", description: "Palaces, estates, resorts and halls that host our celebrations." },
];

/*
 * SAMPLE ENTRIES: generic stand-in marks, no real business relationship implied.
 * The admin dashboard will add, edit, remove and re-order entries (order / active).
 */
const names: Record<PartnerGroup, string[]> = {
  event: ["Media Partner", "Décor Studio", "Production"],
  venue: ["Heritage Venue", "Resort", "Estate"],
};

export const partners: Partner[] = (Object.keys(names) as PartnerGroup[]).flatMap((group) =>
  names[group].map((name, i) => ({ id: `${group}-${i + 1}`, name, group, order: i + 1, active: true, sample: true })),
);
