import { isValidPhoneNumber, parsePhoneNumber } from "libphonenumber-js/max";
import type { EnquiryInput, RentalEnquiryInput } from "@/content/types";

/*
 * Client-side checks for the contact form and the rental request form, self-checked with `npm run check`.
 * Phone numbers arrive in E.164 form ("+919876543210") from the international phone field and are validated
 * against the full libphonenumber metadata for their country. The backend API must re-validate.
 */

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const nameError = "Please tell us your name.";
const validName = (name: string) => name.trim().length >= 2;
const regionName = new Intl.DisplayNames(["en"], { type: "region" });

/** An empty number, or one that is not valid for its country, with that country named when it is known. */
function phoneError(phone: string) {
  if (!phone) return "Please enter your phone number.";
  if (isValidPhoneNumber(phone)) return undefined;
  let country: string | undefined;
  try {
    country = parsePhoneNumber(phone).country;
  } catch {}
  return country ? `Please check the number: it is not a valid ${regionName.of(country)} phone number.` : "Please enter a valid phone number.";
}

/** "+919876543210" → "+91 98765 43210", for the WhatsApp message and the review screen. */
export function formatPhone(phone: string) {
  try {
    return parsePhoneNumber(phone).formatInternational();
  } catch {
    return phone;
  }
}

/** The occasion is one of Grandlia's services (by slug) or "other", which then needs a short description. */
export function validateEnquiry(d: EnquiryInput, services: string[]): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!validName(d.name)) e.name = nameError;
  const phone = phoneError(d.phone);
  if (phone) e.phone = phone;
  if (d.service !== "other" && !services.includes(d.service)) e.service = "Please choose the type of event.";
  else if (d.service === "other" && d.details.trim().length < 3) e.details = "Please tell us a little about your event.";
  if (d.details.length > 300) e.details = "Please keep this under 300 characters.";
  return e;
}

/** Plain-text summary used for the WhatsApp hand-off. */
export function enquiryMessage(d: EnquiryInput, serviceTitle: string) {
  const event = d.service === "other" ? `Other: ${d.details.trim()}` : serviceTitle;
  return ["Hello Grandlia, I would like to plan an event.", "", `Name: ${d.name.trim()}`, `Phone: ${formatPhone(d.phone)}`, `Event: ${event}`].join("\n");
}

/* ── Grandlia Rentals request ───────────────────────────────────── */

export type RentalEnquiryErrors = Partial<Record<keyof RentalEnquiryInput, string>>;

export const rentalEventTypes = ["Wedding", "Engagement", "Haldi, mehendi or sangeet", "Birthday", "Corporate event", "Product launch", "Private celebration", "Other"];

/** `categories`: the rental category slugs on offer ("unsure" is always accepted). `today`: local YYYY-MM-DD. */
export function validateRentalEnquiry(d: RentalEnquiryInput, today: string, categories: string[]): RentalEnquiryErrors {
  const e: RentalEnquiryErrors = {};
  if (!validName(d.name)) e.name = nameError;
  const phone = phoneError(d.phone);
  if (phone) e.phone = phone;
  if (!rentalEventTypes.includes(d.eventType)) e.eventType = "Please choose the type of event.";
  if (!d.date) e.date = "Please choose the event date, so we can check the pieces for that day.";
  else if (d.date < today) e.date = "Please choose a date in the future.";
  if (d.location.trim().length < 2) e.location = "Please tell us where the event will take place.";
  if (d.category !== "unsure" && !categories.includes(d.category)) e.category = "Please choose a rental category, or “Not sure yet”.";
  if (d.items.trim().length < 3) e.items = "Please tell us which pieces or setup you have in mind.";
  else if (d.items.length > 1000) e.items = "Please keep the list of items under 1,000 characters.";
  if (d.message.length > 2000) e.message = "Please keep additional notes under 2,000 characters.";
  return e;
}

/** Plain-text summary used for the WhatsApp hand-off. */
export function rentalEnquiryMessage(d: RentalEnquiryInput, categoryTitle: string) {
  return [
    "Hello Grandlia Rentals, I would like to ask about event rentals.",
    "",
    `Name: ${d.name.trim()}`,
    `Phone: ${formatPhone(d.phone)}`,
    `Event: ${d.eventType}`,
    `Date: ${d.date}`,
    `Location: ${d.location.trim()}`,
    `Rental category: ${categoryTitle}`,
    `Items / requirements: ${d.items.trim()}`,
    ...(d.message.trim() ? [`Notes: ${d.message.trim()}`] : []),
  ].join("\n");
}
