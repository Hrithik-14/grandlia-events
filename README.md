# Grandlia Events — public website

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS 4 · TypeScript. Frontend only — no backend yet.

```bash
npm run dev      # http://localhost:3000
npm run build    # production build (pages and share images prerendered)
npm run lint
npm run check    # self-checks: enquiry validation and SEO helpers
```

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.example.com`) before deploying; it drives canonical URLs, Open Graph, structured data, `sitemap.xml` and `robots.txt`. Crawling is a separate, explicit switch: `robots.txt` blocks everything unless `NEXT_PUBLIC_SITE_URL` is set **and** `ALLOW_INDEXING=true`, so a staging deploy can carry its own URL (working link previews) and still never be indexed. The build prints a warning while either is missing.

**Google Maps.** The map on `/contact#location` reads `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` from `.env` (never committed: `.gitignore` excludes `.env*`). Next.js copies `NEXT_PUBLIC_` values into the browser code at build time, so set the key in the host's environment before building and rebuild after changing it. The key is visible to every visitor by design, so restrict it in Google Cloud Console → APIs & Services → Credentials → the key:

- **Application restrictions:** Websites (HTTP referrers), listing the production and staging domains (`https://www.example.com/*`, `https://example.com/*`) and, for development, `http://localhost:3000/*`.
- **API restrictions:** Restrict key → **Maps JavaScript API** only.

The map (`components/location-map.tsx`) loads Google's script only when the section nears the screen, so other pages make no request to Google. It uses no Map ID; the champagne styling and pin are in the component. Without a key, with a malformed key, or when Google rejects the key or the script is blocked, the frame shows the location with an “Open in Google Maps” link. The Directions and Google Maps buttons are plain Google Maps links and need no key. The pinned place is `site.map` in `content/site.ts` (Kottakkal, Malappuram; `TODO(client)` for a street address if the studio should be pinned exactly).

## Structure

| Path | Purpose |
| --- | --- |
| `app/` | Routes: `/`, `/about`, `/services`, `/services/[slug]`, `/portfolio` (Previous Events), `/portfolio/[slug]`, `/testimonials`, `/journal`, `/journal/[slug]`, `/contact` (the one place customers get in touch; `?service=` preselects the form; the old `/enquire` address redirects here permanently, see `next.config.ts`), `/privacy`, `/terms`, `/rentals` (Grandlia Rentals: own header and footer, opens in a new tab from the main site), plus `sitemap.ts`, `robots.ts`, icons and per-page Open Graph images |
| `content/` | All editable content, typed in `content/types.ts` (shapes mirror the future Admin/API payloads; clients and partners carry `order` / `active` for re-ordering) |
| `lib/cms.ts` | The single data seam. Pages only call these async getters; swap their bodies for API `fetch()` calls later |
| `lib/enquiry.ts` | Enquiry validation + WhatsApp hand-off messages for the Contact form and the Rentals form; international phone validation and formatting with `libphonenumber-js` (the API must re-validate) |
| `lib/og.tsx` | Branded 1200×630 share-image renderer used by the service, portfolio and journal routes |
| `components/` | `header` (floating nav with the “grandlia | EVENTS” mark on the left and the Grandlia Rentals button on the right; full bar from 1280px, re-measure `.nav-group` widths in `app/globals.css` if a label changes; desktop Services mega menu; curtain menu with every service; receives only nav data from the layout) / `footer`, shared `sections`, `articles` (journal card + row), `legal` (draft legal page frame), `ui` primitives, and client components: `portfolio-grid` and `journal-index` (category filters), `gallery` (lightbox + filmstrip), `video` (poster-first film player), `quick-contact` (floating WhatsApp + “Plan Your Event”, a link to the Contact form; Rentals shows WhatsApp only), `location-map` (Google map on Contact), `enquiry-form` (the short form on `/contact`), `phone-field` (international phone number with a searchable country list, used by both forms), `share` (article sharing); `site-chrome` swaps in the Rentals header/footer (`rentals`) on `/rentals`, with `rentals-catalogue` (category filter) and `rental-enquiry-form` |
| `public/brand/` | `grandlia-logo.jpg` is the official gold “grandlia Events” artwork (master). `grandlia-logo-events.png` is the transparent Retina copy made from it, used by `Lockup` in `components/ui.tsx` and the Events share images (`app/opengraph-image.png`, `lib/og.tsx`). `grandlia rentals.png` is the supplied Rentals artwork (black, wide margins); the site serves two trimmed copies of it, `grandlia-logo-rentals.png` (black, on ivory) and `grandlia-logo-rentals-light.png` (reversed to ivory for the Rentals header, footer and share image; TODO(client): approve the reversed version). `grandlia-wordmark.png` is the wordmark in the Events header |
| `public/media/grandlia/` | Grandlia's own photography (the four brand-unveiling images from Instagram) |
| `public/media/illustrative/` | Licensed demo photography by category, with `credits.json` (creator, source, licence, URL); `video/` holds the illustrative highlight film |
| `assets/brand-source/` | Original logo artwork and business-card template (design sources, not served) |

## Media policy

Every `Media` item has `origin: "grandlia" | "illustrative"`.

- **Illustrative** images are CC0 / public-domain photographs (WordPress Photo Directory, Rawpixel, Wikimedia via Openverse). They are tagged “Illustrative” wherever shown, credited in the lightbox, disclosed in the footer, and must be replaced by Grandlia's own photography before launch.
- To replace: add the client's image under `public/media/grandlia/`, import it in `content/media.ts` with `origin: "grandlia"`, and point the service / event at it.
- **Never upscaled:** a portfolio or journal cover under 1400px wide (`isLowRes` in `lib/utils.ts`) is framed in the arch instead of filling the screen. Grandlia's current 480×640 photos are capped at 30rem wherever they appear. For full-bleed heroes, supply landscape images at least 2048px wide.
- **Focal point:** set `position` on a `Media` item (CSS `object-position`, e.g. `"50% 28%"`) when a centred crop would cut off the subject.
- **No religious imagery as generic event photography.** Deities, temples, ritual objects and ceremony photographs are not used to stand for “an event”. `weddingStageKerala`, `preweddingRangoli` and `preweddingShells` were retired from `content/media.ts` for this reason; the files and their credits stay on disk, unreferenced. Their places: home hero slide 1 and the Luxury Weddings cover → `weddingFloralArch`; the home “Weddings & Rituals” tile → `engagementStage`; Pre-Wedding Events → `preweddingMehendi` (gallery `preweddingHenna`, `destinationVines`); event galleries → `engagementFloralWall`, `destinationBanquet`, `preweddingHenna`, `engagementHands`; `/rentals` hero and share image → `corporateBallroom`. The home “House of Grandlia” arch shows `venuePalaceHall` (CC0, credited). Haldi-specific pages and individual rental pieces still show a mandap where the piece or ceremony itself is the subject.
- **Delivery:** AVIF with WebP fallback; quality 75 for photographs under overlays, 90 only for Grandlia's small originals.

## Design system

Tokens live in `app/globals.css`; use them instead of one-off values.

| Token | Use |
| --- | --- |
| `container-luxe` / `section` | Page width (90rem, fluid gutters) and vertical section rhythm |
| `text-hero` | Home hero headline only |
| `text-display-1` | Oversized service titles |
| `text-display-2` | Page titles (h1) |
| `text-title-xl` / `-lg` / `-md` / `-sm` / `-xs` | Closing statements · section titles · sub-sections and statements · item and card titles · small titles and list quotes |
| `display`, `eyebrow`, `lead` | Serif display face · small-caps label · introductory paragraph |
| `btn` + `btn-gold` / `btn-ink` / `btn-line` / `btn-line-ink` / `btn-sweep` | Pill buttons, one height and padding; `btn-sm` only in the navigation bar; `btn-brand` (champagne metallic) only for Grandlia Rentals |
| `link-line link-cta` | Text-link call to action (small caps, drawn underline, trailing arrow) |
| `filter-pill` | Category filters (portfolio, journal) |
| `arch` | The brand's arched frame for portrait photographs |

## Art direction

Each service has a `layout` in `content/services.ts`, so no two neighbouring service pages share a composition:

| Layout | Opening | Signature moments | Cover needed |
| --- | --- | --- | --- |
| `cinematic` | Full-bleed photograph, title bottom-left | Staggered pair + numbered list | Landscape, ≥ 2048px |
| `split` | Text left, full-height photograph right | Three illustrated cards (`gallery[0..2]`) | Portrait or square |
| `arch` | Centred, photograph in the brand arch | Alternating arch rows on sand | Portrait or square |
| `editorial` | Oversized title, panoramic band | Sticky photograph + large numerals | Landscape, ≥ 2048px |

## Staging (client trial) deployment checklist

1. Deploy exactly what was tested: this working tree, on Node 20.9 or later (`npm ci && npm run build`). If the host builds from the Git repository, commit and push first, because a build from an older commit lacks the later pages. Otherwise deploy this folder directly with the host's CLI. The only key is `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` (see Google Maps above): set it in the host's environment and add the staging domain to the key's referrers, or the Contact map shows its Google Maps link instead.
2. Never set `ALLOW_INDEXING` on staging. `robots.txt` then answers `Disallow: /` whatever the URL, so the trial site is never indexed.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to the staging address so shared links (WhatsApp, Slack) show the preview image and the journal share buttons link to the staging pages. Without it, previews show a title and description only and share buttons point at `localhost:3000`.
4. After deploy, check: `/robots.txt` shows `Disallow: /`; a missing page shows the branded 404; one service page, one event page (its film plays only after pressing play) the Contact form's WhatsApp hand-off, the Plan Your Event button (lands on the Contact form from any page) and the Contact map all work; `/enquire` should land on `/contact`.
5. Open the main pages once so the image optimiser caches every size before the founder's walkthrough (first loads are slower).
6. The Contact form, Plan Your Event and every WhatsApp link go to +91 99463 85099 (`site.whatsapp`, still `TODO(client)`): tell Grandlia, so a test enquiry during the trial is expected.

## Production deployment checklist

1. Set `NEXT_PUBLIC_SITE_URL` to the live domain (canonicals, Open Graph, structured data, `sitemap.xml`, `robots.txt` all read it) and, once Grandlia approves going public, `ALLOW_INDEXING=true` in the production environment only. Confirm after deploy that `/robots.txt` shows `Allow: /` and the live sitemap URL.
2. Replace or confirm every `TODO(client)` in `content/`. At minimum: WhatsApp number, email, studio street address (for an exact map pin). Confirm the Maps key is restricted to the live domain and the Maps JavaScript API (see Google Maps above).
3. Swap illustrative photography for Grandlia's own (see Media policy), then remove `sample` / `demo` flags as real entries replace samples.
4. `npm run lint && npm run check && npm run build`; all must pass.
5. After deploy, open each page once (or run a crawler) so the image optimiser encodes and caches every AVIF size; first requests per size are slower.
6. Have Grandlia (and its legal adviser) approve `/privacy` and `/terms`: fill the sections marked “To be confirmed”, set the “Last updated” date, then remove `noIndex` from both pages and add them to `app/sitemap.ts`.
7. Submit `sitemap.xml` in Google Search Console; sample pages stay `noindex` until replaced (`/testimonials` joins the sitemap automatically once a verified review exists).
8. Enable real-user monitoring (e.g. Vercel Speed Insights) to track Core Web Vitals on real devices. If analytics or cookies are added, update section 3 of `/privacy` first.

## Content status (for client review)

- **Portfolio (Previous Events):** ten **sample** entries with illustrative imagery until Grandlia supplies real events (add them first with `featured: true`). The Grandlia logo unveiling is not a portfolio entry: its four photographs and story appear only on About (`#unveiling`); `/portfolio/grandlia-unveiling` and `/journal/the-art-of-the-unveiling` redirect (308) in `next.config.ts`. Sample pages are `noindex`, excluded from the sitemap and labelled on the page. The category filter (`portfolioCategories` in `content/services.ts`) follows each event's service. Every card has the same anatomy (photograph, category · location, title) in one even grid; the detail page ends with three related stories in the same card. An event can carry a highlight `video` (MP4 path, or a YouTube/Vimeo link, see `lib/video.ts`, plus a poster); one sample carries an illustrative CC0 film.
- **Selected clients & brand experiences** (`content/clients.ts`): brands Grandlia has actually organised events for. There is no dedicated Clients page (by request); once an entry is `verified` (confirmed by Grandlia, approved by the brand) it appears automatically in the home-page client section and in the brand showcase at the top of `/testimonials` (event photograph, category · location, brand, event, link to its portfolio entry; add `logo` only with the brand's permission, without one the brand name is set in type). `pending` and `sample` entries are never shown on the live site. **The twelve `sample` entries use real Indian/Kerala brand names (Nesto, Milma, Lakshya and others) purely as layout placeholders for internal review: Grandlia has not confirmed any of them.** They render only under `next dev`, labelled “Internal preview · not a confirmed client”, with no logos and with illustrative photographs. Replace them with verified entries (TODO(client)).
- **Collaborators** (`content/people.ts`, event and venue partners): kept in the data, separate from clients, but not shown on the site (no Collaborators page, by request).
- **Testimonials:** demo reviews (`demo: true`), labelled “Sample review” on the site (home and `/testimonials`). Replace with verified, permission-approved quotes; `/testimonials` stays `noindex` and out of the sitemap while every review is a demo. Optional fields: `event` (event or brand name, if approved), `photo` (approved portrait) `role` (designation, once confirmed) and `video` (a filmed testimonial: an MP4 path/URL or a YouTube/Vimeo link, plus a poster; it gets its own section on `/testimonials` as poster cards that play in a full-screen viewer, and the film loads only when played). The three video entries in `content/people.ts` are layout previews (field labels, illustrative CC0 footage), development only.
- **Internal preview (development only):** under `next dev`, the client-brand and video-testimonial sections show their labelled sample entries so the layout can be reviewed; production builds never include them (`internalPreview` in `lib/cms.ts`).
- **Service families** (`eventGroups` in `content/services.ts`): Weddings, Entertainment & Live, Corporate & Brand, Celebrations (private & personal) — a proposed grouping for Grandlia's approval. They drive the mega menu, the home-page index and the family sections of `/services`; services are listed in family order.
- **Grandlia Rentals** (`content/rentals.ts`, `/rentals`): eight categories and eight pieces, every piece an illustrative example (`sample: true`, labelled on the page) with no prices, stock or availability. The page is `noindex` and out of the sitemap until a real piece exists. Its address is `site.rentals.url` (one place; the nav, footer and home promo all read it). Inventory, terms, delivery, service area, a rentals number and the registered name are `TODO(client)`.
- **Journal:** six demo articles (`sample: true`), labelled “Demo article”, with category filtering on the index and share links (WhatsApp, LinkedIn, X, email, copy) on each article.
- **Privacy & Terms:** drafts for client review (`/privacy`, `/terms`). Sections describing the website's behaviour are factual; company policy sections are marked “To be confirmed by Grandlia”. Both are `noindex` until approved.
- **About:** the founding story and a team section are not shown until Grandlia supplies them (`TODO(client)` markers in `app/about/page.tsx`); no placeholder boxes appear on the public page.
- **Contact:** the only customer message destination (every general call to action points here, via `contactHref` in `content/site.ts`). Phones from the official Instagram bio. Search `TODO(client)` in `content/` for items to confirm (WhatsApp number, email, studio street address, unveiling venue). Location: Kottakkal, Malappuram, Kerala, with a Google map, directions and the address in the page's structured data.
- **Contact form:** full name, international phone number and the occasion (one of the services, or “Other” with a short description), then a review screen that hands off to WhatsApp; it stores nothing, and the form says so. Service pages preselect the occasion with `/contact?service=<slug>#your-event`. Validation: `validateEnquiry` in `lib/enquiry.ts` (covered by `npm run check`). Connect to the API via `EnquiryInput` in `content/types.ts`; `phone` is E.164 (`+919876543210`).
- **Plan Your Event:** a floating button on every Grandlia Events page (not on `/rentals`, which has its own request form), below the WhatsApp button. It links to `/contact#your-event`, which scrolls the form into view clear of the header (`scroll-mt-28` on `#your-event` in `app/contact/page.tsx`) and plays its entrance. The floating buttons step aside over sections that already offer contact (`data-contact-zone`) and while the home hero's imagery disclosure is in their corner (`data-corner-clear`); their motion (float, glow, ring) stops for reduced motion.
- **Phone numbers:** `react-phone-number-input` with `libphonenumber-js` full (“max”) metadata, for exact validation by country; India is the default, and India, UAE, Saudi Arabia, UK and USA head the list. The phone code (~74 KB gzipped) loads only on `/contact` and `/rentals`. Flags are self-hosted SVGs in `public/flags/` (from `country-flag-icons`, MIT, licence in that folder), loaded lazily as they scroll into the list. To refresh them after upgrading: copy `node_modules/country-flag-icons/3x2/*.svg` into `public/flags/`.

## Performance notes

- Sections after the first use `content-visibility: auto` (`app/globals.css`): the browser lays out each section only as it nears the viewport. On a throttled mid-range phone this cut the homepage's median first paint by about a quarter. Content stays in the accessibility tree, tab order and find-in-page.
- Automated contrast checkers hit-test the page, so run them with sections forced visible (`* { content-visibility: visible !important }`), or off-screen text is measured against the page background instead of its section.
