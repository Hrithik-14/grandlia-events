// Self-check for lib/enquiry.ts. Run: npm run check
import assert from "node:assert/strict";
import { enquiryMessage, enquirySteps, firstErrorStep, rentalEnquiryMessage, stepErrors, validateEnquiry, validateRentalEnquiry } from "../lib/enquiry.ts";

const valid = {
  name: "Aisha Rahman",
  email: "aisha@example.com",
  phone: "+91 99463 85099",
  service: "luxury-weddings",
  location: "Kochi",
  date: "2027-02-14",
  guests: "250 – 500",
  budget: "Prefer to discuss",
  message: "",
};
const today = "2026-12-01";

assert.deepEqual(validateEnquiry(valid, today), {});
assert.deepEqual(validateEnquiry({ ...valid, date: "" }, today), {}, "date is optional");
assert.ok(validateEnquiry({ ...valid, date: "2026-11-30" }, today).date, "past date rejected");
assert.ok(validateEnquiry({ ...valid, email: "aisha@" }, today).email);
assert.ok(validateEnquiry({ ...valid, phone: "12345" }, today).phone);
assert.deepEqual(validateEnquiry({ ...valid, phone: "(080) 8908-6715" }, today), {}, "phone punctuation allowed");
assert.ok(validateEnquiry({ ...valid, guests: "lots" }, today).guests, "only listed guest ranges");
assert.equal(Object.keys(validateEnquiry({ ...valid, name: " ", service: "", location: "" }, today)).length, 3);

// Consultation steps: every field asked exactly once, and errors routed to their own step.
assert.deepEqual(enquirySteps.flatMap((s) => s.fields).sort(), Object.keys(valid).sort(), "each field in exactly one step");
const twoStepErrors = validateEnquiry({ ...valid, email: "x", budget: "" }, today);
assert.deepEqual(Object.keys(stepErrors(twoStepErrors, 0)), ["email"]);
assert.deepEqual(Object.keys(stepErrors(twoStepErrors, 1)), ["budget"]);
assert.deepEqual(stepErrors(twoStepErrors, 2), {});
assert.equal(firstErrorStep(twoStepErrors), 0);
assert.equal(firstErrorStep(validateEnquiry({ ...valid, budget: "" }, today)), 1);
assert.equal(firstErrorStep({}), -1);

const msg = enquiryMessage(valid, "Luxury Weddings");
assert.match(msg, /Event: Luxury Weddings/);
assert.doesNotMatch(msg, /Notes:/, "empty notes omitted");

// Rentals: one form, every field but the notes required; the category must be one on offer or "unsure".
const categories = ["wedding-stages", "event-furniture"];
const rental = {
  name: "Aisha Rahman",
  phone: "+91 99463 85099",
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
assert.ok(rv({ phone: "12345" }).phone && rv({ name: "A" }).name, "shared name and phone rules");
assert.equal(Object.keys(rv({ name: "", phone: "", eventType: "", date: "", location: "", category: "", items: "" })).length, 7, "every required field reported");
const rmsg = rentalEnquiryMessage(rental, "Wedding Stages");
assert.match(rmsg, /^Hello Grandlia Rentals/);
assert.match(rmsg, /Rental category: Wedding Stages\nItems \/ requirements: Floral arch stage/);
assert.doesNotMatch(rmsg, /Notes:/, "empty notes omitted");

console.log("enquiry checks passed");
