import { media as m } from "./media";
import type { EventGroup, Service } from "./types";

/* Proposed service categories and copy — for client review and easy editing. Imagery is illustrative. Ordered by family (see eventGroups). */
export const services: Service[] = [
  {
    slug: "luxury-weddings",
    title: "Luxury Weddings",
    tagline: "The day, composed in every detail.",
    description:
      "From the first walk-through to the final farewell, we design and direct weddings with the gravity they deserve: floral architecture and light, hospitality that anticipates, and a programme that flows so naturally your guests never notice the hundreds of decisions behind it.",
    highlights: ["Concept, theme and décor design", "Stage, mandap and floral architecture", "Guest hospitality and VIP care", "Run-of-show direction on the day"],
    moments: [
      { title: "The stage", text: "A setting designed around the couple, scaled to the venue and lit for both the room and the camera." },
      { title: "The welcome", text: "Arrival experiences that set the tone from the gate: scent, music, light and a warm, unhurried greeting." },
      { title: "The flow", text: "A ceremony and reception programme paced so every ritual has room, and no guest is left waiting." },
    ],
    idealFor: "Couples and families planning a signature wedding.",
    group: "weddings",
    layout: "arch",
    cover: m.weddingStageKerala,
    gallery: [m.weddingFloralArch, m.weddingHallLights],
  },
  {
    slug: "destination-weddings",
    title: "Destination Weddings",
    tagline: "Wherever you choose to say yes.",
    description:
      "A destination should feel as though it was chosen for you. We shape the celebration around the place, its light, its traditions and its pace, and manage every moving part so that families and guests arrive to something already complete.",
    highlights: ["Destination and venue scouting", "Multi-day itinerary design", "Guest travel and stay coordination", "Local supplier management"],
    moments: [
      { title: "The setting", text: "Beaches, palaces, estates and hills, chosen for the feeling you want rather than a brochure." },
      { title: "The journey", text: "Arrivals, transfers and welcome moments planned so guests feel looked after from the moment they land." },
      { title: "The days", text: "A multi-day programme where every evening has its own mood, and the wedding day feels like the summit." },
    ],
    idealFor: "Multi-day celebrations across India and overseas.",
    group: "weddings",
    layout: "cinematic",
    cover: m.destinationVines,
    gallery: [m.destinationGarden, m.destinationBanquet],
  },
  {
    slug: "engagement-celebrations",
    title: "Engagement Celebrations",
    tagline: "The first chapter, beautifully told.",
    description:
      "An engagement sets the tone for everything that follows. We create intimate or grand settings for rings, promises and first toasts, designed entirely around the couple and never taken from a template.",
    highlights: ["Ceremony staging and décor", "Couple entrances and reveal moments", "Intimate dinners or grand receptions", "Photography-led set design"],
    moments: [
      { title: "The exchange", text: "A ring ceremony staged with intention: where the families sit, where the light falls, when the music rises." },
      { title: "The backdrop", text: "Floral and fabric settings designed to frame the couple in every photograph of the evening." },
      { title: "The toast", text: "A dinner or reception that turns an announcement into a celebration both families will remember." },
    ],
    idealFor: "Ring ceremonies, betrothals and proposals.",
    group: "weddings",
    layout: "split",
    cover: m.engagementStage,
    gallery: [m.engagementFloralWall, m.engagementRing, m.engagementHands],
  },
  {
    slug: "haldi-celebrations",
    title: "Haldi Celebrations",
    tagline: "Colour, ritual and joy.",
    description:
      "The haldi is where families let go and celebrate. We design it in sunlight and colour, with marigold, fabric and music, rooted in tradition and effortless for every generation in the courtyard.",
    highlights: ["Haldi concept and colour design", "Marigold and fabric installations", "Seating designed for families and elders", "Music, dhol and entertainment"],
    moments: [
      { title: "The colour", text: "Yellows, saffrons and fuchsia layered through fabric canopies, florals and table details." },
      { title: "The ritual", text: "A seat for the couple that honours tradition, with space for family to gather close." },
      { title: "The joy", text: "Music and movement planned so the celebration builds naturally, then spills into dance." },
    ],
    idealFor: "Families celebrating the morning rituals before the wedding.",
    group: "weddings",
    layout: "editorial",
    cover: m.haldiCanopy,
    gallery: [m.haldiMarigold],
  },
  {
    slug: "pre-wedding-events",
    title: "Pre-Wedding Events",
    tagline: "The evenings before the vows.",
    description:
      "Mehendi afternoons, sangeet nights and welcome dinners are the chapters guests talk about most. We give each one its own world, so the days before the wedding feel like a celebration in themselves.",
    highlights: ["Mehendi and sangeet design", "Welcome dinners and cocktail evenings", "Performance and choreography coordination", "A distinct mood for every event"],
    moments: [
      { title: "The mehendi", text: "A relaxed, beautiful afternoon with seating, shade and corners designed for conversation and henna." },
      { title: "The sangeet", text: "A stage, a dance floor and a programme of performances produced like a show." },
      { title: "The welcome", text: "A first evening that introduces families and friends, and sets the tone for everything ahead." },
    ],
    idealFor: "Couples who want every day of the wedding to feel distinct.",
    group: "weddings",
    layout: "arch",
    cover: m.preweddingRangoli,
    gallery: [m.preweddingShells, m.preweddingHenna],
  },
  {
    slug: "entertainment-events",
    title: "Entertainment Events",
    tagline: "Live, loud and beautifully produced.",
    description:
      "Concerts, Malayalam music shows, music festivals and artist and celebrity performances, produced with the same care as a ceremony. Stage, sound, light and crowd flow are engineered for energy and managed for safety.",
    highlights: ["Artist and performer coordination", "Stage, sound and lighting design", "Audience flow and safety planning", "Hospitality for artists and guests"],
    moments: [
      { title: "The stage", text: "Truss, screens and light designed as a set, not an afterthought." },
      { title: "The sound", text: "Audio planned for the venue, the audience and the neighbours." },
      { title: "The crowd", text: "Entry, viewing and exit designed so energy stays high and everyone stays safe." },
    ],
    idealFor: "Concerts, Malayalam music shows, music festivals and artist appearances.",
    group: "entertainment",
    layout: "split",
    cover: m.entertainmentStageLights,
    // The arena frame is the cover of the live-music portfolio sample shown in this page's related stories.
    gallery: [m.launchSpotlight, m.entertainmentCrowd, m.djStage],
  },
  {
    slug: "dj-nights",
    title: "DJ Nights",
    tagline: "When the night takes over.",
    description:
      "After-parties and DJ nights that feel like the best club in the city, built for one night only. Booth, lighting, sound and the guest list are curated so the dance floor fills and stays full.",
    highlights: ["DJ curation and music direction", "Booth, dance floor and lighting design", "Effects, haze and moments of surprise", "Late-night food and hospitality"],
    moments: [
      { title: "The booth", text: "A DJ setup designed as the centrepiece of the room, not tucked into a corner." },
      { title: "The light", text: "Beams, washes and effects that answer the music and change with the night." },
      { title: "The peak", text: "A planned high point, from confetti to cold sparks, timed to the right track." },
    ],
    idealFor: "After-parties, music parties, sangeet nights and private celebrations.",
    group: "entertainment",
    layout: "editorial",
    cover: m.djBooth,
    gallery: [m.djLights, m.djStage],
  },
  {
    slug: "corporate-events",
    title: "Corporate Events",
    tagline: "Your brand, in its best light.",
    description:
      "Conferences, dealer meets, award evenings and annual celebrations delivered with the polish your brand deserves. We pair production discipline with genuine hospitality, so every guest leaves with the right impression.",
    highlights: ["Conferences, summits and dealer meets", "Award nights and gala dinners", "Staging, sound and light production", "Delegate hospitality and run-of-show"],
    moments: [
      { title: "The stage", text: "Sets, screens and lighting designed around your brand and the message of the day." },
      { title: "The programme", text: "A tightly produced run-of-show, rehearsed so speakers and awards land on cue." },
      { title: "The evening", text: "Gala dinners and celebrations that thank teams and partners with real generosity." },
    ],
    idealFor: "Companies hosting clients, teams and partners.",
    group: "corporate",
    layout: "editorial",
    cover: m.corporateBallroom,
    gallery: [m.corporateDinner, m.corporateAuditorium],
  },
  {
    slug: "product-launches",
    title: "Product Launches & Unveilings",
    tagline: "Moments made to be shared.",
    description:
      "A launch has one chance to land. We choreograph reveals, from brand unveilings and car reveals to luxury handovers, with staging, timing and atmosphere designed to be felt in the room and seen far beyond it.",
    highlights: ["Product and car reveal choreography", "Brand activations and experiential sets", "Media and content moments", "Special effects coordination"],
    moments: [
      { title: "The anticipation", text: "Arrival, music and light that build quietly toward a single moment." },
      { title: "The reveal", text: "One gesture, rehearsed until it feels effortless: a drape, a beam of light, a curtain of smoke." },
      { title: "The frame", text: "Positions, backdrops and timing planned for the photographs and films that travel afterwards." },
    ],
    idealFor: "Brands, showrooms and founders with news to share.",
    group: "corporate",
    // Grandlia's own unveiling (a real launch) instead of concert stock; arch frames keep the 480px originals at native size.
    layout: "arch",
    // Cover differs from the unveiling event's own cover, which appears in this page's related stories.
    cover: m.unveilingMoment,
    gallery: [m.unveilingDrape, m.unveilingGuests],
  },
  {
    slug: "birthday-celebrations",
    title: "Birthday Celebrations",
    tagline: "Milestones worth remembering.",
    description:
      "From a first birthday to a landmark fiftieth, we design birthdays with imagination and polish: immersive worlds, characters and entertainment for the young, and refined evenings for the young at heart.",
    highlights: ["Themed concepts and immersive décor", "Characters, entertainment and activities", "Cake, dessert and table styling", "A guest experience for every age"],
    moments: [
      { title: "The world", text: "A complete theme that carries from the entrance to the cake table, imagined in palette, texture and story." },
      { title: "The wonder", text: "Characters, surprises and activities that keep young guests delighted and parents relaxed." },
      { title: "The keepsake", text: "Photo moments and details designed to become the images a family treasures for decades." },
    ],
    idealFor: "First birthdays, milestone birthdays and surprises.",
    group: "celebrations",
    layout: "split",
    cover: m.birthdayCake,
    gallery: [m.birthdayGold, m.menuFeature, m.birthdayBalloons],
  },
  {
    slug: "private-celebrations",
    title: "Private Celebrations",
    tagline: "Intimate by design.",
    description:
      "Anniversaries, private parties, homecomings, reunions and private dinners: gatherings where the guest list is short and the expectations are high. We create rooms that feel personal, with service that is discreet, warm and precise.",
    highlights: ["Private dining and soirées", "Anniversaries and family milestones", "Home and estate celebrations", "Discreet, confidential planning"],
    moments: [
      { title: "The table", text: "Linen, candlelight, flowers and place settings composed as carefully as a room in a fine hotel." },
      { title: "The service", text: "Hospitality that is present when needed and invisible when not." },
      { title: "The privacy", text: "Confidential planning, careful guest management and suppliers chosen for their discretion." },
    ],
    idealFor: "Hosts who value privacy as much as beauty.",
    group: "celebrations",
    layout: "arch",
    // A candlelit dinner reads as a private celebration; the 1024px frame suits the arch layout (shown at or below native size).
    cover: m.privateCandles,
    gallery: [m.privateCandelabra, m.privateCandlelight],
  },
  {
    slug: "special-experiences",
    title: "Special Experiences",
    tagline: "For everything never done before.",
    description:
      "Some ideas do not fit a category: a surprise proposal, a milestone handover, a bespoke reveal for someone who has everything. Bring us the idea and we will find the way to make it real.",
    highlights: ["Surprise proposals and reveals", "Milestone and achievement celebrations", "Bespoke concepts and installations", "Décor and pieces from Grandlia Rentals"],
    moments: [
      { title: "The idea", text: "We start with what would make the moment unforgettable for one particular person." },
      { title: "The secret", text: "Surprises planned with discretion, so the only person who does not know is the one who should not." },
      { title: "The spectacle", text: "Light tunnels, lanterns, sparklers and fireworks, used with restraint and timed to perfection." },
    ],
    idealFor: "Ideas that deserve a team equal to them.",
    group: "celebrations",
    layout: "cinematic",
    cover: m.specialFireworks,
    gallery: [m.specialLightTunnel, m.specialFountains],
  },
];

/** Previous Events (portfolio) filter: each category is a set of services, so an event's category follows its service. */
export const portfolioCategories: { id: string; label: string; services: string[] }[] = [
  { id: "weddings", label: "Weddings", services: ["luxury-weddings", "engagement-celebrations", "haldi-celebrations", "pre-wedding-events"] },
  { id: "destination", label: "Destination Weddings", services: ["destination-weddings"] },
  { id: "corporate", label: "Corporate Events", services: ["corporate-events"] },
  { id: "launches", label: "Product Launches", services: ["product-launches"] },
  { id: "private", label: "Private Celebrations", services: ["birthday-celebrations", "private-celebrations"] },
  { id: "entertainment", label: "Entertainment & Special Events", services: ["entertainment-events", "dj-nights", "special-experiences"] },
];

/**
 * Service families in display order (proposed grouping, for Grandlia's approval).
 * label: short form for menus and eyebrows; title and intro: family headings on the services page.
 */
export const eventGroups: { id: EventGroup; label: string; title: string; intro: string }[] = [
  { id: "weddings", label: "Weddings", title: "Wedding Experiences", intro: "Luxury and destination weddings, engagements, haldi and the celebrations before the vows." },
  {
    id: "entertainment",
    label: "Entertainment & Live",
    title: "Entertainment & Live Experiences",
    intro: "DJ nights, music parties, concerts, Malayalam music shows and artist performances, produced for energy and managed for safety.",
  },
  { id: "corporate", label: "Corporate & Brand", title: "Corporate & Brand Experiences", intro: "Conferences, award nights, product launches, car reveals and brand activations, delivered with polish." },
  // Short label "Celebrations": "Private Celebrations" is also the name of a service in this family.
  { id: "celebrations", label: "Celebrations", title: "Private & Personal Celebrations", intro: "Birthdays, anniversaries, private parties and the surprises that fit no category." },
];
