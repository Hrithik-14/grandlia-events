import type { EnquiryInput, RentalEnquiryInput } from "@/content/types";

/*
 * Client-side checks for the contact form and the rental request form. Pure (no imports at runtime) so they
 * can be self-checked with `npm run check`. The backend API must re-validate.
 */

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const nameError = "Please tell us your name.";
const phoneError = "Please enter a valid phone number, with country code if outside India.";
const validName = (name: string) => name.trim().length >= 2;
const validPhone = (phone: string) => /^\+?\d{8,15}$/.test(phone.replace(/[\s()-]/g, ""));

export const guestOptions = ["Under 100", "100 – 250", "250 – 500", "500 – 1,000", "Over 1,000"];
export const budgetOptions = ["Under ₹10 Lakh", "₹10 – 25 Lakh", "₹25 – 50 Lakh", "₹50 Lakh – 1 Crore", "Above ₹1 Crore", "Prefer to discuss"];

/** `today` is the visitor's local date as YYYY-MM-DD. */
export function validateEnquiry(d: EnquiryInput, today: string): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!validName(d.name)) e.name = nameError;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Please enter a valid email address.";
  if (!validPhone(d.phone)) e.phone = phoneError;
  if (!d.service) e.service = "Please choose the type of event.";
  if (d.location.trim().length < 2) e.location = "Please tell us where the event will take place.";
  if (d.date && d.date < today) e.date = "Please choose a date in the future.";
  if (!guestOptions.includes(d.guests)) e.guests = "Please choose an approximate guest count.";
  if (!budgetOptions.includes(d.budget)) e.budget = "Please choose a budget range, or “Prefer to discuss”.";
  if (d.message.length > 2000) e.message = "Please keep additional notes under 2,000 characters.";
  return e;
}

/** The consultation is asked in three steps; each step validates only its own fields. */
export const enquirySteps: { title: string; fields: (keyof EnquiryInput)[] }[] = [
  { title: "About you", fields: ["name", "email", "phone"] },
  { title: "Your occasion", fields: ["service", "location", "date", "guests", "budget"] },
  { title: "Your vision", fields: ["message"] },
];

/** The errors that belong to one step. */
export function stepErrors(errors: EnquiryErrors, step: number): EnquiryErrors {
  return Object.fromEntries(enquirySteps[step].fields.filter((f) => errors[f]).map((f) => [f, errors[f]]));
}

/** Index of the first step that has an error, or -1 when the form is valid. */
export const firstErrorStep = (errors: EnquiryErrors) => enquirySteps.findIndex((s) => s.fields.some((f) => errors[f]));

/** Plain-text summary used for the WhatsApp hand-off. */
export function enquiryMessage(d: EnquiryInput, serviceTitle: string) {
  return [
    "Hello Grandlia, I would like to discuss an event.",
    "",
    `Name: ${d.name.trim()}`,
    `Email: ${d.email.trim()}`,
    `Phone: ${d.phone.trim()}`,
    `Event: ${serviceTitle}`,
    `Location: ${d.location.trim()}`,
    `Preferred date: ${d.date || "Flexible"}`,
    `Guests: ${d.guests}`,
    `Budget: ${d.budget}`,
    ...(d.message.trim() ? [`Notes: ${d.message.trim()}`] : []),
  ].join("\n");
}

/* ── Grandlia Rentals request ───────────────────────────────────── */

export type RentalEnquiryErrors = Partial<Record<keyof RentalEnquiryInput, string>>;

export const rentalEventTypes = ["Wedding", "Engagement", "Haldi, mehendi or sangeet", "Birthday", "Corporate event", "Product launch", "Private celebration", "Other"];

/** `categories`: the rental category slugs on offer ("unsure" is always accepted). `today`: local YYYY-MM-DD. */
export function validateRentalEnquiry(d: RentalEnquiryInput, today: string, categories: string[]): RentalEnquiryErrors {
  const e: RentalEnquiryErrors = {};
  if (!validName(d.name)) e.name = nameError;
  if (!validPhone(d.phone)) e.phone = phoneError;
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
    `Phone: ${d.phone.trim()}`,
    `Event: ${d.eventType}`,
    `Date: ${d.date}`,
    `Location: ${d.location.trim()}`,
    `Rental category: ${categoryTitle}`,
    `Items / requirements: ${d.items.trim()}`,
    ...(d.message.trim() ? [`Notes: ${d.message.trim()}`] : []),
  ].join("\n");
}
