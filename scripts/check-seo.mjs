// Self-check for lib/seo.ts. Run: npm run check
import assert from "node:assert/strict";
import { metaDescription } from "../lib/seo.ts";

// Short text is untouched (whitespace normalised).
assert.equal(metaDescription("  A short   line. "), "A short line.");
// Whole sentences are kept while they fit.
const two = "Grandlia Events designs and produces luxury weddings, private celebrations and brand experiences across India and worldwide. We are here to make your celebrations as beautiful as your dream.";
assert.equal(metaDescription(two), "Grandlia Events designs and produces luxury weddings, private celebrations and brand experiences across India and worldwide.");
// A single long sentence is cut at a word boundary with an ellipsis, within the limit.
const one = "From the first walk-through to the final farewell, we design and direct weddings with the gravity they deserve: floral architecture and light, hospitality that anticipates, and a programme that flows.";
const cut = metaDescription(one);
assert.ok(cut.length <= 160, `length ${cut.length}`);
assert.ok(cut.endsWith("…") && !cut.endsWith(" …") && !cut.endsWith(",…"), cut);
assert.ok(one.startsWith(cut.slice(0, -1)), "cut is a prefix of the original");
// A short lead sentence followed by a long one is not reduced to the lead alone.
const lead = metaDescription(`The day, composed in every detail. ${one}`);
assert.ok(lead.length > 120 && lead.length <= 160 && lead.startsWith("The day, composed in every detail. From the first"), lead);
// Exactly at the limit stays whole.
const exact = "x".repeat(155) + " end."; // 160 characters
assert.equal(metaDescription(exact), exact);

console.log("seo checks passed");
