import type { EnquiryInput } from "@/content/types";

/*
 * Client-side checks for the enquiry form. Pure (no imports at runtime) so it
 * can be self-checked with `npm run check`. The backend API must re-validate.
 */

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const guestOptions = ["Under 100", "100 – 250", "250 – 500", "500 – 1,000", "Over 1,000"];
export const budgetOptions = ["Under ₹10 Lakh", "₹10 – 25 Lakh", "₹25 – 50 Lakh", "₹50 Lakh – 1 Crore", "Above ₹1 Crore", "Prefer to discuss"];

/** `today` is the visitor's local date as YYYY-MM-DD. */
export function validateEnquiry(d: EnquiryInput, today: string): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (d.name.trim().length < 2) e.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Please enter a valid email address.";
  const digits = d.phone.replace(/[\s()-]/g, "");
  if (!/^\+?\d{8,15}$/.test(digits)) e.phone = "Please enter a valid phone number, with country code if outside India.";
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

/** Index of the first step that has an error, or -1 when the enquiry is valid. */
export const firstErrorStep = (errors: EnquiryErrors) => enquirySteps.findIndex((s) => s.fields.some((f) => errors[f]));

/** Plain-text summary used for the WhatsApp hand-off. */
export function enquiryMessage(d: EnquiryInput, serviceTitle: string) {
  return [
    "Hello Grandlia, I would like to enquire about an event.",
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
