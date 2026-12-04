import { media } from "./media";
import type { RentalCategory, RentalItem } from "./types";

/*
 * Grandlia Rentals catalogue.
 * The categories are the initial product families Grandlia named, not confirmed inventory. Every item below is an
 * illustrative example (sample: true) pictured with licensed stock photography: it shows the kind of piece in each
 * family, never a product Grandlia is confirmed to stock. No prices, quantities, specifications or availability are stated.
 * TODO(client): confirm the categories; supply real inventory with Grandlia's own photographs; confirm rental terms,
 * delivery and installation scope, the service area, the rentals contact number, and the registered business name.
 */

export const rentalCategories: RentalCategory[] = [
  {
    slug: "wedding-stages",
    title: "Wedding Stages",
    description: "Stage structures for the ceremony and reception, from floral frames to carved heritage panels.",
    image: media.weddingFloralArch,
  },
  {
    slug: "event-furniture",
    title: "Event Furniture",
    description: "Tables, seating and lounge pieces for dinners, galas and receptions.",
    image: media.destinationVines,
  },
  {
    slug: "wedding-furniture",
    title: "Wedding Furniture",
    description: "Couple seating, stage sofas and ceremony pieces for the wedding day.",
    image: media.engagementStage,
  },
  {
    slug: "decorative-elements",
    title: "Decorative Elements",
    description: "Wedding and event decoration: candelabras, centrepieces, materials and the details that complete a setting.",
    image: media.privateCandelabra,
  },
  {
    slug: "backdrops-structures",
    title: "Backdrops & Structures",
    description: "Mandaps, arches, frames and backdrops that give a space its focal point.",
    image: media.destinationGarden,
  },
  {
    slug: "stage-event-setups",
    title: "Stage & Event Setups",
    description: "Staging and settings for presentations, performances and programmes.",
    image: media.corporateAuditorium,
  },
  {
    slug: "lighting-ambience",
    title: "Lighting & Ambience",
    description: "Fairy lights, canopies and warm decorative lighting that set the mood after dark.",
    image: media.ctaBackdrop,
  },
  {
    slug: "special-installations",
    title: "Special Event Installations",
    description: "Entrances, light tunnels and statement pieces for the moments guests remember.",
    image: media.specialLightTunnel,
  },
];

/**
 * Illustrative examples, each with its own photograph (none repeats a category image). Only photographs at least
 * 1536px wide are used, so no card is shown above the source's resolution; Event Furniture has no example yet
 * because the licensed library has no other furniture photograph that large.
 */
export const rentalItems: RentalItem[] = [
  {
    slug: "draped-mandap-stage",
    name: "Draped Mandap Stage",
    category: "wedding-stages",
    description: "A ceremonial mandap dressed in pink and saffron fabric, open on every side.",
    image: media.haldiMandap,
    sample: true,
  },
  {
    slug: "velvet-stage-sofa",
    name: "Velvet Stage Sofa",
    category: "wedding-furniture",
    description: "A tufted velvet sofa set before a floral wall, for the couple and their portraits.",
    image: media.engagementFloralWall,
    sample: true,
  },
  {
    slug: "glass-tealights",
    name: "Glass Tealights",
    category: "decorative-elements",
    description: "Glass tealight holders for a low, warm glow along tables, stairs and entrances.",
    image: media.privateCandlelight,
    sample: true,
  },
  {
    slug: "balloon-clusters",
    name: "Pearl & Gold Balloon Clusters",
    category: "decorative-elements",
    description: "Pearl-white and gold balloons gathered into clusters for birthdays and celebrations.",
    image: media.birthdayGold,
    sample: true,
  },
  {
    slug: "fabric-canopy",
    name: "Fabric Canopy",
    category: "backdrops-structures",
    description: "A canopy of saffron, yellow and red fabric that turns an open lawn into a ceremony space.",
    image: media.haldiCanopy,
    sample: true,
  },
  {
    slug: "performance-stage-lighting",
    name: "Performance Stage Setting",
    category: "stage-event-setups",
    description: "A stage for live music, framed by warm lamps around the performers.",
    image: media.entertainmentStageLights,
    sample: true,
  },
  {
    slug: "garden-string-lights",
    name: "Garden String Lights",
    category: "lighting-ambience",
    description: "Warm string lights woven through garden trees for an evening celebration.",
    image: media.weddingGardenNight,
    sample: true,
  },
  {
    slug: "spark-fountain",
    name: "Spark Fountain Moment",
    category: "special-installations",
    description: "A fountain of sparks rising into the night, for an entrance or a first dance.",
    image: media.specialFountains,
    sample: true,
  },
];
