/*
 * Pure SEO helpers (no runtime imports), self-checked by `npm run check`.
 */

/**
 * Meta descriptions longer than ~160 characters are truncated mid-thought by search engines.
 * Keep whole sentences while they fit; if that leaves too little (under 60% of the limit, e.g. a short tagline
 * followed by one long sentence), cut the full text at a word boundary with an ellipsis instead.
 */
export function metaDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  let out = "";
  for (const sentence of clean.split(/(?<=[.!?])\s+/)) {
    const next = out ? `${out} ${sentence}` : sentence;
    if (next.length > max) break;
    out = next;
  }
  if (out.length >= max * 0.6) return out;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:–—-]+$/, "")}…`;
}
