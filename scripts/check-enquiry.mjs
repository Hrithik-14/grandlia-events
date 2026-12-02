// Self-check for lib/enquiry.ts. Run: npm run check
import assert from "node:assert/strict";
import { enquiryMessage, enquirySteps, firstErrorStep, stepErrors, validateEnquiry } from "../lib/enquiry.ts";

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

console.log("enquiry checks passed");
