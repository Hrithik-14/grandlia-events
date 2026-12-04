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
   * LAYOUT PREVIEWS ONLY (never in a production build, see getTestimonials): no client video testimonial exists yet.
   * Name, designation and brand are field labels, not people; the footage is the illustrative CC0 fireworks film
   * (three frames of it as posters), not a client and not a Grandlia event. A real entry takes an MP4 path/URL or a
   * YouTube/Vimeo link as `video.src` (lib/video.ts).
   */
  ...[
    { context: "Luxury Wedding", poster: m.fireworksFilmPoster },
    { context: "Brand Launch", poster: m.fireworksFilmPoster2 },
    { context: "Corporate Gala", poster: m.fireworksFilmPoster3 },
  ].map(({ context, poster }, i) => ({
    id: `preview-video-${i + 1}`,
    quote: "Layout preview: a short description of the client’s film, approved by the client, appears here.",
    name: "Client name",
    role: "Designation",
    context,
    event: "Brand or event name",
    video: { src: "/media/illustrative/video/underwater-fireworks.mp4", poster, title: `${context} · video testimonial layout preview`, duration: 24.4 },
    demo: true,
  })),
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
