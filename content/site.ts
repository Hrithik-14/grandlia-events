/*
 * Brand and contact details. Verified values come from the official
 * Instagram profile (@grandlia_events). Items marked TODO(client) need
 * confirmation from Grandlia before launch.
 */
export const site = {
  name: "Grandlia Events",
  shortName: "Grandlia",
  positioning: "Luxury Event Management · India & Worldwide",
  description:
    "Grandlia Events designs and produces luxury weddings, live entertainment, brand experiences and private celebrations across India and worldwide.",
  /** From the official Instagram bio. */
  promise: "We are here to make your celebrations as beautiful as your dream.",
  phones: [
    { display: "+91 99463 85099", href: "tel:+919946385099" },
    { display: "+91 80890 86715", href: "tel:+918089086715" },
  ],
  /** TODO(client): confirm which number is on WhatsApp. */
  whatsapp: "919946385099",
  /** TODO(client): supply the official email address. Hidden from the UI while null. */
  email: null as string | null,
  instagram: { handle: "@grandlia_events", url: "https://www.instagram.com/grandlia_events/" },
  /** TODO(client): confirm studio address (Instagram posts are geotagged Kochi, Kerala). */
  location: "Kerala, India",
  /** TODO(client): Google Maps embed URL for the confirmed studio address. Hidden from the UI while null. */
  mapEmbedUrl: null as string | null,
  serviceArea: "India & Worldwide",
  /**
   * Grandlia Rentals: a separate customer journey, opened in a new tab from the navigation.
   * Change `url` here (e.g. to an official rentals domain, once supplied) and every link follows.
   * TODO(client): confirm the registered business name before any legal wording is published.
   */
  rentals: { name: "Grandlia Rentals", url: "/rentals", line: "An extension of the Grandlia experience." },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

/** One list for the desktop bar, the mobile menu and the footer. `newTab` items open in a new tab (Grandlia Rentals). */
export const nav: { href: string; label: string; newTab?: boolean }[] = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
  { href: site.rentals.url, label: site.rentals.name, newTab: true },
];

/** Contact is the single destination for customer messages. A service preselects the occasion and lands on the form. */
export const contactHref = (service?: string) => (service ? `/contact?service=${service}#your-event` : "/contact");

export function whatsappHref(text = "Hello Grandlia, I would like to talk about an upcoming event.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
