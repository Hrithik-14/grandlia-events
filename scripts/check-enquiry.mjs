// Self-check for lib/enquiry.ts. Run: npm run check
import assert from "node:assert/strict";
import { enquiryMessage, formatPhone, rentalEnquiryMessage, validateEnquiry, validateRentalEnquiry } from "../lib/enquiry.ts";

// Contact: name, an international phone number (E.164 from the phone field) and the occasion; a description only for "Other".
const services = ["luxury-weddings", "corporate-events"];
const valid = { name: "Aisha Rahman", phone: "+919876543210", service: "luxury-weddings", details: "" };
const v = (d) => validateEnquiry({ ...valid, ...d }, services);

assert.deepEqual(v({}), {});
assert.deepEqual(Object.keys(v({ name: " ", phone: "", service: "" })).sort(), ["name", "phone", "service"], "every required field reported");
assert.equal(v({ phone: "" }).phone, "Please enter your phone number.");
assert.ok(v({ service: "thrones" }).service, "only listed services");
assert.ok(v({ service: "other" }).details, "Other needs a description");
assert.deepEqual(v({ service: "other", details: "A silver jubilee dinner" }), {});
assert.ok(v({ service: "other", details: "x".repeat(301) }).details, "description capped");

// Phone numbers from the five markets in the brief: valid, too short, and the wrong digits for the country.
const numbers = {
  India: ["+919876543210", "+91 98765 43210", "+9198765"],
  "United Arab Emirates": ["+971501234567", "+971 50 123 4567", "+97150123"],
  "Saudi Arabia": ["+966501234567", "+966 50 123 4567", "+96650123"],
  "United Kingdom": ["+447400123456", "+44 7400 123456", "+4474001"],
  "United States": ["+12015550123", "+1 201 555 0123", "+1201555"],
};
for (const [country, [e164, intl, short]] of Object.entries(numbers)) {
  assert.deepEqual(v({ phone: e164 }), {}, `${country} valid`);
  assert.equal(formatPhone(e164), intl, `${country} formatted`);
  assert.ok(v({ phone: short }).phone, `${country} too short`);
}
assert.equal(v({ phone: "+910123456789" }).phone, "Please check the number: it is not a valid India phone number.", "no Indian number starts with 0");
assert.equal(v({ phone: "+11234567890" }).phone, "Please enter a valid phone number.", "no US area code starts with 1; +1 is shared, so no country is named");
assert.equal(v({ phone: "+971901234567" }).phone, "Please check the number: it is not a valid United Arab Emirates phone number.");
assert.equal(formatPhone("not a number"), "not a number", "unparseable input passes through");

assert.equal(
  enquiryMessage(valid, "Luxury Weddings"),
  "Hello Grandlia, I would like to plan an event.\n\nName: Aisha Rahman\nPhone: +91 98765 43210\nEvent: Luxury Weddings",
);
assert.match(enquiryMessage({ ...valid, phone: "+447400123456", service: "other", details: " A silver jubilee dinner " }, ""), /Phone: \+44 7400 123456\nEvent: Other: A silver jubilee dinner$/);

// Rentals: one form, every field but the notes required; the category must be one on offer or "unsure".
const today = "2026-12-01";
const categories = ["wedding-stages", "event-furniture"];
const rental = {
  name: "Aisha Rahman",
  phone: "+971501234567",
  eventType: "Wedding",
  date: "2027-02-14",
  location: "Kochi",
  category: "wedding-stages",
  items: "Floral arch stage and a couple sofa",
  message: "",
};
const rv = (d) => validateRentalEnquiry({ ...rental, ...d }, today, categories);
assert.deepEqual(rv({}), {});
assert.deepEqual(rv({ category: "unsure" }), {}, "“Not sure yet” accepted");
assert.ok(rv({ category: "thrones" }).category, "unknown category rejected");
assert.ok(rv({ category: "" }).category, "category required");
assert.ok(rv({ date: "" }).date, "date required for rentals");
assert.ok(rv({ date: "2026-11-30" }).date, "past date rejected");
assert.ok(rv({ eventType: "Gala" }).eventType, "only listed event types");
assert.ok(rv({ items: "  " }).items, "items required");
assert.ok(rv({ items: "x".repeat(1001) }).items, "items capped");
assert.ok(rv({ phone: "+97150123" }).phone && rv({ name: "A" }).name, "shared name and phone rules");
assert.equal(Object.keys(rv({ name: "", phone: "", eventType: "", date: "", location: "", category: "", items: "" })).length, 7, "every required field reported");
const rmsg = rentalEnquiryMessage(rental, "Wedding Stages");
assert.match(rmsg, /^Hello Grandlia Rentals/);
assert.match(rmsg, /Phone: \+971 50 123 4567\n/);
assert.match(rmsg, /Rental category: Wedding Stages\nItems \/ requirements: Floral arch stage/);
assert.doesNotMatch(rmsg, /Notes:/, "empty notes omitted");

console.log("enquiry checks passed");
