import type { StaticImageData } from "next/image";

/*
 * Content shapes for the public website. They mirror what the future Admin
 * Dashboard / backend API will return, so pages and components stay unchanged
 * when the data source moves from these local files to the API.
 */

export type Media = {
  /** Local static import today; an absolute CDN/CMS URL later (then width/height are required). */
  src: StaticImageData | string;
  alt: string;
  width?: number;
  height?: number;
  /** Path under /public; used to render social share images. */
  file?: string;
  /** "grandlia" = the client's own photography. "illustrative" = licensed stock shown for demonstration only. */
  origin: "grandlia" | "illustrative";
  credit?: { creator: string; source: string; license: string; url: string };
  /** Focal point for cropped frames (CSS object-position), e.g. "50% 25%". Defaults to centre. */
  position?: string;
};

export type EventGroup = "weddings" | "celebrations" | "corporate" | "entertainment";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  /** Signature touches shown on the service page. */
  moments: { title: string; text: string }[];
  idealFor: string;
  group: EventGroup;
  /**
   * Art direction for the service page. cinematic/editorial need a landscape cover ≥ 2048px wide;
   * split/arch suit portrait or square covers. split shows gallery[0..2], the others gallery[0..1].
   */
  layout: "cinematic" | "split" | "arch" | "editorial";
  cover: Media;
  gallery: Media[];
};

export type PortfolioEvent = {
  slug: string;
  title: string;
  /** Service slug this event belongs to. */
  service: string;
  group: EventGroup;
  location: string;
  summary: string;
  story: string[];
  details: { label: string; value: string }[];
  cover?: Media;
  gallery: Media[];
  featured?: boolean;
  /** Demo entry with illustrative imagery, awaiting the client's own event. */
  sample?: boolean;
};

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date, e.g. "2026-11-18". */
  publishedAt: string;
  author: string;
  cover?: Media;
  body: ArticleBlock[];
  featured?: boolean;
  /** Demo article written for client review. */
  sample?: boolean;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  context: string;
  /** Design-demonstration review, never shown as a verified client review. */
  demo?: boolean;
};

/**
 * A company or brand Grandlia has actually organised an event for.
 * - "verified": relationship confirmed by Grandlia and publication approved by the brand. Shown as a client.
 * - "pending": awaiting that confirmation. Stored for the admin, never rendered.
 * - "sample": design placeholder, labelled on the site; implies no real relationship.
 */
export type ClientExperience = {
  id: string;
  brand: string;
  logo?: Media;
  eventTitle: string;
  /** Service slug; its title is the event category. */
  service: string;
  location: string;
  /** Event photography. */
  cover?: Media;
  /** Slug of the related portfolio entry. */
  portfolio?: string;
  /** Display order (admin re-orderable). */
  order: number;
  active: boolean;
  status: "verified" | "pending" | "sample";
};

/** Collaborators (venues, artists, suppliers). Kept separate from clients: a partner is not a client. */
export type PartnerGroup = "event" | "venue";

export type Partner = {
  id: string;
  name: string;
  group: PartnerGroup;
  /** Display order within its group (admin re-orderable). */
  order: number;
  active: boolean;
  logo?: Media;
  url?: string;
  /** Sample entry: no real relationship implied. */
  sample?: boolean;
};

/** Payload the enquiry form will POST to the backend API once it exists. */
export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  date: string;
  guests: string;
  budget: string;
  message: string;
};
